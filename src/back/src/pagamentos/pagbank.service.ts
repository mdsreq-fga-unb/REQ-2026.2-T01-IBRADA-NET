import {
  BadGatewayException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { createHash, timingSafeEqual } from 'node:crypto';
import { PaymentStatus } from '../generated/prisma/enums.js';
import { MAX_PARCELAS_SEM_JUROS } from './pagamentos.constants.js';

export interface CriarCheckoutPagBankInput {
  bookingId: string;
  expiresAt: Date;
  customerName: string;
  customerEmail: string;
  experienceId: string;
  experienceTitle: string;
  seats: number;
  unitPriceCents: number;
}

export interface CheckoutPagBankResult {
  checkoutId: string;
  checkoutUrl: string;
  externalId: string;
}

export interface NormalizedPagBankNotification {
  eventKey: string;
  bookingId?: string;
  checkoutId?: string;
  externalId?: string;
  chargeId?: string;
  status: PaymentStatus;
  method?: string;
  installments?: number;
  failureReason?: string;
}

interface PagBankLink {
  rel?: string;
  href?: string;
}

interface PagBankChargePayload {
  id?: string;
  reference_id?: string;
  status?: string;
  payment_method?: {
    type?: string;
    installments?: number;
  };
  payment_response?: {
    code?: string;
    message?: string;
  };
}

interface PagBankWebhookBody {
  id?: string;
  reference_id?: string;
  status?: string;
  charges?: PagBankChargePayload[];
  orders?: Array<{
    id?: string;
    reference_id?: string;
    status?: string;
    charges?: PagBankChargePayload[];
  }>;
  payment_method?: {
    type?: string;
    installments?: number;
  };
  payment_response?: {
    code?: string;
    message?: string;
  };
}

@Injectable()
export class PagBankService {
  private readonly logger = new Logger(PagBankService.name);

  private get apiUrl(): string {
    return (process.env.PAGBANK_API_URL ?? 'https://sandbox.api.pagseguro.com').replace(/\/$/, '');
  }

  private get token(): string {
    return process.env.PAGBANK_TOKEN ?? '';
  }

  private get frontendUrl(): string {
    return (process.env.FRONTEND_URL ?? 'http://localhost:3000').replace(/\/$/, '');
  }

  private get backendPublicUrl(): string {
    return (process.env.BACKEND_PUBLIC_URL ?? 'http://localhost:3001').replace(/\/$/, '');
  }

  private get isMockMode(): boolean {
    return (
      process.env.NODE_ENV !== 'production' &&
      process.env.PAGBANK_MOCK_MODE === 'true'
    );
  }

  /**
   * Cria uma sessão de Checkout PagBank com redirecionamento (RN03).
   * Suporta PIX, Cartão de Débito e Cartão de Crédito em até 3x sem juros.
   */
  async createRedirectCheckout(input: CriarCheckoutPagBankInput): Promise<CheckoutPagBankResult> {
    const redirectUrl = `${this.frontendUrl}/reservas/${encodeURIComponent(input.bookingId)}/pagamento?retorno=gateway`;
    const notificationUrl = `${this.backendPublicUrl}/pagamentos/webhook`;

    if (this.isMockMode) {
      const checkoutId = `CHEC_DEMO_${Date.now()}`;
      const totalCents = input.unitPriceCents * input.seats;
      const params = new URLSearchParams({
        bookingId: input.bookingId,
        checkoutId,
        title: input.experienceTitle,
        seats: String(input.seats),
        totalCents: String(totalCents),
      });

      this.logger.warn(`[DEMO] Gerando checkout simulado ${checkoutId} para reserva ${input.bookingId}`);
      return {
        checkoutId,
        checkoutUrl: `${this.frontendUrl}/checkout-simulado?${params.toString()}`,
        externalId: checkoutId,
      };
    }

    if (!this.token) {
      throw new BadGatewayException(
        'Gateway PagBank não configurado no servidor (PAGBANK_TOKEN ausente).',
      );
    }

    const isHttpsRedirect = redirectUrl.startsWith('https://');
    const isHttpsNotification = notificationUrl.startsWith('https://');

    if (!isHttpsNotification) {
      this.logger.warn(
        `BACKEND_PUBLIC_URL (${this.backendPublicUrl}) não usa HTTPS; omitindo notification_urls e payment_notification_urls para evitar erro de validação no PagBank.`,
      );
    }

    if (!isHttpsRedirect) {
      this.logger.warn(
        `FRONTEND_URL (${this.frontendUrl}) não usa HTTPS; omitindo redirect_url para evitar erro de validação no PagBank.`,
      );
    }

    const payload: Record<string, unknown> = {
      reference_id: input.bookingId,
      expiration_date: input.expiresAt.toISOString().replace(/\.\d{3}Z$/, '+00:00'),
      customer: {
        name: input.customerName.slice(0, 120),
        email: input.customerEmail,
      },
      items: [
        {
          reference_id: input.experienceId,
          name: input.experienceTitle.slice(0, 100),
          quantity: input.seats,
          unit_amount: input.unitPriceCents,
        },
      ],
      payment_methods: [
        { type: 'CREDIT_CARD' },
        { type: 'DEBIT_CARD' },
        { type: 'PIX' },
      ],
      payment_methods_configs: [
        {
          type: 'CREDIT_CARD',
          config_options: [
            { option: 'INSTALLMENTS_LIMIT', value: String(MAX_PARCELAS_SEM_JUROS) },
            { option: 'INTEREST_FREE_INSTALLMENTS', value: String(MAX_PARCELAS_SEM_JUROS) },
          ],
        },
      ],
      ...(isHttpsRedirect ? { redirect_url: redirectUrl } : {}),
      ...(isHttpsNotification
        ? {
            notification_urls: [notificationUrl],
            payment_notification_urls: [notificationUrl],
          }
        : {}),
    };

    let response: Response;
    try {
      response = await fetch(`${this.apiUrl}/checkouts`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      this.logger.error(`Falha de rede ao chamar PagBank: ${String(error)}`);
      throw new BadGatewayException('Não foi possível conectar ao gateway PagBank.');
    }

    const body = (await response.json().catch(() => ({}))) as {
      id?: string;
      links?: PagBankLink[];
      error_messages?: Array<{ description?: string }>;
    };

    if (!response.ok || !body.id) {
      const detalhe = body.error_messages?.map((e) => e.description).filter(Boolean).join('; ');
      this.logger.error(`PagBank retornou erro ${response.status}: ${detalhe ?? JSON.stringify(body)}`);
      throw new BadGatewayException(
        detalhe
          ? `Gateway PagBank recusou a criação do checkout: ${detalhe}`
          : 'Erro ao iniciar sessão de pagamento no PagBank.',
      );
    }

    const payLink = body.links?.find((link) => link.rel === 'PAY')?.href;
    if (!payLink) {
      throw new BadGatewayException('PagBank não retornou o link de redirecionamento de pagamento.');
    }

    return {
      checkoutId: body.id,
      checkoutUrl: payLink,
      externalId: body.id,
    };
  }

  private async getJson<T>(path: string): Promise<T | null> {
    const response = await fetch(`${this.apiUrl}${path}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${this.token}`,
        Accept: 'application/json',
      },
    });

    if (!response.ok) return null;
    return (await response.json()) as T;
  }

  /**
   * Consulta o status atual de um checkout/pedido no PagBank (usado no retorno do cliente).
   */
  async fetchCheckoutStatus(checkoutId: string): Promise<NormalizedPagBankNotification | null> {
    if (!this.token) return null;

    try {
      const body = await this.getJson<PagBankWebhookBody>(
        `/checkouts/${encodeURIComponent(checkoutId)}`,
      );
      if (!body) return null;

      if (Array.isArray(body.charges) && body.charges.length > 0) {
        return this.parseNotificationPayload(body);
      }

      if (Array.isArray(body.orders) && body.orders.length > 0) {
        const latestOrder = body.orders[body.orders.length - 1];
        if (Array.isArray(latestOrder.charges) && latestOrder.charges.length > 0) {
          const parsed = this.parseNotificationPayload({
            ...latestOrder,
            reference_id: latestOrder.reference_id ?? body.reference_id,
          });
          return {
            ...parsed,
            checkoutId: parsed.checkoutId ?? checkoutId,
            bookingId: parsed.bookingId ?? body.reference_id,
          };
        }

        if (latestOrder.id) {
          const orderBody = await this.getJson<PagBankWebhookBody>(
            `/orders/${encodeURIComponent(latestOrder.id)}`,
          );

          if (orderBody) {
            const parsed = this.parseNotificationPayload(orderBody);
            return {
              ...parsed,
              checkoutId: parsed.checkoutId ?? checkoutId,
              bookingId: parsed.bookingId ?? body.reference_id,
            };
          }
        }
      }

      return this.parseNotificationPayload(body);
    } catch {
      return null;
    }
  }

  /**
   * Solicita estorno total (100%) ou parcial (90%) de uma cobrança no PagBank.
   */
  async refundCharge(chargeId: string, amountCents: number): Promise<void> {

    if (this.isMockMode) {
      this.logger.warn(`[DEMO] Estorno simulado de ${amountCents} centavos para cobrança ${chargeId}`);
      return;
    }

    if (!this.token) {
      throw new BadGatewayException(
        'Gateway PagBank não configurado no servidor para processar o estorno.',
      );
    }

    let response: Response;
    try {
      response = await fetch(`${this.apiUrl}/charges/${encodeURIComponent(chargeId)}/cancel`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          amount: { value: amountCents },
        }),
      });
    } catch (error) {
      this.logger.error(`Falha de rede ao estornar cobrança ${chargeId}: ${String(error)}`);
      throw new BadGatewayException('Não foi possível conectar ao PagBank para realizar o estorno.');
    }

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      this.logger.error(`Erro ao estornar cobrança ${chargeId} no PagBank (${response.status}): ${errBody}`);
      throw new BadGatewayException('O gateway PagBank não conseguiu processar o estorno no momento.');
    }
  }

  /**
   * Valida assinatura opcional do webhook PagBank (`x-authenticity-token`).
   */
  verifyWebhookAuthenticity(rawBody: string, signatureHeader?: string): boolean {
    if (process.env.PAGBANK_WEBHOOK_VERIFY !== 'true') {
      return true;
    }
    if (!this.token || !signatureHeader) {
      return false;
    }
    const expected = Buffer.from(
      createHash('sha256')
        .update(`${this.token}-${rawBody}`)
        .digest('hex'),
      'utf8',
    );
    const received = Buffer.from(signatureHeader.trim().toLowerCase(), 'utf8');
    return expected.length === received.length && timingSafeEqual(expected, received);
  }

  /**
   * Normaliza payloads de webhook do PagBank (Order, Checkout ou Charge).
   */
  parseNotificationPayload(
    rawPayload: unknown,
    headerEventId?: string,
  ): NormalizedPagBankNotification {
    const body = (rawPayload ?? {}) as PagBankWebhookBody;
    const charge = this.selectPrimaryCharge(body.charges);

    const rawStatus = (charge?.status ?? body.status ?? 'WAITING').toUpperCase();
    const status = this.mapPagBankStatus(rawStatus);

    const externalId = body.id ?? charge?.id;
    const chargeId = charge?.id ?? (body.id?.startsWith('CHAR_') ? body.id : undefined);
    const checkoutId = body.id?.startsWith('CHEC_') ? body.id : undefined;
    const bookingId = body.reference_id ?? charge?.reference_id;

    const method = charge?.payment_method?.type ?? body.payment_method?.type;
    const installments = charge?.payment_method?.installments ?? body.payment_method?.installments;
    const failureReason =
      status === PaymentStatus.FAILED
        ? (charge?.payment_response?.message ??
          body.payment_response?.message ??
          'Pagamento recusado pelo gateway.')
        : undefined;

    const baseId = headerEventId ?? chargeId ?? externalId ?? bookingId ?? 'unknown';
    const eventKey = `${baseId}:${status}`;

    return {
      eventKey,
      bookingId,
      checkoutId,
      externalId,
      chargeId,
      status,
      method,
      installments,
      failureReason,
    };
  }

  private selectPrimaryCharge(charges?: PagBankChargePayload[]): PagBankChargePayload | undefined {
    if (!Array.isArray(charges) || charges.length === 0) {
      return undefined;
    }

    const approvedCharge = charges.find((c) => {
      const status = c.status?.toUpperCase();
      return status === 'PAID' || status === 'AUTHORIZED';
    });

    return approvedCharge ?? charges[charges.length - 1];
  }

  private mapPagBankStatus(rawStatus: string): PaymentStatus {
    switch (rawStatus) {
      case 'PAID':
      case 'AUTHORIZED':
        return PaymentStatus.PAID;
      case 'DECLINED':
      case 'CANCELED':
      case 'EXPIRED':
        return PaymentStatus.FAILED;
      case 'REFUNDED':
        return PaymentStatus.REFUNDED;
      default:
        return PaymentStatus.PENDING;
    }
  }
}