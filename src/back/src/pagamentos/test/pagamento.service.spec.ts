import { describe, it, expect, beforeEach, vi } from 'vitest';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { PagamentosService } from '../pagamentos.service.js';
import { BookingStatus, PaymentStatus } from '../../generated/prisma/enums.js';

describe('PagamentosService (US10, RN03, RNF04, RNF05)', () => {
  let service: PagamentosService;

  const mockPrisma = {
    booking: {
      findUnique: vi.fn(),
      update: vi.fn(),
      updateMany: vi.fn(),
    },
    payment: {
      create: vi.fn(),
      findFirst: vi.fn(),
      findUnique: vi.fn(),
      findMany: vi.fn(),
      update: vi.fn(),
      updateMany: vi.fn(),
    },
    paymentWebhookLog: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    $queryRaw: vi.fn(),
    $executeRaw: vi.fn(),
    $transaction: vi.fn(),
  };

  const mockPagBank = {
    createRedirectCheckout: vi.fn(),
    fetchCheckoutStatus: vi.fn(),
    refundCharge: vi.fn(),
    verifyWebhookAuthenticity: vi.fn().mockReturnValue(true),
    parseNotificationPayload: vi.fn(),
  };

  const mockPdf = {
    gerarComprovanteBuffer: vi.fn().mockResolvedValue(Buffer.from('%PDF-1.4 mock')),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockPrisma.$transaction.mockImplementation(async (cb: (tx: typeof mockPrisma) => unknown) =>
      cb(mockPrisma),
    );
    service = new PagamentosService(
      mockPrisma as never,
      mockPagBank as never,
      mockPdf as never,
    );
  });

  it('deve criar checkout PagBank com redirecionamento para reserva PENDING válida (US10 / RN03)', async () => {
    const futuro = new Date(Date.now() + 20 * 60_000);
    mockPrisma.booking.findUnique.mockResolvedValue({
      id: 'book-1',
      userId: 'user-1',
      seats: 2,
      totalAmount: '300.00',
      status: BookingStatus.PENDING,
      expiresAt: futuro,
      user: { id: 'user-1', name: 'Filipe', email: 'filipe@teste.com' },
      experience: { id: 'exp-1', title: 'Trilha Cerrado', startsAt: new Date(Date.now() + 86400_000), capacity: 10 },
      payments: [],
    });

    mockPagBank.createRedirectCheckout.mockResolvedValue({
      checkoutId: 'CHEC_123',
      checkoutUrl: 'https://pagamento.sandbox.pagseguro.uol.com.br/checkout/CHEC_123',
      externalId: 'CHEC_123',
    });

    mockPrisma.payment.create.mockResolvedValue({
      id: 'pay-1',
      bookingId: 'book-1',
      amount: '300.00',
      method: 'CHECKOUT_PAGBANK',
      status: PaymentStatus.PENDING,
      externalId: 'CHEC_123',
      checkoutId: 'CHEC_123',
      checkoutUrl: 'https://pagamento.sandbox.pagseguro.uol.com.br/checkout/CHEC_123',
      chargeId: null,
      installments: 1,
      refundedAmount: null,
      retainedAmount: null,
      failureReason: null,
      paidAt: null,
      refundedAt: null,
      createdAt: new Date(),
    });

    const res = await service.iniciarCheckout('user-1', 'book-1');

    expect(res.checkoutUrl).toContain('CHEC_123');
    expect(res.payment.status).toBe(PaymentStatus.PENDING);
    expect(mockPagBank.createRedirectCheckout).toHaveBeenCalledWith(
      expect.objectContaining({ bookingId: 'book-1', seats: 2, unitPriceCents: 15000 }),
    );
  });

  it('deve negar tentativa de pagar reserva de outro usuário (RNF04)', async () => {
    mockPrisma.booking.findUnique.mockResolvedValue({
      id: 'book-1',
      userId: 'dono-original',
      status: BookingStatus.PENDING,
      expiresAt: new Date(Date.now() + 20 * 60_000),
      payments: [],
    });

    await expect(service.iniciarCheckout('invasor', 'book-1')).rejects.toThrow(ForbiddenException);
  });

  it('deve aprovar pagamento e confirmar reserva no webhook, ignorando notificações duplicadas (US10 / RNF05)', async () => {
    mockPagBank.parseNotificationPayload.mockReturnValue({
      eventKey: 'CHAR_999:PAID',
      bookingId: 'book-1',
      externalId: 'ORDE_999',
      chargeId: 'CHAR_999',
      status: PaymentStatus.PAID,
      method: 'CREDIT_CARD',
      installments: 3,
    });

    // 1ª chamada: evento ainda não processado
    mockPrisma.paymentWebhookLog.findUnique.mockResolvedValueOnce(null);
    mockPrisma.payment.findFirst.mockResolvedValueOnce({
      id: 'pay-1',
      bookingId: 'book-1',
      status: PaymentStatus.PENDING,
      booking: { id: 'book-1', status: BookingStatus.PENDING },
    });

    const first = await service.processarWebhook({ id: 'ORDE_999' });
    expect(first).toEqual(
      expect.objectContaining({ received: true, duplicate: false, status: PaymentStatus.PAID }),
    );
    expect(mockPrisma.booking.update).toHaveBeenCalledWith({
      where: { id: 'book-1' },
      data: { status: BookingStatus.CONFIRMED },
    });

    // 2ª chamada (duplicada): evento já existe no PaymentWebhookLog
    mockPrisma.paymentWebhookLog.findUnique.mockResolvedValueOnce({ id: 'log-1', eventKey: 'CHAR_999:PAID' });

    const second = await service.processarWebhook({ id: 'ORDE_999' });
    expect(second).toEqual(expect.objectContaining({ received: true, duplicate: true }));
    expect(mockPrisma.booking.update).toHaveBeenCalledTimes(1);
  });

  it('não deve confirmar vaga quando pagamento for recusado (US10)', async () => {
    mockPagBank.parseNotificationPayload.mockReturnValue({
      eventKey: 'CHAR_888:FAILED',
      bookingId: 'book-1',
      chargeId: 'CHAR_888',
      status: PaymentStatus.FAILED,
      failureReason: 'Cartão sem limite',
    });

    mockPrisma.paymentWebhookLog.findUnique.mockResolvedValueOnce(null);
    mockPrisma.payment.findFirst.mockResolvedValueOnce({
      id: 'pay-1',
      bookingId: 'book-1',
      status: PaymentStatus.PENDING,
      booking: { id: 'book-1', status: BookingStatus.PENDING },
    });

    await service.processarWebhook({ id: 'CHAR_888' });

    expect(mockPrisma.payment.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: PaymentStatus.FAILED, failureReason: 'Cartão sem limite' }),
      }),
    );
    expect(mockPrisma.booking.update).not.toHaveBeenCalled();
  });

  it('deve aplicar reembolso de 100% em até 7 dias do pagamento e retenção de 10% após 7 dias (Opção A)', async () => {
    const futuroInicio = new Date(Date.now() + 20 * 24 * 3600_000);

    // Dentro de 7 dias (2 dias após pagamento) -> 100%
    mockPrisma.booking.findUnique.mockResolvedValueOnce({
      id: 'book-1',
      userId: 'user-1',
      experienceId: 'exp-1',
      seats: 2,
      status: BookingStatus.CONFIRMED,
      experience: { id: 'exp-1', title: 'Trilha', startsAt: futuroInicio, capacity: 10 },
      payments: [
        {
          id: 'pay-1',
          status: PaymentStatus.PAID,
          amount: '200.00',
          chargeId: 'CHAR_1',
          externalId: 'ORDE_1',
          paidAt: new Date(Date.now() - 2 * 24 * 3600_000),
          createdAt: new Date(),
        },
      ],
    });
    mockPrisma.booking.updateMany.mockResolvedValue({ count: 1 });

    const res100 = await service.cancelarReservaComReembolso('user-1', 'book-1');
    expect(res100.refundPercent).toBe(100);
    expect(res100.retainedPercent).toBe(0);
    expect(mockPagBank.refundCharge).toHaveBeenCalledWith('CHAR_1', 20000);

    // Após 7 dias (10 dias após pagamento) -> 90% estornado, 10% retido
    mockPrisma.booking.findUnique.mockResolvedValueOnce({
      id: 'book-2',
      userId: 'user-1',
      experienceId: 'exp-1',
      seats: 2,
      status: BookingStatus.CONFIRMED,
      experience: { id: 'exp-1', title: 'Trilha', startsAt: futuroInicio, capacity: 10 },
      payments: [
        {
          id: 'pay-2',
          status: PaymentStatus.PAID,
          amount: '200.00',
          chargeId: 'CHAR_2',
          externalId: 'ORDE_2',
          paidAt: new Date(Date.now() - 10 * 24 * 3600_000),
          createdAt: new Date(),
        },
      ],
    });

    const res90 = await service.cancelarReservaComReembolso('user-1', 'book-2');
    expect(res90.refundPercent).toBe(90);
    expect(res90.retainedPercent).toBe(10);
    expect(mockPagBank.refundCharge).toHaveBeenCalledWith('CHAR_2', 18000);
  });

  it('deve bloquear emissão de PDF se pagamento não estiver aprovado', async () => {
    mockPrisma.payment.findUnique.mockResolvedValue({
      id: 'pay-1',
      status: PaymentStatus.PENDING,
      booking: { userId: 'user-1' },
    });

    await expect(service.gerarComprovantePdf('user-1', 'pay-1')).rejects.toThrow(BadRequestException);
  });
});