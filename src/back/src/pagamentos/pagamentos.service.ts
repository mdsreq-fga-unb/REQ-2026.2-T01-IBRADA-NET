import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { BookingStatus, PaymentStatus } from '../generated/prisma/enums.js';
import {
  centsToDecimalString,
  centsToFormattedBrl,
  decimalStringToCents,
} from '../experiencias/utils/currency.util.js';
import { PagBankService, type NormalizedPagBankNotification } from './pagbank.service.js';
import { ComprovantePdfService } from './comprovante-pdf.service.js';
import {
  PERCENTUAL_RETENCAO_APOS_PRAZO,
  PRAZO_REEMBOLSO_INTEGRAL_DIAS,
  PRAZO_REEMBOLSO_INTEGRAL_MS,
} from './pagamentos.constants.js';

const TRANSACTION_OPTIONS = {
  maxWait: 10_000,
  timeout: 15_000,
} as const;

@Injectable()
export class PagamentosService {
  private readonly logger = new Logger(PagamentosService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly pagBankService: PagBankService,
    private readonly comprovantePdfService: ComprovantePdfService,
  ) {}

  /**
   * US10 / RN03: Inicia o checkout externo PagBank com redirecionamento para uma reserva PENDING.
   * Cobra 100% do valor da reserva em pagamento único (PIX, Débito ou Crédito até 3x sem juros).
   */
  async iniciarCheckout(userId: string, bookingId: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        user: { select: { id: true, name: true, email: true } },
        experience: { select: { id: true, title: true, startsAt: true, capacity: true } },
        payments: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!booking) {
      throw new NotFoundException('Reserva não encontrada.');
    }

    if (booking.userId !== userId) {
      this.logger.warn(
        `[RNF04] Tentativa de iniciar pagamento em reserva de outro usuário | dataHora=${new Date().toISOString()} | bookingId=${bookingId} | userId=${userId}`,
      );
      throw new ForbiddenException('Você não tem permissão para pagar esta reserva.');
    }

    if (booking.status === BookingStatus.CONFIRMED) {
      throw new ConflictException('Esta reserva já está paga e confirmada.');
    }

    if (booking.status === BookingStatus.CANCELED) {
      throw new BadRequestException('Esta reserva foi cancelada e não pode mais ser paga.');
    }

    const now = new Date();
    if (booking.expiresAt <= now) {
      throw new BadRequestException(
        'O prazo de 30 minutos para pagamento desta reserva expirou. Faça uma nova reserva.',
      );
    }

    // Reaproveita checkout PENDING já criado se ainda houver URL válida e não houver falha.
    const pendingPayment = booking.payments.find(
      (p) => p.status === PaymentStatus.PENDING && Boolean(p.checkoutUrl),
    );
    if (pendingPayment && pendingPayment.checkoutUrl) {
      return {
        message: 'Sessão de pagamento recuperada. Redirecionando para o PagBank.',
        checkoutUrl: pendingPayment.checkoutUrl,
        payment: this.formatarPagamento(pendingPayment),
      };
    }

    const totalCents = decimalStringToCents(String(booking.totalAmount));
    const unitPriceCents = Math.round(totalCents / booking.seats);

    const checkout = await this.pagBankService.createRedirectCheckout({
      bookingId: booking.id,
      expiresAt: booking.expiresAt,
      customerName: booking.user.name,
      customerEmail: booking.user.email,
      experienceId: booking.experience.id,
      experienceTitle: booking.experience.title,
      seats: booking.seats,
      unitPriceCents,
    });

    const payment = await this.prisma.payment.create({
      data: {
        bookingId: booking.id,
        amount: centsToDecimalString(totalCents),
        method: 'CHECKOUT_PAGBANK',
        status: PaymentStatus.PENDING,
        externalId: checkout.externalId,
        checkoutId: checkout.checkoutId,
        checkoutUrl: checkout.checkoutUrl,
      },
    });

    this.logger.log(
      `Checkout PagBank ${checkout.checkoutId} criado para reserva ${booking.id} (pagamento ${payment.id})`,
    );

