import { createHash } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PaymentStatus } from '../../generated/prisma/enums.js';
import { PagBankService } from '../pagbank.service.js';

describe('PagBankService (Checkout v4 & Webhooks)', () => {
  let service: PagBankService;
  const fetchMock = vi.fn();

  const baseInput = {
    bookingId: 'book-1',
    expiresAt: new Date('2026-12-01T15:30:00.123Z'),
    customerName: 'Arthur Cliente',
    customerEmail: 'arthur@exemplo.com',
    experienceId: 'exp-1',
    experienceTitle: 'Trilha das Nascentes',
    seats: 2,
    unitPriceCents: 9500,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('fetch', fetchMock);
    vi.stubEnv('NODE_ENV', 'test');
    vi.stubEnv('PAGBANK_API_URL', 'https://sandbox.api.pagseguro.com');
    vi.stubEnv('PAGBANK_TOKEN', 'token-sandbox-123');
    vi.stubEnv('PAGBANK_MOCK_MODE', 'false');
    vi.stubEnv('PAGBANK_WEBHOOK_VERIFY', 'false');
    service = new PagBankService();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('envia redirect_url, notification_urls, payment_notification_urls e expiration_date RFC 3339 quando URLs são HTTPS', async () => {
    vi.stubEnv('FRONTEND_URL', 'https://app.ibrada.org.br');
    vi.stubEnv('BACKEND_PUBLIC_URL', 'https://api.ibrada.org.br');

    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        id: 'CHEC_123',
        links: [{ rel: 'PAY', href: 'https://pagamento.sandbox.pagseguro.uol.com.br/CHEC_123' }],
      }),
    });

    const result = await service.createRedirectCheckout(baseInput);

    expect(result.checkoutId).toBe('CHEC_123');
    expect(result.checkoutUrl).toContain('CHEC_123');

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const sent = JSON.parse(init.body as string) as Record<string, unknown>;

    expect(sent.expiration_date).toBe('2026-12-01T15:30:00+00:00');
    expect(sent.redirect_url).toBe('https://app.ibrada.org.br/reservas/book-1/pagamento?retorno=gateway');
    expect(sent.notification_urls).toEqual(['https://api.ibrada.org.br/pagamentos/webhook']);
    expect(sent.payment_notification_urls).toEqual(['https://api.ibrada.org.br/pagamentos/webhook']);
  });

  it('omite redirect_url, notification_urls e payment_notification_urls quando URLs locais são HTTP', async () => {
    vi.stubEnv('FRONTEND_URL', 'http://localhost:3000');
    vi.stubEnv('BACKEND_PUBLIC_URL', 'http://localhost:3001');

    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        id: 'CHEC_LOCAL',
        links: [{ rel: 'PAY', href: 'https://pagamento.sandbox.pagseguro.uol.com.br/CHEC_LOCAL' }],
      }),
    });

    await service.createRedirectCheckout(baseInput);

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const sent = JSON.parse(init.body as string) as Record<string, unknown>;

    expect(sent.expiration_date).toBe('2026-12-01T15:30:00+00:00');
    expect(sent.redirect_url).toBeUndefined();
    expect(sent.notification_urls).toBeUndefined();
    expect(sent.payment_notification_urls).toBeUndefined();
  });

  it('retorna checkout simulado em /checkout-simulado sem chamar fetch quando PAGBANK_MOCK_MODE=true', async () => {
    vi.stubEnv('FRONTEND_URL', 'http://localhost:3000');
    vi.stubEnv('PAGBANK_MOCK_MODE', 'true');

    const result = await service.createRedirectCheckout(baseInput);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.checkoutId).toMatch(/^CHEC_DEMO_/);
    expect(result.checkoutUrl).toContain('http://localhost:3000/checkout-simulado?');
  });

  it('consulta /orders/{id} quando GET /checkouts/{id} retorna orders sem charges embutidas', async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 'CHEC_1',
          reference_id: 'book-1',
          status: 'INACTIVE',
          orders: [{ id: 'ORDE_1' }],
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 'ORDE_1',
          reference_id: 'book-1',
          charges: [
            {
              id: 'CHAR_1',
              status: 'PAID',
              payment_method: { type: 'CREDIT_CARD', installments: 2 },
            },
          ],
        }),
      });

    const status = await service.fetchCheckoutStatus('CHEC_1');

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      'https://sandbox.api.pagseguro.com/checkouts/CHEC_1',
      expect.objectContaining({ method: 'GET' }),
    );
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      'https://sandbox.api.pagseguro.com/orders/ORDE_1',
      expect.objectContaining({ method: 'GET' }),
    );
    expect(status).toMatchObject({
      status: PaymentStatus.PAID,
      chargeId: 'CHAR_1',
      checkoutId: 'CHEC_1',
      bookingId: 'book-1',
      method: 'CREDIT_CARD',
      installments: 2,
    });
  });

  it('usa charges embutidas em orders[] sem chamar /orders/{id} e prioriza charge paga', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        id: 'CHEC_EMBEDDED',
        reference_id: 'book-embedded',
        status: 'INACTIVE',
        orders: [
          {
            id: 'ORDE_EMBEDDED',
            charges: [
              {
                id: 'CHAR_DECLINED',
                status: 'DECLINED',
                payment_response: { message: 'Cartão recusado' },
              },
              {
                id: 'CHAR_PAID',
                status: 'PAID',
                payment_method: { type: 'CREDIT_CARD', installments: 3 },
              },
            ],
          },
        ],
      }),
    });

    const status = await service.fetchCheckoutStatus('CHEC_EMBEDDED');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(status).toMatchObject({
      status: PaymentStatus.PAID,
      chargeId: 'CHAR_PAID',
      checkoutId: 'CHEC_EMBEDDED',
      bookingId: 'book-embedded',
      method: 'CREDIT_CARD',
      installments: 3,
      failureReason: undefined,
    });
  });

  it('recorre ao corpo do checkout quando GET /orders/{id} retorna !ok', async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 'CHEC_FALLBACK',
          reference_id: 'book-fallback',
          status: 'EXPIRED',
          orders: [{ id: 'ORDE_ERR' }],
        }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 502,
      });

    const status = await service.fetchCheckoutStatus('CHEC_FALLBACK');

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(status).toMatchObject({
      status: PaymentStatus.FAILED,
      checkoutId: 'CHEC_FALLBACK',
      bookingId: 'book-fallback',
    });
  });

  it('prioriza charge PAID ou AUTHORIZED em parseNotificationPayload quando há tentativa anterior recusada', () => {
    const paidAfterDecline = service.parseNotificationPayload({
      id: 'ORDE_RETRY',
      reference_id: 'book-retry',
      charges: [
        {
          id: 'CHAR_1',
          status: 'DECLINED',
          payment_method: { type: 'CREDIT_CARD', installments: 1 },
          payment_response: { message: 'Saldo insuficiente' },
        },
        {
          id: 'CHAR_2',
          status: 'PAID',
          payment_method: { type: 'CREDIT_CARD', installments: 2 },
        },
      ],
    });

    expect(paidAfterDecline).toMatchObject({
      status: PaymentStatus.PAID,
      chargeId: 'CHAR_2',
      bookingId: 'book-retry',
      method: 'CREDIT_CARD',
      installments: 2,
      failureReason: undefined,
    });

    const authorizedAfterDecline = service.parseNotificationPayload({
      id: 'ORDE_AUTH',
      reference_id: 'book-auth',
      charges: [
        { id: 'CHAR_FAIL', status: 'DECLINED' },
        { id: 'CHAR_AUTH', status: 'AUTHORIZED', payment_method: { type: 'DEBIT_CARD' } },
      ],
    });

    expect(authorizedAfterDecline).toMatchObject({
      status: PaymentStatus.PAID,
      chargeId: 'CHAR_AUTH',
      method: 'DEBIT_CARD',
    });
  });

  it('seleciona a última charge quando nenhuma foi aprovada', () => {
    const result = service.parseNotificationPayload({
      id: 'ORDE_ALL_DECLINED',
      reference_id: 'book-declined',
      charges: [
        {
          id: 'CHAR_OLD',
          status: 'DECLINED',
          payment_response: { message: 'Erro antigo' },
        },
        {
          id: 'CHAR_NEW',
          status: 'DECLINED',
          payment_method: { type: 'CREDIT_CARD', installments: 1 },
          payment_response: { message: 'Cartão bloqueado' },
        },
      ],
    });

    expect(result).toMatchObject({
      status: PaymentStatus.FAILED,
      chargeId: 'CHAR_NEW',
      failureReason: 'Cartão bloqueado',
    });
  });

  it('valida assinatura SHA-256 x-authenticity-token em tempo constante quando PAGBANK_WEBHOOK_VERIFY=true', () => {
    vi.stubEnv('PAGBANK_WEBHOOK_VERIFY', 'true');
    const rawBody = '{"id":"ORDE_1","status":"PAID"}';
    const validSignature = createHash('sha256')
      .update(`token-sandbox-123-${rawBody}`)
      .digest('hex');

    expect(service.verifyWebhookAuthenticity(rawBody, validSignature)).toBe(true);
    expect(service.verifyWebhookAuthenticity(rawBody, `  ${validSignature.toUpperCase()}  `)).toBe(
      true,
    );
    expect(service.verifyWebhookAuthenticity(rawBody, '0'.repeat(64))).toBe(false);
    expect(service.verifyWebhookAuthenticity(rawBody, 'assinatura-invalida')).toBe(false);
    expect(service.verifyWebhookAuthenticity(rawBody, undefined)).toBe(false);
  });
});
