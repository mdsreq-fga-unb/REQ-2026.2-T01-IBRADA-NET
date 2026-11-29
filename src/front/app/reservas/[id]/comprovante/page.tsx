"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Printer,
  Calendar,
  Users,
  Clock,
  ShieldCheck,
  QrCode,
  FileCheck,
  AlertCircle,
} from "lucide-react";
import { getMe, type UserProfile } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { formatarDataCurta, formatarPrecoExperiencia } from "@/lib/experiencias";
import {
  ReservaAcessoNegadoError,
  obterComprovanteReserva,
  obterReserva,
  type Reserva,
} from "@/lib/reservas";

function ComprovanteContent() {
  const params = useParams<{ id: string }>();
  const { user } = useAuth();

  const [reserva, setReserva] = useState<Reserva | null>(null);
  const [perfil, setPerfil] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [acessoNegado, setAcessoNegado] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState("");

  useEffect(() => {
    if (!params?.id || !user) return;
    let ativo = true;
    const currentUserId = user.id;

    async function carregarComprovante() {
      try {
        const [dados, me] = await Promise.all([
          obterReserva(params.id, currentUserId),
          getMe().catch(() => null),
        ]);
        if (!ativo) return;
        if (!dados) {
          setAcessoNegado(true);
          return;
        }

        setPerfil(me);
        if (dados.status !== "CONFIRMED") {
          setReserva(dados);
          return;
        }

        const comprovante = await obterComprovanteReserva(params.id);
        if (!ativo) return;
        setReserva({
          ...dados,
          id: comprovante.bookingId,
          experienceId: comprovante.experience.id,
          experienceTitle: comprovante.experience.title,
          experienceStartsAt: comprovante.experience.startsAt,
          seats: comprovante.seats,
          unitPrice: Number(comprovante.unitAmount),
          totalAmount: Number(comprovante.totalAmount),
          totalAmountFormatted: formatarPrecoExperiencia(comprovante.totalAmount),
          status: comprovante.bookingStatus,
          paymentMethod: comprovante.payment.method,
          paymentStatus: comprovante.payment.status,
          transactionId: comprovante.payment.externalId ?? undefined,
          paidAt: comprovante.payment.paidAt ?? undefined,
        });
      } catch (err) {
        if (!ativo) return;
        if (err instanceof ReservaAcessoNegadoError) {
          setAcessoNegado(true);
        } else {
          setErroCarregamento(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar o comprovante.",
          );
        }
      } finally {
        if (ativo) setLoading(false);
      }
    }

    void carregarComprovante();

    return () => {
      ativo = false;
    };
  }, [params?.id, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted-foreground">
        Carregando comprovante...
      </div>
    );
  }

  if (acessoNegado || !reserva) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-foreground">
          {erroCarregamento
            ? "Não foi possível carregar o comprovante"
            : "Comprovante não encontrado ou sem permissão de acesso"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {erroCarregamento ||
            "Somente o titular autenticado pode visualizar o comprovante desta reserva."}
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

  if (reserva.status !== "CONFIRMED") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <AlertCircle className="mx-auto size-10 text-amber-600" />
        <h2 className="text-xl font-bold text-foreground">
          Comprovante disponível apenas após aprovação do pagamento
        </h2>
        <p className="text-sm text-muted-foreground">
          Status atual da reserva #{reserva.id}: <strong>{reserva.status}</strong>.
        </p>
        {reserva.status === "PENDING" ? (
          <Link
            href={`/reservas/${encodeURIComponent(reserva.id)}/pagamento`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            Ir para Pagamento
          </Link>
        ) : (
          <Link
            href="/ecoturismo"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            Voltar ao Catálogo
          </Link>
        )}
      </div>
    );
  }

  const formatarDataHora = (iso?: string) => {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="size-10" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Pagamento Aprovado
        </span>
        <h1 className="text-3xl font-bold font-serif text-foreground sm:text-4xl mt-1">
          Reserva Confirmada!
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sua participação está registrada. Guarde este comprovante da transação.
        </p>
      </div>

      <div className="rounded-2xl border bg-card p-6 sm:p-8 shadow-md print:border-none print:shadow-none space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-6 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Instituto Brasileiro de Direito Ambiental — IBRADA
            </span>
            <h2 className="text-xl font-bold text-foreground mt-0.5">
              Comprovante de Reserva
            </h2>
            <span className="text-xs text-muted-foreground block">
              CNPJ: 06.984.927/0001-90 · Brasília/DF
            </span>
          </div>

          <div className="sm:text-right">
            <span className="text-xs text-muted-foreground block">Código da Reserva:</span>
            <span className="font-mono text-base font-extrabold text-foreground">
              {reserva.id}
            </span>
            <span className="text-xs text-muted-foreground block mt-1">
              Transação: {reserva.transactionId ?? "SIMULADA"}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-secondary/30 p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-earth">
            Experiência de Ecoturismo
          </span>
          <h3 className="text-xl font-bold text-foreground mt-1">
            {reserva.experienceTitle}
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="size-4 text-primary shrink-0" />
              <span>
                Data:{" "}
                {formatarDataCurta(reserva.experienceStartsAt)}
              </span>
            </div>
            {reserva.experienceEndsAt && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-4 text-primary shrink-0" />
                <span>Término: {formatarDataCurta(reserva.experienceEndsAt)}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="size-4 text-primary shrink-0" />
              <span>{reserva.seats} vaga(s) confirmada(s)</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <ShieldCheck className="size-4 text-emerald-700 shrink-0" />
              <span>Status: Confirmada</span>
            </div>
          </div>
        </div>

        <div className="text-sm space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-foreground block">
            Titular da Reserva
          </span>
          <p className="font-medium text-foreground">
            {perfil?.name ?? user?.name}
            {perfil?.email ? ` · ${perfil.email}` : ""}
          </p>
        </div>

        <div className="border-t pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Método de Pagamento:</span>
            <span className="font-semibold text-foreground">
              {reserva.paymentMethod === "PIX"
                ? "PIX"
                : reserva.paymentMethod === "CREDIT_CARD"
                  ? "Cartão de Crédito"
                  : "Provedor simulado"}
            </span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Data e Hora do Registro:</span>
            <span className="text-foreground">{formatarDataHora(reserva.paidAt)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Valor Unitário por Vaga:</span>
            <span className="text-foreground">
              {formatarPrecoExperiencia(reserva.unitPrice)}
            </span>
          </div>
          <div className="flex justify-between items-baseline pt-2 border-t">
            <span className="text-base font-bold text-foreground">Valor Total:</span>
            <span className="text-2xl font-extrabold text-primary font-serif">
              {reserva.totalAmountFormatted}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-dashed p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground block mb-1">Orientações gerais:</strong>
            Apresente este comprovante (impresso ou digital) no dia da experiência e siga as
            regras de conservação informadas no resumo do pacote.
          </div>
          <div className="size-20 bg-gray-100 flex items-center justify-center rounded-lg border shrink-0">
            <QrCode className="size-16 text-gray-800" />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
        >
          <Printer className="size-4" />
          Imprimir Comprovante
        </button>

        <Link
          href="/minha-conta#minhas-reservas"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
        >
          <FileCheck className="size-4" />
          Ver em Minhas Reservas
        </Link>

        <Link
          href="/ecoturismo"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          Voltar ao Catálogo
        </Link>
      </div>
    </div>
  );
}

export default function ComprovanteReserva() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Carregando comprovante...</div>}>
      <ComprovanteContent />
    </Suspense>
  );
}