    return {
      message: 'Redirecionando para o gateway de pagamento PagBank.',
      checkoutUrl: checkout.checkoutUrl,
      payment: this.formatarPagamento(payment),
    };
  }

  /**
   * RNF05: Processa notificações de webhook do PagBank com idempotência estrita.
   * Impede que notificações repetidas sejam processadas em duplicidade.
   */
  async processarWebhook(rawPayload: unknown, signatureHeader?: string, rawBody?: string, headerEventId?: string) {
    if (!this.pagBankService.verifyWebhookAuthenticity(rawBody ?? JSON.stringify(rawPayload ?? {}), signatureHeader)) {
      this.logger.warn(
        `[RNF04/RNF05] Assinatura inválida recebida no webhook PagBank | dataHora=${new Date().toISOString()}`,
      );
      throw new UnauthorizedException('Assinatura de webhook inválida.');
    }

    const notificacao = this.pagBankService.parseNotificationPayload(rawPayload, headerEventId);
    return this.aplicarNotificacaoIdempotente(notificacao, rawPayload);
  }

  /**
   * Sincroniza ativamente o status do pagamento quando o cliente retorna do PagBank.
   */
  async sincronizarPorReserva(userId: string, bookingId: string, isGestor = false) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        payments: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!booking) {
      throw new NotFoundException('Reserva não encontrada.');
    }

    if (!isGestor && booking.userId !== userId) {
      this.logger.warn(
        `[RNF04] Tentativa de consulta de pagamento de terceiros | dataHora=${new Date().toISOString()} | bookingId=${bookingId} | userId=${userId}`,
      );
      throw new ForbiddenException('Você não tem permissão para consultar esta reserva.');
    }

    const ultimo = booking.payments[0];
    if (ultimo && ultimo.status === PaymentStatus.PENDING && ultimo.checkoutId) {
      const remoto = await this.pagBankService.fetchCheckoutStatus(ultimo.checkoutId);
      if (remoto && remoto.status !== PaymentStatus.PENDING) {
        await this.aplicarNotificacaoIdempotente(remoto, remoto);
      }
    }

    return this.buscarStatusPorReserva(userId, bookingId, isGestor);
  }

  /**
   * Consulta o status consolidado da reserva e do pagamento (aprovado, pendente, recusado ou estornado).
   */
  async buscarStatusPorReserva(userId: string, bookingId: string, isGestor = false) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        experience: {
          select: {
            id: true,
            slug: true,
            title: true,
            location: true,
            startsAt: true,
            endsAt: true,
          },
        },
        payments: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!booking) {
      throw new NotFoundException('Reserva não encontrada.');
    }

    if (!isGestor && booking.userId !== userId) {
      throw new ForbiddenException('Você não tem permissão para acessar os pagamentos desta reserva.');
    }

    const ultimoPagamento = booking.payments[0] ?? null;

    return {
      booking: {
        id: booking.id,
        status: booking.status,
        seats: booking.seats,
        totalAmount: Number(booking.totalAmount),
        totalAmountFormatted: centsToFormattedBrl(decimalStringToCents(String(booking.totalAmount))),
        expiresAt: booking.expiresAt,
        experience: booking.experience,
      },
      latestPayment: ultimoPagamento ? this.formatarPagamento(ultimoPagamento) : null,
      payments: booking.payments.map((p) => this.formatarPagamento(p)),
    };
  }

  /**
   * US10: Gera o comprovante PDF baixável para pagamentos aprovados (ou estornados).
   */
  async gerarComprovantePdf(userId: string, paymentId: string, isGestor = false): Promise<{
    buffer: Buffer;
    filename: string;
  }> {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        booking: {
          include: {
            user: { select: { id: true, name: true, email: true } },
            experience: true,
          },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException('Pagamento não encontrado.');
    }

    if (!isGestor && payment.booking.userId !== userId) {
      this.logger.warn(
        `[RNF04] Tentativa de download de comprovante de terceiros | dataHora=${new Date().toISOString()} | paymentId=${paymentId} | userId=${userId}`,
      );
      throw new ForbiddenException('Você não tem permissão para baixar este comprovante.');
    }

    if (payment.status !== PaymentStatus.PAID && payment.status !== PaymentStatus.REFUNDED) {
      throw new BadRequestException(
        'O comprovante só está disponível após a aprovação do pagamento.',
      );
    }

    const buffer = await this.comprovantePdfService.gerarComprovanteBuffer({
      paymentId: payment.id,
      bookingId: payment.booking.id,
      status: payment.status,
      method: payment.method,
      installments: payment.installments,
      externalId: payment.externalId,
      chargeId: payment.chargeId,
      amount: String(payment.amount),
      refundedAmount: payment.refundedAmount ? String(payment.refundedAmount) : null,
      retainedAmount: payment.retainedAmount ? String(payment.retainedAmount) : null,
      paidAt: payment.paidAt ?? payment.createdAt,
      refundedAt: payment.refundedAt,
      customerName: payment.booking.user.name,
      customerEmail: payment.booking.user.email,
      experienceTitle: payment.booking.experience.title,
      experienceLocation: payment.booking.experience.location,
      experienceBiome: payment.booking.experience.biome,
      startsAt: payment.booking.experience.startsAt,
      endsAt: payment.booking.experience.endsAt,
      meetingPoint: payment.booking.experience.meetingPoint,
      meetingTime: payment.booking.experience.meetingTime,
      seats: payment.booking.seats,
    });

    return {
      buffer,
      filename: `comprovante-ibrada-${payment.booking.id}.pdf`,
    };
  }

  /**
   * Política de Cancelamento e Reembolso (Opção A):
   * - Até 7 dias corridos após o pagamento (`paidAt`): estorno de 100% (retenção 0%).
   * - Após 7 dias corridos do pagamento (antes do início do pacote): retenção de 10% (estorno de 90%).
   * - Reservas PENDING são canceladas sem cobrança e devolvem as vagas imediatamente.
   */
  async cancelarReservaComReembolso(
    userId: string,
    bookingId: string,
    isGestor = false,
    motivo?: string,
  ) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        experience: { select: { id: true, title: true, startsAt: true, capacity: true } },
        payments: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!booking) {
      throw new NotFoundException('Reserva não encontrada.');
    }

    if (!isGestor && booking.userId !== userId) {
      this.logger.warn(
        `[RNF04] Tentativa de cancelamento de reserva de terceiros | dataHora=${new Date().toISOString()} | bookingId=${bookingId} | userId=${userId}`,
      );
      throw new ForbiddenException('Você não tem permissão para cancelar esta reserva.');
    }

    if (booking.status === BookingStatus.CANCELED) {
      throw new BadRequestException('Esta reserva já está cancelada.');
    }

    const now = new Date();
    if (booking.experience.startsAt <= now) {
      throw new BadRequestException(
        'Não é possível cancelar uma reserva após a data de início do pacote.',
      );
    }

    // Caso 1: Reserva PENDING (ainda não paga)
    if (booking.status === BookingStatus.PENDING) {
      await this.prisma.$transaction(async (tx) => {
        await tx.$queryRaw`
          SELECT id FROM Experiencia WHERE id = ${booking.experienceId} FOR UPDATE
        `;

        const updated = await tx.booking.updateMany({
          where: { id: booking.id, status: BookingStatus.PENDING },
          data: { status: BookingStatus.CANCELED },
        });

        if (updated.count === 0) {
          throw new ConflictException('O status da reserva foi alterado durante o cancelamento.');
        }

        await tx.$executeRaw`
          UPDATE Experiencia
          SET availableSeats = LEAST(capacity, availableSeats + ${booking.seats})
          WHERE id = ${booking.experienceId}
        `;

        await tx.payment.updateMany({
          where: { bookingId: booking.id, status: PaymentStatus.PENDING },
          data: {
            status: PaymentStatus.FAILED,
            failureReason: motivo?.trim() || 'Reserva cancelada antes da conclusão do pagamento.',
          },
        });
      }, TRANSACTION_OPTIONS);

      return {
        message: 'Reserva pendente cancelada com sucesso e vagas devolvidas ao catálogo.',
        refundApplied: false,
        refundPercent: 0,
        retainedPercent: 0,
        refundAmountFormatted: 'R$ 0,00',
        retainedAmountFormatted: 'R$ 0,00',
      };
    }

    // Caso 2: Reserva CONFIRMED (paga) -> aplica Opção A (7 dias após paidAt)
    const paidPayment = booking.payments.find((p) => p.status === PaymentStatus.PAID);
    if (!paidPayment) {
      throw new BadRequestException('Nenhum pagamento aprovado encontrado para esta reserva.');
    }

    const paidAt = paidPayment.paidAt ?? paidPayment.createdAt;
    const dentroDoPrazoIntegral = now.getTime() - paidAt.getTime() <= PRAZO_REEMBOLSO_INTEGRAL_MS;

    const totalCents = decimalStringToCents(String(paidPayment.amount));
    const retainedCents = dentroDoPrazoIntegral
      ? 0
      : Math.round(totalCents * PERCENTUAL_RETENCAO_APOS_PRAZO);
    const refundCents = totalCents - retainedCents;

    const targetChargeId = paidPayment.chargeId ?? paidPayment.externalId;
    if (targetChargeId && refundCents > 0) {
      await this.pagBankService.refundCharge(targetChargeId, refundCents);
    }

    const refundDecimal = centsToDecimalString(refundCents);
    const retainedDecimal = centsToDecimalString(retainedCents);

    await this.prisma.$transaction(async (tx) => {
      await tx.$queryRaw`
        SELECT id FROM Experiencia WHERE id = ${booking.experienceId} FOR UPDATE
      `;

      const updatedBooking = await tx.booking.updateMany({
        where: { id: booking.id, status: BookingStatus.CONFIRMED },
        data: { status: BookingStatus.CANCELED },
      });

      if (updatedBooking.count === 0) {
        throw new ConflictException('A reserva já foi cancelada anteriormente.');
      }

      await tx.$executeRaw`
        UPDATE Experiencia
        SET availableSeats = LEAST(capacity, availableSeats + ${booking.seats})
        WHERE id = ${booking.experienceId}
      `;

      await tx.payment.update({
        where: { id: paidPayment.id },
        data: {
          status: PaymentStatus.REFUNDED,
          refundedAmount: refundDecimal,
          retainedAmount: retainedDecimal,
          refundedAt: now,
        },
      });
    }, TRANSACTION_OPTIONS);

    const refundPercent = dentroDoPrazoIntegral ? 100 : 90;
    const retainedPercent = dentroDoPrazoIntegral ? 0 : 10;

    this.logger.log(
      `Reserva ${booking.id} cancelada | prazoIntegral=${dentroDoPrazoIntegral} | estorno=${refundDecimal} (${refundPercent}%) | retencao=${retainedDecimal} (${retainedPercent}%)`,
    );

    return {
      message: dentroDoPrazoIntegral
        ? `Reserva cancelada dentro de ${PRAZO_REEMBOLSO_INTEGRAL_DIAS} dias após o pagamento. Estorno integral (100%) solicitado.`
        : `Reserva cancelada após ${PRAZO_REEMBOLSO_INTEGRAL_DIAS} dias do pagamento. Aplicada retenção de 10% e estorno de 90%.`,
      refundApplied: true,
      withinFreeCancellationWindow: dentroDoPrazoIntegral,
      refundPercent,
      retainedPercent,
      refundAmount: Number(refundDecimal),
      refundAmountFormatted: centsToFormattedBrl(refundCents),
      retainedAmount: Number(retainedDecimal),
      retainedAmountFormatted: centsToFormattedBrl(retainedCents),
    };
  }

  /**
   * Lista todas as transações para auditoria do Gestor (RNF04).
   */
  async findAllGestor() {
    const payments = await this.prisma.payment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        booking: {
          select: {
            id: true,
            status: true,
            seats: true,
            user: { select: { id: true, name: true, email: true } },
            experience: { select: { id: true, title: true, slug: true } },
          },
        },
      },
    });

    return payments.map((p) => ({
      ...this.formatarPagamento(p),
      booking: p.booking,
    }));
  }

  /**
   * Núcleo transacional e idempotente (RNF05) para atualização de pagamento e reserva.
   */
  private async aplicarNotificacaoIdempotente(
    notificacao: NormalizedPagBankNotification,
    rawPayload: unknown,
  ) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Verifica se o evento já foi processado anteriormente (RNF05)
      const jaProcessado = await tx.paymentWebhookLog.findUnique({
        where: { eventKey: notificacao.eventKey },
      });

      if (jaProcessado) {
        this.logger.log(`[RNF05] Notificação duplicada ignorada: ${notificacao.eventKey}`);
        return { received: true, duplicate: true, status: notificacao.status };
      }

      // Localiza o pagamento pelo checkoutId, externalId ou bookingId
      const payment = await tx.payment.findFirst({
        where: {
          OR: [
            ...(notificacao.checkoutId ? [{ checkoutId: notificacao.checkoutId }] : []),
            ...(notificacao.externalId ? [{ externalId: notificacao.externalId }] : []),
            ...(notificacao.bookingId ? [{ bookingId: notificacao.bookingId }] : []),
          ],
        },
        orderBy: { createdAt: 'desc' },
        include: { booking: true },
      });

      // Registra o evento de webhook antes de concluir a transação para travar duplicidades
      await tx.paymentWebhookLog.create({
        data: {
          eventKey: notificacao.eventKey,
          externalId: notificacao.externalId ?? notificacao.checkoutId ?? null,
          status: notificacao.status,
          rawPayload: (rawPayload ?? {}) as object,
        },
      });

      if (!payment) {
        this.logger.warn(`Webhook recebido para referência não encontrada: ${notificacao.eventKey}`);
        return { received: true, duplicate: false, matched: false };
      }

      // Não regride pagamentos já aprovados ou estornados
      if (payment.status === PaymentStatus.PAID || payment.status === PaymentStatus.REFUNDED) {
        return { received: true, duplicate: true, status: payment.status };
      }

      const now = new Date();

      if (notificacao.status === PaymentStatus.PAID) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.PAID,
            method: notificacao.method ?? payment.method,
            installments: notificacao.installments ?? 1,
            chargeId: notificacao.chargeId ?? payment.chargeId,
            externalId: notificacao.externalId ?? payment.externalId,
            failureReason: null,
            paidAt: now,
          },
        });

        if (payment.booking.status === BookingStatus.PENDING) {
          await tx.booking.update({
            where: { id: payment.bookingId },
            data: { status: BookingStatus.CONFIRMED },
          });
        }

        this.logger.log(
          `Pagamento ${payment.id} APROVADO e reserva ${payment.bookingId} CONFIRMADA.`,
        );
      } else if (notificacao.status === PaymentStatus.FAILED) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.FAILED,
            method: notificacao.method ?? payment.method,
            chargeId: notificacao.chargeId ?? payment.chargeId,
            failureReason:
              notificacao.failureReason ?? 'Pagamento recusado pelo gateway externo.',
          },
        });

        // A vaga NÃO é confirmada: a reserva permanece PENDING dentro dos 30 min para nova tentativa
        this.logger.warn(
          `Pagamento ${payment.id} RECUSADO para reserva ${payment.bookingId}. Vaga não confirmada.`,
        );
      }

      return {
        received: true,
        duplicate: false,
        matched: true,
        paymentId: payment.id,
        bookingId: payment.bookingId,
        status: notificacao.status,
      };
    }, TRANSACTION_OPTIONS);
  }

  private formatarPagamento(payment: {
    id: string;
    bookingId: string;
    amount: unknown;
    method: string;
    status: PaymentStatus;
    externalId: string | null;
    checkoutId: string | null;
    checkoutUrl: string | null;
    chargeId: string | null;
    installments: number;
    refundedAmount: unknown;
    retainedAmount: unknown;
    failureReason: string | null;
    paidAt: Date | null;
    refundedAt: Date | null;
    createdAt: Date;
  }) {
    const amountCents = decimalStringToCents(String(payment.amount));
    const statusLabelMap: Record<PaymentStatus, string> = {
      PENDING: 'Pendente',
      PAID: 'Aprovado',
      FAILED: 'Recusado',
      REFUNDED: 'Estornado',
    };

    return {
      id: payment.id,
      bookingId: payment.bookingId,
      amount: Number(payment.amount),
      amountCents,
      amountFormatted: centsToFormattedBrl(amountCents),
      method: payment.method,
      status: payment.status,
      statusLabel: statusLabelMap[payment.status],
      externalId: payment.externalId,
      checkoutId: payment.checkoutId,
      checkoutUrl: payment.checkoutUrl,
      chargeId: payment.chargeId,
      installments: payment.installments,
      refundedAmount: payment.refundedAmount ? Number(payment.refundedAmount) : null,
      retainedAmount: payment.retainedAmount ? Number(payment.retainedAmount) : null,
      failureReason: payment.failureReason,
      paidAt: payment.paidAt,
      refundedAt: payment.refundedAt,
      createdAt: payment.createdAt,
    };
  }
}