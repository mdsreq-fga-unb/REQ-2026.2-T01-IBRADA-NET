"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { XCircle, RefreshCw, ArrowLeft, ShieldAlert } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import {
  consultarStatusPagamentoReserva,
  obterReservaPorId,
  type ReservaResumo,
} from "@/lib/pagamentos";
import { estaReservaExpirada } from "@/lib/reservas-helpers";
import { ReservaTimer } from "@/components/reserva-timer";
import { mensagemDeErro } from "@/lib/gestor-oportunidades";

function ErroPagamentoContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [reserva, setReserva] = useState<ReservaResumo | null>(null);
  const [motivoRecusa, setMotivoRecusa] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState("");

  useEffect(() => {
    if (!params?.id || !user) return;
    let ativo = true;

    Promise.all([
      obterReservaPorId(params.id),
      consultarStatusPagamentoReserva(params.id).catch(() => null),
    ])
      .then(([dadosReserva, statusPgto]) => {
        if (!ativo) return;
        setReserva(dadosReserva);
        if (statusPgto?.latestPayment?.failureReason) {
          setMotivoRecusa(String(statusPgto.latestPayment.failureReason));
        }
      })
      .catch((err) => {
        if (!ativo) return;
        setErroCarregamento(
          mensagemDeErro(err, "Não foi possível carregar o status da reserva."),
        );
      })
      .finally(() => {
        if (ativo) setLoading(false);
      });

    return () => {
      ativo = false;
    };
  }, [params?.id, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center text-muted-foreground">
        Carregando informações do pagamento...
      </div>
    );
  }

  if (!reserva) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-foreground">
          {erroCarregamento
            ? "Não foi possível carregar a reserva"
            : "Reserva não encontrada"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{erroCarregamento}</p>
        <Link
          href="/minha-conta#minhas-reservas"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Ir para Minhas Reservas
        </Link>
      </div>
    );
  }

  const reservaExpirada = estaReservaExpirada(reserva.status, reserva.expiresAt);
  const slug = reserva.experience?.slug;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6">
        <ReservaTimer reserva={reserva} />
      </div>

      <div className="rounded-2xl border border-red-200 bg-card p-6 sm:p-8 shadow-xs text-center space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-100 text-red-600">
          <XCircle className="size-10" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Retorno do Gateway
          </span>
          <h1 className="text-2xl font-bold font-serif text-foreground sm:text-3xl mt-1">
            Pagamento Não Autorizado
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            O pagamento falhou ou foi recusado pelo gateway.
            <strong className="block text-red-700 mt-1">
              Sua vaga NÃO foi confirmada até o momento.
            </strong>
          </p>
        </div>

        <div className="rounded-xl bg-red-50 p-4 border border-red-100 text-left text-xs sm:text-sm text-red-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-red-800">
            <ShieldAlert className="size-4 shrink-0" />
            <span>Detalhe retornado:</span>
          </div>
          <p className="leading-relaxed">
            {motivoRecusa ??
              (reserva.status === "PENDING"
                ? "A transação foi recusada pelo provedor de pagamento. Uma nova tentativa pode ser iniciada dentro do prazo da reserva."
                : "A transação não foi concluída. Consulte a disponibilidade antes de iniciar uma nova reserva.")}
          </p>
        </div>

        <div className="rounded-xl bg-secondary/30 p-4 text-left text-xs text-muted-foreground space-y-1.5 border">
          <div className="flex justify-between">
            <span>Pacote:</span>
            <strong className="text-foreground">{reserva.experience.title}</strong>
          </div>
          <div className="flex justify-between">
            <span>Vagas:</span>
            <span className="text-foreground">{reserva.seats} vaga(s)</span>
          </div>
          <div className="flex justify-between">
            <span>Valor Total:</span>
            <strong className="text-primary font-semibold">
              {reserva.totalAmountFormatted}
            </strong>
          </div>
          <div className="flex justify-between border-t pt-1.5">
            <span>Status:</span>
            <span className="text-amber-800 font-semibold">
              {reserva.status === "CANCELED"
                ? "Cancelada — faça uma nova reserva"
                : "Pendente — aguardando nova tentativa"}
            </span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          {reserva.status === "PENDING" && !reservaExpirada ? (
            <button
              type="button"
              onClick={() =>
                router.push(`/reservas/${encodeURIComponent(reserva.id)}/pagamento`)
              }
              className="w-full sm:w-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
            >
              <RefreshCw className="size-4" />
              Tentar Pagamento Novamente
            </button>
          ) : (
            <Link
              href={
                slug
                  ? `/ecoturismo/${encodeURIComponent(slug)}/reserva`
                  : "/ecoturismo"
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
            >
              <RefreshCw className="size-4" />
              Iniciar nova reserva
            </Link>
          )}

          <Link
            href={slug ? `/ecoturismo/${encodeURIComponent(slug)}` : "/ecoturismo"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="size-4" />
            {slug ? "Ver experiência" : "Voltar ao catálogo"}
          </Link>
        </div>

        <div className="border-t pt-4">
          <Link
            href="/minha-conta#minhas-reservas"
            className="text-xs text-muted-foreground hover:text-foreground underline"
          >
            Ver minhas reservas
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ErroPagamentoReserva() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Carregando...</div>}>
      <ErroPagamentoContent />
    </Suspense>
  );
}