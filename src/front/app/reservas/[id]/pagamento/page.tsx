"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { ReservaTimer } from "@/components/reserva-timer";
import { Button } from "@/components/ui/button";
import {
  baixarComprovantePdf,
  consultarStatusPagamentoReserva,
  iniciarCheckoutPagBank,
  sincronizarPagamentoReserva,
  type PaymentResumo,
  type ReservaResumo,
} from "@/lib/pagamentos";
import { formatarPeriodoExperiencia } from "@/lib/experiencias";
import { mensagemDeErro } from "@/lib/gestor-oportunidades";

function PagamentoReservaContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingId = params.id;
  const retornoGateway = searchParams.get("retorno") === "gateway";

  const [booking, setBooking] = useState<ReservaResumo | null>(null);
  const [payment, setPayment] = useState<PaymentResumo | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [redirecionando, setRedirecionando] = useState(false);
  const [baixandoPdf, setBaixandoPdf] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(
    async (forcarSincronizacao = false) => {
      setCarregando(true);
      setErro(null);
      try {
        const res = forcarSincronizacao
          ? await sincronizarPagamentoReserva(bookingId)
          : await consultarStatusPagamentoReserva(bookingId);

        if (forcarSincronizacao && res.latestPayment?.status === "FAILED") {
          router.replace(`/reservas/${encodeURIComponent(bookingId)}/erro`);
          return;
        }

        setBooking(res.booking);
        setPayment(res.latestPayment);
      } catch (e) {
        setErro(mensagemDeErro(e, "Não foi possível carregar os dados do pagamento."));
      } finally {
        setCarregando(false);
      }
    },
    [bookingId, router],
  );

  useEffect(() => {
    void carregar(retornoGateway);
  }, [carregar, retornoGateway]);

  const handlePagarPagBank = async () => {
    setRedirecionando(true);
    setErro(null);
    try {
      const res = await iniciarCheckoutPagBank(bookingId);
      window.location.href = res.checkoutUrl;
    } catch (e) {
      setErro(mensagemDeErro(e, "Não foi possível iniciar o pagamento no PagBank."));
      setRedirecionando(false);
    }
  };

  const handleBaixarComprovante = async () => {
    if (!payment || !booking) return;
    setBaixandoPdf(true);
    try {
      await baixarComprovantePdf(payment.id, booking.id);
    } catch (e) {
      setErro(mensagemDeErro(e, "Erro ao baixar o comprovante em PDF."));
    } finally {
      setBaixandoPdf(false);
    }
  };

  const statusPagamento = payment?.status ?? "PENDING";
  const expirada =
    booking?.status === "PENDING" && new Date(booking.expiresAt).getTime() <= Date.now();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/minha-conta#minhas-reservas"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Voltar para Minhas Reservas
        </Link>

        <div className="mb-8 flex items-center justify-between border-b pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Passo 3 de 3
            </span>
            <h1 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Pagamento da Reserva
            </h1>
          </div>
          <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            <span>1. Dados</span>
            <span>→</span>
            <span>2. Revisão</span>
            <span>→</span>
            <span className="font-semibold text-primary">3. Pagamento</span>
          </div>
        </div>

        {carregando ? (
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
            <Loader2 aria-hidden="true" className="size-5 animate-spin text-primary" />
            <span>Consultando status do pagamento no gateway...</span>
          </div>
        ) : erro && !booking ? (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-destructive/40 bg-destructive/10 p-6 text-sm text-destructive"
          >
            {erro}
          </div>
        ) : (
          booking && (
            <div className="space-y-6">
              <ReservaTimer reserva={booking} />

              {/* Banner de Status do Gateway (US10) */}
              {statusPagamento === "PAID" && (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-emerald-700"
                  />
                  <div className="space-y-1">
                    <p className="font-semibold">Status do gateway: Aprovado</p>
                    <p className="text-sm">
                      Sua reserva está confirmada! O comprovante da transação já está disponível em PDF.
                    </p>
                  </div>
                </div>
              )}

              {statusPagamento === "FAILED" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-5 text-destructive"
                >
                  <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-semibold">Status do gateway: Recusado</p>
                    <p className="text-sm">
                      {payment?.failureReason ??
                        "O pagamento foi recusado. Sua vaga ainda não foi confirmada."}
                    </p>
                  </div>
                </div>
              )}

              {statusPagamento === "PENDING" && booking.status === "PENDING" && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
                  <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-700" />
                  <div className="space-y-1">
                    <p className="font-semibold">Status do gateway: Pendente</p>
                    <p className="text-sm">
                      {expirada
                        ? "O prazo de 30 minutos para pagar esta reserva expirou."
                        : "Conclua o pagamento no PagBank dentro de 30 minutos para confirmar sua vaga."}
                    </p>
                  </div>
                </div>
              )}

              {erro && (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
                >
                  {erro}
                </div>
              )}

              {/* Resumo da Reserva */}
              <section className="rounded-2xl border border-border bg-card p-6 shadow-xs">
                <h2 className="font-serif text-xl font-bold text-foreground">
                  {booking.experience.title}
                </h2>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">Código da reserva</dt>
                    <dd className="font-mono font-medium">{booking.id}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Período</dt>
                    <dd className="font-medium">
                      {formatarPeriodoExperiencia(
                        booking.experience.startsAt,
                        booking.experience.endsAt,
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Participantes</dt>
                    <dd className="font-medium">
                      {booking.seats} {booking.seats === 1 ? "vaga" : "vagas"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Valor total (pagamento único)
                    </dt>
                    <dd className="text-lg font-bold text-primary">
                      {booking.totalAmountFormatted}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 rounded-xl bg-secondary/50 p-4 text-xs text-muted-foreground">
                  <p className="flex items-center gap-2 font-medium text-foreground">
                    <CreditCard aria-hidden="true" className="size-4 text-primary" />
                    Formas aceitas no PagBank: PIX, Cartão de Débito e Cartão de Crédito em até 3x sem juros.
                  </p>
                </div>

                {/* Ações */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {(statusPagamento === "PAID" || statusPagamento === "REFUNDED") && payment && (
                    <Button
                      type="button"
                      onClick={() => void handleBaixarComprovante()}
                      disabled={baixandoPdf}
                      className="gap-2"
                    >
                      {baixandoPdf ? (
                        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                      ) : (
                        <Download aria-hidden="true" className="size-4" />
                      )}
                      Baixar comprovante (PDF)
                    </Button>
                  )}

                  {booking.status === "PENDING" && !expirada && statusPagamento !== "PAID" && (
                    <Button
                      type="button"
                      onClick={() => void handlePagarPagBank()}
                      disabled={redirecionando}
                      className="gap-2 bg-destructive text-white hover:bg-destructive/90"
                    >
                      {redirecionando ? (
                        <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                      ) : (
                        <ExternalLink aria-hidden="true" className="size-4" />
                      )}
                      {statusPagamento === "FAILED"
                        ? "Tentar pagar novamente no PagBank"
                        : "Pagar agora no PagBank"}
                    </Button>
                  )}

                  {booking.status === "PENDING" && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => void carregar(true)}
                      className="gap-2"
                    >
                      <RefreshCw aria-hidden="true" className="size-4" />
                      Atualizar status
                    </Button>
                  )}
                </div>
              </section>
            </div>
          )
        )}
    </div>
  );
}

export default function PagamentoReservaPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-muted-foreground">
          Carregando pagamento...
        </div>
      }
    >
      <PagamentoReservaContent />
    </Suspense>
  );
}