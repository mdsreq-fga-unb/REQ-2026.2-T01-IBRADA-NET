import { ApiError, api, type AuthUser } from "@/lib/api";
import { formatarPrecoExperiencia, obterVagasDisponiveis } from "@/lib/experiencias";
import type { ExperienciaResponseDto } from "@/types/experiencia";
import {
  AVISO_RETENCAO_VAGA,
  RESERVA_EXPIRACAO_MS,
  calcularSegundosRestantesReserva,
  construirPayloadCriacaoReserva,
  estaReservaExpirada,
  normalizarReservaCriadaApi,
  normalizarReservaResumoApi,
  validarQuantidadeVagas,
  type ComprovanteReservaApiResponse,
  type CriarReservaApiData,
  type PagamentoReservaApiResponse,
  type ReservaResumoApiData,
  type ReservaResumoNormalizado,
  type StatusPagamento,
  type StatusReserva,
} from "@/lib/reservas-helpers";

export type { StatusPagamento, StatusReserva };
export {
  AVISO_RETENCAO_VAGA,
  RESERVA_EXPIRACAO_MS,
  calcularSegundosRestantesReserva,
  estaReservaExpirada,
};

export class ReservaAcessoNegadoError extends Error {
  constructor(message = "Reserva não encontrada ou sem permissão de acesso.") {
    super(message);
    this.name = "ReservaAcessoNegadoError";
  }
}

export type Reserva = ReservaResumoNormalizado;

export type CriarReservaInput = {
  experience: ExperienciaResponseDto;
  seats: number;
  maxPorReserva?: number;
};

// Contrato retornado por POST /reservas (PR #95 do back-end).
interface CriarReservaApiResponse {
  message: string;
  aviso?: string;
  data: CriarReservaApiData;
}

type ReservaResumoApiResponse = ReservaResumoApiData | { data: ReservaResumoApiData };
type ComprovanteReservaApiEnvelope =
  | ComprovanteReservaApiResponse
  | { data: ComprovanteReservaApiResponse };

const SESSION_KEY_PREFIX = "ibrada:reservas_sessao:";

type ReservaCache = Pick<Reserva, "id"> &
  Partial<Pick<Reserva, "experienceSlug" | "experienceEndsAt">>;

function sessionKeyForUser(userId: string): string {
  return `${SESSION_KEY_PREFIX}${userId}`;
}

function lerMetadadosCache(value: unknown): ReservaCache | null {
  if (
    typeof value !== "object" ||
    value === null ||
    !("id" in value) ||
    typeof value.id !== "string"
  ) {
    return null;
  }

  const cache: ReservaCache = { id: value.id };
  if ("experienceSlug" in value && typeof value.experienceSlug === "string") {
    cache.experienceSlug = value.experienceSlug;
  }
  if ("experienceEndsAt" in value && typeof value.experienceEndsAt === "string") {
    cache.experienceEndsAt = value.experienceEndsAt;
  }
  return cache;
}

/**
 * Guarda somente metadados de apresentação; dados da reserva vêm sempre da API.
 * A API autenticada continua sendo a fonte de verdade da reserva.
 */
function lerReservasSessao(userId: string): ReservaCache[] {
  if (typeof window === "undefined" || !userId) return [];
  try {
    const raw = sessionStorage.getItem(sessionKeyForUser(userId));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed
          .map(lerMetadadosCache)
          .filter((reserva): reserva is ReservaCache => reserva !== null)
      : [];
  } catch {
    return [];
  }
}

function salvarReservasSessao(userId: string, reservas: Reserva[]): void {
  if (typeof window === "undefined" || !userId) return;
  try {
    const somenteMetadados = reservas.map(({ id, experienceSlug, experienceEndsAt }) => ({
      id,
      experienceSlug,
      experienceEndsAt,
    }));
    sessionStorage.setItem(
      sessionKeyForUser(userId),
      JSON.stringify(somenteMetadados),
    );
  } catch {
    // Ignorado quando storage está indisponível
  }
}

