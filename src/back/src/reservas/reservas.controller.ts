import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Param,
  Patch,
  Post,
  Request,
  Req,
} from '@nestjs/common';
import type { AuthenticatedRequest } from '../auth/auth.types.js';
import { CreateReservaDto } from './dto/create-reserva.dto.js';
import { AlterarReservaDto, ConfirmarReservaDto } from './dto/reservas.dto.js';
import { PagamentosService } from './pagamentos.service.js';
import { ReservasService } from './reservas.service.js';

@Controller('reservas')
export class ReservasController {
  private readonly logger = new Logger(ReservasController.name);

  constructor(
    private readonly reservas: ReservasService,
    private readonly pagamentos: PagamentosService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Request() req: AuthenticatedRequest, @Body() dto: CreateReservaDto) {
    this.logger.log(
      `Usuário ${req.user.email} solicitou reserva de ${dto.seats} vaga(s) na experiência ${dto.experienceId} (US08)`,
    );
    return this.reservas.create(req.user.sub, dto);
  }

  @Get(':id')
  resumo(@Param('id') id: string, @Req() request: AuthenticatedRequest) {
    return this.reservas.resumo(id, request.user.sub);
  }

  @Patch(':id')
  alterar(
    @Param('id') id: string,
    @Req() request: AuthenticatedRequest,
    @Body() dto: AlterarReservaDto,
  ) {
    return this.reservas.alterarQuantidade(id, request.user.sub, dto.seats, dto.revision);
  }

  @Post(':id/confirmar')
  @HttpCode(HttpStatus.OK)
  confirmar(
    @Param('id') id: string,
    @Req() request: AuthenticatedRequest,
    @Body() dto: ConfirmarReservaDto,
  ) {
    return this.reservas.confirmar(id, request.user.sub, dto.revision);
  }

  @Post(':id/pagamentos')
  @HttpCode(HttpStatus.OK)
  iniciarPagamento(@Param('id') id: string, @Req() request: AuthenticatedRequest) {
    return this.pagamentos.iniciar(id, request.user.sub);
  }

  @Get(':id/comprovante')
  comprovante(@Param('id') id: string, @Req() request: AuthenticatedRequest) {
    return this.reservas.comprovante(id, request.user.sub);
  }
}
