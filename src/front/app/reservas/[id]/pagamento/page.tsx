"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  Clock,
  ExternalLink,
  Lock,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { formatarDataCurta } from "@/lib/experiencias";
import {
  ReservaAcessoNegadoError,
  obterReserva,
  processarPagamento,
  type Reserva,
} from "@/lib/reservas";
import {
  estaReservaExpirada,
  obterAcaoPagamentoPendente,
} from "@/lib/reservas-helpers";
import { ReservaTimer } from "@/components/reserva-timer";

function PagamentoContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [reserva, setReserva] = useState<Reserva | null>(null);
  const [loading, setLoading] = useState(true);
  const [acessoNegado, setAcessoNegado] = useState(false);

  const [processandoGateway, setProcessandoGateway] = useState(false);
  const [erroPagamento, setErroPagamento] = useState("");

  useEffect(() => {
    if (!params?.id || !user) return;
    let ativo = true;

    obterReserva(params.id, user.id)
      .then((dados) => {
        if (!ativo) return;
        if (!dados) {
          setAcessoNegado(true);
        } else {
          setReserva(dados);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!ativo) return;
        if (err instanceof ReservaAcessoNegadoError) {
          setAcessoNegado(true);
        } else {
          setErroPagamento(
            err instanceof Error ? err.message : "Não foi possível carregar o pagamento.",
          );
        }
        setLoading(false);
      });

    return () => {
      ativo = false;
    };
  }, [params?.id, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-muted-foreground">
        Carregando ambiente de pagamento...
      </div>
    );
  }

  if (acessoNegado || !reserva) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-foreground">
          Reserva não encontrada ou sem permissão de acesso
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Somente o titular autenticado pode realizar o pagamento desta reserva.
        </p>
        <Link
          href="/minha-conta#minhas-reservas"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Ir para Minhas Reservas
        </Link>
      </div>
    );
  }

  if (reserva.status === "CONFIRMED") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-foreground">
          Esta reserva já está confirmada
        </h2>
        <p className="text-sm text-muted-foreground">
          O pagamento para #{reserva.id} já foi aprovado.
        </p>
        <Link
          href={`/reservas/${encodeURIComponent(reserva.id)}/comprovante`}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
        >
          Ver Comprovante
        </Link>
      </div>
    );
  }

  if (reserva.status === "CANCELED") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-foreground">
          Esta reserva não pode mais ser paga
        </h2>
        <p className="text-sm text-muted-foreground">
          A reserva foi cancelada ou expirou. Consulte a disponibilidade antes de iniciar uma nova.
        </p>
        <Link
          href={
            reserva.experienceSlug
              ? `/ecoturismo/${encodeURIComponent(reserva.experienceSlug)}/reserva`
              : "/ecoturismo"
          }
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
        >
          Iniciar nova reserva
        </Link>
      </div>
    );
  }

  const reservaExpirada =
    reserva.isExpired ||
    estaReservaExpirada(reserva.status, reserva.expiresAt);
  const acaoPagamento = obterAcaoPagamentoPendente(reserva);

  const handlePagar = async () => {
    if (!user) return;
    setProcessandoGateway(true);
    setErroPagamento("");

    try {
      const resultado = await processarPagamento(reserva.id, user.id);
      setReserva(resultado.reserva);

      if (resultado.reserva.status === "CONFIRMED") {
        router.push(`/reservas/${encodeURIComponent(reserva.id)}/comprovante`);
      } else if (resultado.status === "FAILED") {
        router.push(`/reservas/${encodeURIComponent(reserva.id)}/erro`);
      }
    } catch (err) {
      setErroPagamento(
        err instanceof Error ? err.message : "Falha ao iniciar o pagamento.",
      );
    } finally {
      setProcessandoGateway(false);
    }
  };

  const handleAtualizarStatus = async () => {
    if (!user) return;
    setProcessandoGateway(true);
    setErroPagamento("");

    try {
      const atualizada = await obterReserva(reserva.id, user.id);
      if (!atualizada) {
        throw new Error("A reserva não foi encontrada no servidor.");
      }
      setReserva(atualizada);
      if (atualizada.status === "CONFIRMED") {
        router.push(`/reservas/${encodeURIComponent(reserva.id)}/comprovante`);
      } else if (atualizada.paymentStatus === "FAILED") {
        router.push(`/reservas/${encodeURIComponent(reserva.id)}/erro`);
      }
    } catch (err) {
      setErroPagamento(
        err instanceof Error ? err.message : "Não foi possível consultar o pagamento.",
      );
    } finally {
      setProcessandoGateway(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex items-center justify-between border-b pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Passo 3 de 3
          </span>
          <h1 className="text-2xl font-bold font-serif text-foreground sm:text-3xl">
            Pagamento da Reserva
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <span>1. Dados</span>
          <span>→</span>
          <span>2. Revisão</span>
          <span>→</span>
          <span className="font-semibold text-primary">3. Pagamento</span>
        </div>
      </div>

      <div className="mb-6">
        <ReservaTimer reserva={reserva} />
      </div>

      <div className="mb-8 rounded-2xl border bg-secondary/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold block">
            Reserva #{reserva.id}
          </span>
          <h2 className="text-lg font-bold text-foreground mt-0.5">
            {reserva.experienceTitle}
          </h2>
          <div className="mt-1 flex items-center gap-4 text-xs text-muted-foreground">
            <span>
              {formatarDataCurta(reserva.experienceStartsAt)}
            </span>
            <span>·</span>
            <span>
              {reserva.seats} {reserva.seats === 1 ? "vaga" : "vagas"}
            </span>
          </div>
        </div>

        <div className="sm:text-right">
          <span className="text-xs text-muted-foreground block">Total a pagar:</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-primary font-serif">
            {reserva.totalAmountFormatted}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-6 shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-bold text-foreground">Pagamento pelo provedor</h3>
          <p className="text-sm text-muted-foreground">
            A cobrança e a confirmação são processadas pelo back-end. Não informe dados bancários
            nesta página; o status exibido vem do provedor de pagamento.
          </p>
        </div>

        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          {reserva.paymentStatus === "FAILED" ? (
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-700" />
          ) : (
            <Clock className="mt-0.5 size-5 shrink-0 text-amber-700" />
          )}
          <div>
            <p className="font-semibold">
              {reserva.paymentStatus === "FAILED"
                ? "O provedor recusou a tentativa de pagamento."
                : reserva.paymentId
                  ? "Aguardando a confirmação do provedor."
                  : "Nenhuma cobrança foi iniciada para esta reserva."}
            </p>
            <p className="mt-1 text-xs">
              A reserva só será considerada paga quando o back-end receber e validar a notificação
              do provedor.
            </p>
            {reserva.paymentStatus === "PENDING" && reserva.checkoutUrl && (
              <a
                href={reserva.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-primary underline"
              >
                <ExternalLink className="size-4" />
                Abrir página de pagamento
              </a>
            )}
          </div>
        </div>

        {erroPagamento && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200 flex items-center gap-2"
          >
            <AlertCircle className="size-4 text-red-600 shrink-0" />
            <span>{erroPagamento}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          {acaoPagamento && (
            <button
              type="button"
              disabled={
                processandoGateway ||
                reserva.status !== "PENDING" ||
                reservaExpirada
              }
              onClick={handlePagar}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-4 px-6 text-base font-bold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {processandoGateway ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Lock className="size-4" />
              )}
              <span>
                {acaoPagamento === "tentar-novamente"
                  ? "Tentar pagamento novamente"
                  : acaoPagamento === "recuperar-link"
                    ? "Recuperar página de pagamento"
                    : `Iniciar cobrança (${reserva.totalAmountFormatted})`}
              </span>
            </button>
          )}
          {reserva.paymentId && (
            <button
              type="button"
              disabled={processandoGateway}
              onClick={handleAtualizarStatus}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-primary px-6 py-4 text-base font-bold text-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {processandoGateway ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <RefreshCw className="size-4" />
              )}
              <span>Atualizar status</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-emerald-700" />
          <span>O comprovante só será liberado após a confirmação no servidor.</span>
        </div>
      </div>

      {processandoGateway && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-card p-8 shadow-2xl border text-center">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Loader2 className="size-9 animate-spin" />
            </div>

            <h3 className="text-xl font-bold font-serif text-foreground">
              Comunicando com o provedor
            </h3>

            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Aguarde enquanto o back-end registra a cobrança e consulta o status atual.
            </p>

            <div className="mt-6 w-full bg-secondary rounded-full h-2 overflow-hidden">
              <div className="bg-primary h-2 rounded-full animate-pulse w-3/4"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TelaPagamento() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Carregando pagamento...</div>}>
      <PagamentoContent />
    </Suspense>
  );
}
