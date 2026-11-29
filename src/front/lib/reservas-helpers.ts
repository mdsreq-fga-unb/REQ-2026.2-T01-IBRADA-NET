export type StatusReserva = "PENDING" | "CONFIRMED" | "CANCELED";
export type StatusPagamento = "PENDING" | "PAID" | "FAILED";

export const RESERVA_EXPIRACAO_MINUTOS = 30;
export const RESERVA_EXPIRACAO_MS = RESERVA_EXPIRACAO_MINUTOS * 60 * 1000;
export const AVISO_RETENCAO_VAGA =
  "Suas vagas estão reservadas temporariamente por 30 minutos. A vaga só será garantida após a confirmação do pagamento dentro do prazo limite.";

/**
 * Valida o destino pós-login para evitar redirecionamento aberto (open redirect).
 * Aceita apenas caminhos internos iniciados com "/" (excluindo "//" e barras invertidas).
 */
export function resolverDestinoPosLogin(rawNext: string | null | undefined): string {
  if (!rawNext || typeof rawNext !== "string") return "/";
  if (rawNext !== rawNext.trim() || /[\r\n\t\0]/.test(rawNext)) return "/";
  if (rawNext.startsWith("/") && !rawNext.startsWith("//") && !rawNext.includes("\\")) {
    return rawNext;
  }
  return "/";
}

/**
 * Exibe aviso contextual de reserva na tela de login apenas quando explícito via
 * `?motivo=reserva` e acompanhado de destino interno válido.
 */
export function deveExibirAvisoReserva(
  motivo: string | null | undefined,
  rawNext: string | null | undefined,
): boolean {
  return motivo === "reserva" && resolverDestinoPosLogin(rawNext) !== "/";
}

export function estaReservaExpirada(
  status: StatusReserva,
  expiresAtIso: string,
  nowMs = Date.now(),
): boolean {
  if (status !== "PENDING") return false;
  const limit = Date.parse(expiresAtIso);
  if (Number.isNaN(limit)) return false;
  return nowMs >= limit;
}

export function calcularSegundosRestantesReserva(
  status: StatusReserva,
  expiresAtIso: string,
  nowMs = Date.now(),
): number {
  if (status !== "PENDING") return 0;
  const limit = Date.parse(expiresAtIso);
  if (Number.isNaN(limit)) return 0;
  return Math.max(0, Math.floor((limit - nowMs) / 1000));
}

export function formatarContagemRegressiva(segundos: number): string {
  const safe = Math.max(0, Math.floor(segundos));
  const min = Math.floor(safe / 60);
  const sec = safe % 60;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function validarQuantidadeVagas(
  vagas: number,
  availableSeats: number,
  maxPorReserva = 6,
): { ok: true } | { ok: false; message: string } {
  if (availableSeats <= 0) {
    return {
      ok: false,
      message: "Não há vagas disponíveis para esta experiência.",
    };
  }
  if (!Number.isInteger(vagas) || vagas < 1) {
    return {
      ok: false,
      message: "A quantidade mínima para reserva é de 1 vaga.",
    };
  }
  if (vagas > availableSeats) {
    return {
      ok: false,
      message: `Vagas insuficientes! Restam apenas ${availableSeats} ${
        availableSeats === 1 ? "vaga disponível" : "vagas disponíveis"
      } para este pacote.`,
    };
  }
  if (vagas > maxPorReserva) {
    return {
      ok: false,
      message: `O limite máximo por reserva é de ${maxPorReserva} participantes.`,
    };
  }
  return { ok: true };
}

export interface CondicoesReservaDoc {
  retencao: string;
  conservacao: string[];
  pagamento: string;
  cancelamento: string;
}

/**
 * Monta as condições exibidas na revisão (US09) estritamente com base
 * na documentação existente do projeto (sem regras inventadas).
 */
export function construirCondicoesReserva(
  regrasConservacao: readonly string[],
): CondicoesReservaDoc {
  return {
    retencao: AVISO_RETENCAO_VAGA,
    conservacao: [...regrasConservacao],
    pagamento:
      "O pagamento é processado por um provedor. A reserva é confirmada após a aprovação da cobrança.",
    cancelamento:
      "O uso da plataforma e o tratamento de dados seguem os Termos de Uso e Política de Privacidade (LGPD). Regras específicas de cancelamento e reembolso seguem a definição do atendimento oficial do IBRADA.",
  };
}

/**
 * Monta exatamente o payload aceito pelo CreateReservaDto do back-end (PR #95),
 * evitando propriedades extras rejeitadas por forbidNonWhitelisted: true.
 */
export function construirPayloadCriacaoReserva(
  experienceId: string,
  seats: number,
): { experienceId: string; seats: number } {
  return {
    experienceId,
    seats: Math.floor(seats),
  };
}

export interface CriarReservaApiData {
  id: string;
  userId: string;
  experienceId: string;
  seats: number;
  totalAmount: number;
  totalAmountFormatted?: string;
  status: StatusReserva;
  expiresAt: string;
  createdAt: string;
  experience: {
    id: string;
    slug: string;
    title: string;
    startsAt: string;
    endsAt: string;
    price: number;
  };
}

export interface ReservaResumoApiData {
  id: string;
  experience: {
    id: string;
    title: string;
    startsAt: string;
  };
  seats: number;
  unitAmount: string;
  totalAmount: string;
  status: StatusReserva;
  expiresAt: string;
  isExpired: boolean;
  canEdit: boolean;
  conditions: string[];
  revision: number;
  checkoutConfirmedAt: string | null;
  payment: {
    id: string;
    status: StatusPagamento;
    method: string;
    externalId: string | null;
    paidAt: string | null;
  } | null;
}

export interface PagamentoReservaApiResponse {
  paymentId: string;
  status: StatusPagamento;
  checkoutUrl?: string;
}

export interface ComprovanteReservaApiResponse {
  bookingId: string;
  bookingStatus: StatusReserva;
  experience: {
    id: string;
    title: string;
    startsAt: string;
  };
  seats: number;
  unitAmount: string;
  totalAmount: string;
  currency: "BRL";
  payment: {
    id: string;
    status: StatusPagamento;
    method: string;
    externalId: string | null;
    paidAt: string | null;
  };
}

export interface ReservaResumoNormalizado {
  id: string;
  userId: string;
  experienceId: string;
  experienceSlug: string;
  experienceTitle: string;
  experienceStartsAt: string;
  experienceEndsAt?: string;
  seats: number;
  unitPrice: number;
  totalAmount: number;
  totalAmountFormatted: string;
  status: StatusReserva;
  createdAt: string;
  expiresAt: string;
  isExpired: boolean;
  canEdit: boolean;
  conditions: string[];
  isConfirmedByCustomer: boolean;
  aviso?: string;
  paymentMethod?: string;
  paymentStatus?: StatusPagamento;
  transactionId?: string;
  paidAt?: string;
  paymentId?: string;
  checkoutUrl?: string;
  paymentError?: string;
  revision: number;
}

export type AcaoPagamentoPendente =
  | "iniciar"
  | "tentar-novamente"
  | "recuperar-link";

export function obterAcaoPagamentoPendente(
  reserva: Pick<
    ReservaResumoNormalizado,
    "status" | "paymentId" | "paymentStatus" | "checkoutUrl"
  >,
): AcaoPagamentoPendente | null {
  if (reserva.status !== "PENDING") return null;
  if (reserva.paymentStatus === "FAILED") return "tentar-novamente";
  if (!reserva.paymentId) return "iniciar";
  if (reserva.paymentStatus === "PENDING" && !reserva.checkoutUrl) {
    return "recuperar-link";
  }
  return null;
}

export function obterEtapaReservaPendente(
  reserva: Pick<ReservaResumoNormalizado, "isConfirmedByCustomer">,
): "confirmacao" | "pagamento" {
  return reserva.isConfirmedByCustomer ? "pagamento" : "confirmacao";
}

export function podeEditarReservaNaExperiencia(
  reserva: Pick<ReservaResumoNormalizado, "experienceId" | "canEdit">,
  experienceId: string,
): boolean {
  return reserva.experienceId === experienceId && reserva.canEdit;
}

function toIsoString(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error("A API retornou uma data inválida para a reserva.");
  }
  return date.toISOString();
}

