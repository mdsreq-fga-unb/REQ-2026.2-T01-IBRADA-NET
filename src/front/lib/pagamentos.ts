import { api, getToken } from "@/lib/api";

export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface PaymentResumo {
  id: string;
  bookingId: string;
  amount: number;
  amountFormatted: string;
  method: string;
  status: PaymentStatus;
  statusLabel: string;
  externalId: string | null;
  checkoutUrl: string | null;
  installments: number;
  refundedAmount: number | null;
  retainedAmount: number | null;
  failureReason: string | null;
  paidAt: string | null;
  refundedAt: string | null;
  createdAt: string;
}

export interface ReservaResumo {
  id: string;
  status: BookingStatus;
  seats: number;
  totalAmount: number;
  totalAmountFormatted: string;
  expiresAt: string;
  createdAt: string;
  revision?: number;
  canEdit?: boolean;
  checkoutConfirmedAt?: string | null;
  experience: {
    id: string;
    slug: string;
    title: string;
    location: string | null;
    startsAt: string;
    endsAt: string;
    meetingPoint?: string | null;
    meetingTime?: string | null;
    capacity?: number;
    availableSeats?: number;
  };
  payments: PaymentResumo[];
}

export async function criarReserva(payload: {
  experienceId: string;
  seats: number;
}): Promise<{ message: string; data: { id: string } }> {
  return api("/reservas", {
    method: "POST",
    body: payload,
  });
}

export async function listarMinhasReservas(): Promise<ReservaResumo[]> {
  return api("/reservas/minhas");
}

export async function obterReservaPorId(bookingId: string): Promise<ReservaResumo> {
  return api(`/reservas/${encodeURIComponent(bookingId)}`);
}

export async function alterarQuantidadeReserva(
  bookingId: string,
  payload: { seats: number; revision: number },
): Promise<ReservaResumo> {
  return api(`/reservas/${encodeURIComponent(bookingId)}`, {
    method: "PATCH",
    body: payload,
  });
}

export async function confirmarReserva(
  bookingId: string,
  payload: { revision: number },
): Promise<ReservaResumo> {
  return api(`/reservas/${encodeURIComponent(bookingId)}/confirmar`, {
    method: "POST",
    body: payload,
  });
}

export async function iniciarCheckoutPagBank(bookingId: string): Promise<{
  message: string;
  checkoutUrl: string;
  payment: PaymentResumo;
}> {
  return api("/pagamentos/checkout", {
    method: "POST",
    body: { bookingId },
  });
}

export async function consultarStatusPagamentoReserva(bookingId: string): Promise<{
  booking: ReservaResumo;
  latestPayment: PaymentResumo | null;
  payments: PaymentResumo[];
}> {
  return api(`/pagamentos/reserva/${encodeURIComponent(bookingId)}`);
}

export async function sincronizarPagamentoReserva(bookingId: string): Promise<{
  booking: ReservaResumo;
  latestPayment: PaymentResumo | null;
  payments: PaymentResumo[];
}> {
  return api(`/pagamentos/reserva/${encodeURIComponent(bookingId)}/sincronizar`, {
    method: "POST",
  });
}

export async function cancelarReserva(bookingId: string, motivo?: string): Promise<{
  message: string;
  refundApplied: boolean;
  refundPercent: number;
  retainedPercent: number;
  refundAmountFormatted: string;
  retainedAmountFormatted: string;
}> {
  return api(`/pagamentos/reserva/${encodeURIComponent(bookingId)}/cancelar`, {
    method: "POST",
    body: { motivo },
  });
}

/**
 * Baixa o arquivo PDF do comprovante diretamente no dispositivo do usuário.
 */
export async function baixarComprovantePdf(paymentId: string, bookingId: string): Promise<void> {
  const baseUrl = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").replace(/\/$/, "");
  const token = getToken();

  const response = await fetch(`${baseUrl}/pagamentos/${encodeURIComponent(paymentId)}/comprovante`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    throw new Error("Não foi possível baixar o comprovante em PDF.");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `comprovante-ibrada-${bookingId}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}