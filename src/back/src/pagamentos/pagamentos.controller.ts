import { timingSafeEqual } from 'node:crypto';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Request,
  Res,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import type { Response } from 'express';
import { PagamentosService } from './pagamentos.service.js';
import { CreateCheckoutDto } from './dto/create-checkout.dto.js';
import { CancelarReservaDto } from './dto/cancelar-reserva.dto.js';
import { Public } from '../auth/public.decorator.js';
import { Roles } from '../auth/roles.decorator.js';
import { UserRole } from '../user/dto/create-user.dto.js';
import type { AuthenticatedRequest } from '../auth/auth.types.js';
import { PaymentWebhookDto } from '../reservas/dto/reservas.dto.js';
import { PagamentosService as ReservasPagamentosService } from '../reservas/pagamentos.service.js';

@Controller('pagamentos')
export class PagamentosController {
  constructor(
    private readonly pagamentosService: PagamentosService,
    private readonly reservasPagamentosService: ReservasPagamentosService,
  ) {}

  /**
   * US10 / RN03: Inicia checkout externo PagBank com redirecionamento para uma reserva PENDING.
   */
  @Post('checkout')
  @HttpCode(HttpStatus.CREATED)
  async iniciarCheckout(
    @Body() dto: CreateCheckoutDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.pagamentosService.iniciarCheckout(req.user.sub, dto.bookingId);
  }

  /**
   * RNF05: Webhook público chamado pelo PagBank (ou gateway simulado) para notificar mudança de status.
   */
  @Public()
  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  async webhook(
    @Body() payload: unknown,
    @Headers('x-authenticity-token') signature?: string,
    @Headers('x-event-id') eventId?: string,
    @Headers('x-payment-webhook-secret') fakeSecret?: string,
    @Request() req?: { rawBody?: Buffer },
  ) {
    const isFakeWebhook =
      fakeSecret !== undefined ||
      (typeof payload === 'object' &&
        payload !== null &&
        (payload as Record<string, unknown>).provider === 'fake');

    if (isFakeWebhook) {
      const configuredSecret = process.env.PAYMENT_FAKE_WEBHOOK_SECRET;
      if (!configuredSecret) {
        throw new ServiceUnavailableException('O webhook simulado não está configurado.');
      }
      const expected = Buffer.from(configuredSecret);
      const received = Buffer.from(fakeSecret ?? '');
      if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
        throw new UnauthorizedException('Credencial do webhook inválida.');
      }
      const dto = plainToInstance(PaymentWebhookDto, payload);
      const errors = validateSync(dto, { whitelist: true, forbidNonWhitelisted: true });
      if (errors.length > 0) {
        throw new BadRequestException(
          errors.flatMap((err) => Object.values(err.constraints ?? {})),
        );
      }
      return this.reservasPagamentosService.processarWebhook(dto);
    }

    const rawBody = req?.rawBody ? req.rawBody.toString('utf8') : undefined;
    return this.pagamentosService.processarWebhook(payload, signature, rawBody, eventId);
  }

  /**
   * RNF04: Auditoria de transações (somente GESTOR).
   */
  @Roles(UserRole.GESTOR)
  @Get('gestor')
  async findAllGestor() {
    return this.pagamentosService.findAllGestor();
  }

  /**
   * Consulta o status do pagamento de uma reserva (aprovado, pendente, recusado ou estornado).
   */
  @Get('reserva/:bookingId')
  async statusPorReserva(
    @Param('bookingId') bookingId: string,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.pagamentosService.buscarStatusPorReserva(
      req.user.sub,
      bookingId,
      req.user.role === UserRole.GESTOR,
    );
  }

  /**
   * Sincroniza o status junto ao PagBank quando o cliente retorna do checkout externo.
   */
  @Post('reserva/:bookingId/sincronizar')
  @HttpCode(HttpStatus.OK)
  async sincronizarReserva(
    @Param('bookingId') bookingId: string,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.pagamentosService.sincronizarPorReserva(
      req.user.sub,
      bookingId,
      req.user.role === UserRole.GESTOR,
    );
  }

  /**
   * Política de cancelamento e reembolso
   */
  @Post('reserva/:bookingId/cancelar')
  @HttpCode(HttpStatus.OK)
  async cancelarReserva(
    @Param('bookingId') bookingId: string,
    @Body() dto: CancelarReservaDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.pagamentosService.cancelarReservaComReembolso(
      req.user.sub,
      bookingId,
      req.user.role === UserRole.GESTOR,
      dto.motivo,
    );
  }

  /**
   * US10: Download do comprovante da transação em PDF.
   */
  @Get(':id/comprovante')
  async baixarComprovante(
    @Param('id') id: string,
    @Request() req: AuthenticatedRequest,
    @Res() res: Response,
  ) {
    const { buffer, filename } = await this.pagamentosService.gerarComprovantePdf(
      req.user.sub,
      id,
      req.user.role === UserRole.GESTOR,
    );

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': buffer.length,
    });
    res.end(buffer);
  }
}