export function normalizarReservaResumoApi(
  data: ReservaResumoApiData,
  userId: string,
  formatarPreco: (price: string | number) => string,
  cached?: Partial<ReservaResumoNormalizado>,
): ReservaResumoNormalizado {
  if (!Number.isInteger(data.revision) || data.revision < 1) {
    throw new Error("A API não retornou uma revisão válida da reserva.");
  }

  const expiresAt = toIsoString(data.expiresAt);
  const totalAmount = Number(data.totalAmount);
  const unitPrice = Number(data.unitAmount);
  if (!Number.isFinite(totalAmount) || !Number.isFinite(unitPrice)) {
    throw new Error("A API retornou valores inválidos para a reserva.");
  }

  const payment = data.payment;
  return {
    id: data.id,
    userId,
    experienceId: data.experience.id,
    experienceSlug: cached?.experienceSlug ?? "",
    experienceTitle: data.experience.title,
    experienceStartsAt: toIsoString(data.experience.startsAt),
    experienceEndsAt: cached?.experienceEndsAt,
    seats: data.seats,
    unitPrice,
    totalAmount,
    totalAmountFormatted: formatarPreco(totalAmount),
    status: data.status,
    createdAt:
      cached?.createdAt ??
      new Date(Date.parse(expiresAt) - RESERVA_EXPIRACAO_MS).toISOString(),
    expiresAt,
    isExpired: data.isExpired,
    canEdit: data.canEdit,
    conditions: data.conditions,
    isConfirmedByCustomer: data.checkoutConfirmedAt !== null,
    aviso: cached?.aviso ?? AVISO_RETENCAO_VAGA,
    paymentMethod: payment?.method,
    paymentStatus: payment?.status,
    transactionId: payment?.externalId ?? undefined,
    paidAt: payment?.paidAt ?? undefined,
    paymentId: payment?.id,
    checkoutUrl: cached?.checkoutUrl,
    paymentError:
      payment?.status === "FAILED"
        ? cached?.paymentError ?? "O gateway recusou o pagamento."
        : undefined,
    revision: data.revision,
  };
}

export function normalizarReservaCriadaApi(
  resposta: { aviso?: string; data: CriarReservaApiData },
  formatarPreco: (price: string | number) => string,
): ReservaResumoNormalizado {
  const d = resposta.data;
  return {
    id: d.id,
    userId: d.userId,
    experienceId: d.experienceId,
    experienceSlug: d.experience.slug,
    experienceTitle: d.experience.title,
    experienceStartsAt: d.experience.startsAt,
    experienceEndsAt: d.experience.endsAt,
    seats: d.seats,
    unitPrice: d.experience.price,
    totalAmount: d.totalAmount,
    totalAmountFormatted: d.totalAmountFormatted ?? formatarPreco(d.totalAmount),
    status: d.status,
    createdAt: d.createdAt,
    expiresAt: d.expiresAt,
    isExpired: false,
    canEdit: d.status === "PENDING",
    conditions: [],
    isConfirmedByCustomer: false,
    aviso: resposta.aviso ?? AVISO_RETENCAO_VAGA,
    paymentStatus: "PENDING" as StatusPagamento,
    revision: 1,
  };
}