function salvarReservaSessao(userId: string, reserva: Reserva): void {
  if (!userId) return;
  const atuais = lerReservasSessao(userId);
  const idx = atuais.findIndex((r) => r.id === reserva.id);
  const metadados: ReservaCache = {
    id: reserva.id,
    experienceSlug: reserva.experienceSlug,
    experienceEndsAt: reserva.experienceEndsAt,
  };
  if (idx >= 0) {
    atuais[idx] = metadados;
  } else {
    atuais.unshift(metadados);
  }
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(sessionKeyForUser(userId), JSON.stringify(atuais));
  } catch {
    // Ignorado quando storage está indisponível
  }
}

function reservaExpirada(reserva: Reserva): boolean {
  return (
    reserva.isExpired ||
    estaReservaExpirada(reserva.status, reserva.expiresAt)
  );
}

function obterReservaEmSessao(userId: string, id: string): ReservaCache | undefined {
  return lerReservasSessao(userId).find((reserva) => reserva.id === id);
}

/**
 * US08: Cria reserva no endpoint POST /reservas com o contrato exato do back-end
 * ({ experienceId, seats }). Erros de regra de negócio (400/401/404/409) são
 * sempre propagados ao usuário sem fallback silencioso.
 */
export async function criarReserva(
  input: CriarReservaInput,
  currentUser: AuthUser,
): Promise<Reserva> {
  if (!currentUser?.id) {
    throw new ReservaAcessoNegadoError("É necessário estar autenticado para reservar.");
  }

  const availableSeats = obterVagasDisponiveis(input.experience);
  const validacao = validarQuantidadeVagas(
    input.seats,
    availableSeats,
    input.maxPorReserva ?? 6,
  );
  if (!validacao.ok) {
    throw new Error(validacao.message);
  }

  const resposta = await api<CriarReservaApiResponse>("/reservas", {
    method: "POST",
    body: construirPayloadCriacaoReserva(input.experience.id, input.seats),
  });

  const reservaReal: Reserva = normalizarReservaCriadaApi(
    resposta,
    formatarPrecoExperiencia,
  );
  reservaReal.experienceSlug = input.experience.slug;
  reservaReal.experienceEndsAt = input.experience.endsAt;

  salvarReservaSessao(currentUser.id, reservaReal);
  return reservaReal;
}

/**
 * Obtém a reserva pela API autenticada. O servidor autoriza o acesso e o cache
 * local só complementa metadados de apresentação que não existem no resumo.
 */
export async function obterReserva(
  id: string,
  currentUserId: string,
): Promise<Reserva | null> {
  if (!currentUserId) {
    throw new ReservaAcessoNegadoError();
  }

  const emSessao = obterReservaEmSessao(currentUserId, id);
  try {
    const resposta = await api<ReservaResumoApiResponse>(
      `/reservas/${encodeURIComponent(id)}`,
    );
    const bruto = "data" in resposta ? resposta.data : resposta;
    if (!bruto?.id) {
      throw new Error("A API retornou um resumo de reserva inválido.");
    }

    const normalizada = normalizarReservaResumoApi(
      bruto,
      currentUserId,
      formatarPrecoExperiencia,
      emSessao,
    );
    salvarReservaSessao(currentUserId, normalizada);
    return normalizada;
  } catch (err) {
    if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
      throw new ReservaAcessoNegadoError();
    }
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    throw err;
  }
}

/**
 * Atualiza dados antes da confirmação (US09 "Voltar e editar").
 */
