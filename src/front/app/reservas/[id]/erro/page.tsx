"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { XCircle, RefreshCw, ArrowLeft, ShieldAlert } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import {
  ReservaAcessoNegadoError,
  obterReserva,
  type Reserva,
} from "@/lib/reservas";
import { estaReservaExpirada } from "@/lib/reservas-helpers";
import { ReservaTimer } from "@/components/reserva-timer";

function ErroPagamentoContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [reserva, setReserva] = useState<Reserva | null>(null);
  const [loading, setLoading] = useState(true);
  const [acessoNegado, setAcessoNegado] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState("");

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
          setErroCarregamento(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar o status da reserva.",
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
      <div className="mx-auto max-w-2xl px-4 py-20 text-center text-muted-foreground">
        Carregando informações do pagamento...
      </div>
    );
  }

  if (acessoNegado || !reserva) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-foreground">
          {erroCarregamento
            ? "Não foi possível carregar a reserva"
            : "Reserva não encontrada ou sem permissão de acesso"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {erroCarregamento ||
            "Somente o titular autenticado pode consultar o status desta reserva."}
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

  const reservaExpirada =
    reserva.isExpired ||
    estaReservaExpirada(reserva.status, reserva.expiresAt);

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
            {reserva.paymentError ??
              (reserva.status === "PENDING"
                ? "A transação foi recusada pelo provedor de pagamento. Uma nova tentativa pode ser iniciada dentro do prazo da reserva."
                : "A transação não foi concluída. Consulte a disponibilidade antes de iniciar uma nova reserva.")}
          </p>
        </div>

        <div className="rounded-xl bg-secondary/30 p-4 text-left text-xs text-muted-foreground space-y-1.5 border">
          <div className="flex justify-between">
            <span>Pacote:</span>
            <strong className="text-foreground">{reserva.experienceTitle}</strong>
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
              onClick={() => router.push(`/reservas/${encodeURIComponent(reserva.id)}/pagamento`)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
            >
              <RefreshCw className="size-4" />
              Tentar Pagamento Novamente
            </button>
          ) : (
            <Link
              href={
                reserva.experienceSlug
                  ? `/ecoturismo/${encodeURIComponent(reserva.experienceSlug)}/reserva`
                  : "/ecoturismo"
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
            >
              <RefreshCw className="size-4" />
              Iniciar nova reserva
            </Link>
          )}

          <Link
            href={
              reserva.experienceSlug
                ? `/ecoturismo/${encodeURIComponent(reserva.experienceSlug)}`
                : "/ecoturismo"
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="size-4" />
            {reserva.experienceSlug ? "Ver experiência" : "Voltar ao catálogo"}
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
