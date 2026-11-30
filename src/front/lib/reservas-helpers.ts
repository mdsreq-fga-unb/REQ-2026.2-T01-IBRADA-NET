export type StatusReserva = "PENDING" | "CONFIRMED" | "CANCELED";

export const RESERVA_EXPIRACAO_MINUTOS = 30;
export const RESERVA_EXPIRACAO_MS = RESERVA_EXPIRACAO_MINUTOS * 60 * 1000;
export const AVISO_RETENCAO_VAGA =
  "Suas vagas estão reservadas temporariamente por 30 minutos. A vaga só será garantida após a confirmação do pagamento dentro do prazo limite.";

export function resolverDestinoPosLogin(rawNext: string | null | undefined): string {
  if (!rawNext || typeof rawNext !== "string") return "/";
  if (rawNext !== rawNext.trim() || /[\r\n\t\0]/.test(rawNext)) return "/";
  if (rawNext.startsWith("/") && !rawNext.startsWith("//") && !rawNext.includes("\\")) {
    return rawNext;
  }
  return "/";
}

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

export function construirCondicoesReserva(
  regrasConservacao: readonly string[],
): CondicoesReservaDoc {
  return {
    retencao: AVISO_RETENCAO_VAGA,
    conservacao: [...regrasConservacao],
    pagamento:
      "O pagamento é processado em valor único via PagBank (PIX, Cartão de Débito ou Crédito em até 3x sem juros). A reserva é confirmada após a aprovação da cobrança.",
    cancelamento:
      "Cancelamentos solicitados em até 7 dias corridos após a aprovação do pagamento possuem estorno integral (100%). Após esse prazo (antes do início do pacote), aplica-se retenção de 10% com estorno de 90%.",
  };
}