export async function atualizarDadosReserva(
  id: string,
  currentUserId: string,
  novoSeats: number,
  availableSeats: number,
  maxPorReserva = 6,
): Promise<Reserva> {
  const reserva = await obterReserva(id, currentUserId);
  if (!reserva) {
    throw new ReservaAcessoNegadoError();
  }

  if (reservaExpirada(reserva) || reserva.status === "CANCELED") {
    throw new Error("Esta reserva expirou ou foi cancelada. Inicie uma nova reserva.");
  }

  const validacao = validarQuantidadeVagas(novoSeats, availableSeats, maxPorReserva);
  if (!validacao.ok) {
    throw new Error(validacao.message);
  }

  const resposta = await api<ReservaResumoApiResponse>(
    `/reservas/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: { seats: novoSeats, revision: reserva.revision },
    },
  );
  const bruto = "data" in resposta ? resposta.data : resposta;
  const normalizada = normalizarReservaResumoApi(
    bruto,
    currentUserId,
    formatarPrecoExperiencia,
    reserva,
  );
  salvarReservaSessao(currentUserId, normalizada);
  return normalizada;
}

export async function confirmarReserva(
  id: string,
  currentUserId: string,
): Promise<Reserva> {
  const reserva = await obterReserva(id, currentUserId);
  if (!reserva) {
    throw new ReservaAcessoNegadoError();
  }

  if (reservaExpirada(reserva) || reserva.status === "CANCELED") {
    throw new Error("Esta reserva expirou após 30 minutos. Por favor, inicie uma nova reserva.");
  }

  const resposta = await api<ReservaResumoApiResponse>(
    `/reservas/${encodeURIComponent(id)}/confirmar`,
    {
      method: "POST",
      body: { revision: reserva.revision },
    },
  );
  const bruto = "data" in resposta ? resposta.data : resposta;
  const confirmada = normalizarReservaResumoApi(
    bruto,
    currentUserId,
    formatarPrecoExperiencia,
    reserva,
  );
  salvarReservaSessao(currentUserId, confirmada);
  return confirmada;
}

export async function processarPagamento(
  id: string,
  currentUserId: string,
): Promise<{
  reserva: Reserva;
  status: StatusPagamento;
  mensagem: string;
  checkoutUrl?: string;
}> {
  const reserva = await obterReserva(id, currentUserId);
  if (!reserva) {
    throw new ReservaAcessoNegadoError();
  }

  if (reservaExpirada(reserva) || reserva.status === "CANCELED") {
    throw new Error("Esta reserva expirou após 30 minutos ou foi cancelada. Inicie uma nova reserva.");
  }

  const pagamento = await api<PagamentoReservaApiResponse>(
    `/reservas/${encodeURIComponent(id)}/pagamentos`,
    { method: "POST" },
  );
  const atualizada = await obterReserva(id, currentUserId);
  if (!atualizada) {
    throw new Error("A reserva não foi encontrada após iniciar o pagamento.");
  }

  const paymentStatus =
    atualizada.paymentStatus === "PAID" || atualizada.paymentStatus === "FAILED"
      ? atualizada.paymentStatus
      : pagamento.status;
  const normalizada: Reserva = {
    ...atualizada,
    paymentId: pagamento.paymentId,
    paymentStatus,
    checkoutUrl: pagamento.checkoutUrl,
  };
  salvarReservaSessao(currentUserId, normalizada);

  return {
    reserva: normalizada,
    status: normalizada.paymentStatus ?? pagamento.status,
    mensagem:
      normalizada.paymentStatus === "PAID"
        ? "O pagamento foi aprovado pelo provedor."
        : normalizada.paymentStatus === "FAILED"
          ? "O provedor recusou o pagamento."
          : "Cobrança iniciada. Aguardando confirmação do provedor.",
    checkoutUrl: pagamento.checkoutUrl,
  };
}

export async function listarMinhasReservas(currentUserId: string): Promise<Reserva[]> {
  if (!currentUserId) {
    throw new ReservaAcessoNegadoError(
      "É necessário estar autenticado para listar suas reservas.",
    );
  }

  const resposta = await api<
    ReservaResumoApiData[] | { data: ReservaResumoApiData[] }
  >("/reservas/minhas");
  const lista = Array.isArray(resposta) ? resposta : resposta.data;
  if (!Array.isArray(lista)) {
    throw new Error("A API retornou uma lista de reservas inválida.");
  }

  const proprias = lista.map((item) =>
    normalizarReservaResumoApi(
      item,
      currentUserId,
      formatarPrecoExperiencia,
      obterReservaEmSessao(currentUserId, item.id),
    ),
  );
  salvarReservasSessao(currentUserId, proprias);
  return proprias.sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

export async function obterComprovanteReserva(
  id: string,
): Promise<ComprovanteReservaApiResponse> {
  const resposta = await api<ComprovanteReservaApiEnvelope>(
    `/reservas/${encodeURIComponent(id)}/comprovante`,
  );
  const comprovante = "data" in resposta ? resposta.data : resposta;
  if (
    comprovante.bookingStatus !== "CONFIRMED" ||
    comprovante.payment.status !== "PAID"
  ) {
    throw new Error("O comprovante só fica disponível após a aprovação do pagamento.");
  }
  return comprovante;
}
