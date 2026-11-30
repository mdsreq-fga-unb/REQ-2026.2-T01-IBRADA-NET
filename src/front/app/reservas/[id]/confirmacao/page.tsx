"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Users,
  FileText,
  AlertCircle,
  CreditCard,
  ShieldAlert,
} from "lucide-react";
import { getMe, type UserProfile } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import {
  buscarExperienciaPorSlug,
  formatarDataCurta,
  formatarPrecoExperiencia,
  resolverMetaVisual,
} from "@/lib/experiencias";
import { confirmarReserva, obterReservaPorId, type ReservaResumo } from "@/lib/pagamentos";
import { construirCondicoesReserva, estaReservaExpirada } from "@/lib/reservas-helpers";
import { ReservaTimer } from "@/components/reserva-timer";
import { mensagemDeErro } from "@/lib/gestor-oportunidades";

function ConfirmacaoContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [reserva, setReserva] = useState<ReservaResumo | null>(null);
  const [perfil, setPerfil] = useState<UserProfile | null>(null);
  const [regrasConservacao, setRegrasConservacao] = useState<readonly string[]>([]);
  const [loading, setLoading] = useState(true);
  const [concordouCondicoes, setConcordouCondicoes] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!params?.id || !user) return;
    let ativo = true;

    async function carregar() {
      try {
        const [dados, me] = await Promise.all([
          obterReservaPorId(params.id),
          getMe().catch(() => null),
        ]);
        if (!ativo) return;

        setConfirmando(false);
        setErro("");
        setConcordouCondicoes(false);
        setReserva(dados);
        setPerfil(me);

        if (dados.experience?.slug) {
          const exp = await buscarExperienciaPorSlug(dados.experience.slug).catch(() => null);
          if (ativo && exp) {
            setRegrasConservacao(resolverMetaVisual(exp).regrasConservacao);
          }
        }
      } catch (err) {
        if (!ativo) return;
        setErro(mensagemDeErro(err, "Erro ao carregar resumo da reserva."));
      } finally {
        if (ativo) setLoading(false);
      }
    }

    void carregar();
    return () => {
      ativo = false;
    };
  }, [params?.id, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-muted-foreground">
        Carregando resumo da reserva...
      </div>
    );
  }

  if (!reserva) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-foreground">Reserva não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">{erro}</p>
        <Link
          href="/minha-conta#minhas-reservas"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Ir para Minhas Reservas
        </Link>
      </div>
    );
  }

  const condicoes = construirCondicoesReserva(regrasConservacao);
  const reservaExpirada = estaReservaExpirada(reserva.status, reserva.expiresAt);
  const valorUnitario = reserva.seats > 0 ? reserva.totalAmount / reserva.seats : reserva.totalAmount;
  const podeEditar =
    reserva.status === "PENDING" &&
    !reservaExpirada &&
    (reserva.canEdit ?? !reserva.checkoutConfirmedAt);
  const editarHref = reserva.experience?.slug
    ? `/ecoturismo/${encodeURIComponent(reserva.experience.slug)}/reserva?reservaId=${encodeURIComponent(reserva.id)}`
    : null;

  const handleIrParaPagamento = async () => {
    if (!concordouCondicoes) {
      setErro("É necessário concordar com as condições da reserva para prosseguir.");
      return;
    }
    setConfirmando(true);
    setErro("");
    try {
      await confirmarReserva(reserva.id, { revision: reserva.revision ?? 1 });
      router.push(`/reservas/${encodeURIComponent(reserva.id)}/pagamento`);
    } catch (err) {
      setErro(mensagemDeErro(err, "Erro ao confirmar a reserva."));
    } finally {
      setConfirmando(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {podeEditar && editarHref && (
        <Link
          href={editarHref}
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Voltar e alterar dados da reserva
        </Link>
      )}

      <div className="mb-8 flex items-center justify-between border-b pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Passo 2 de 3
          </span>
          <h1 className="text-2xl font-bold font-serif text-foreground sm:text-3xl">
            Revisão e Confirmação da Reserva
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <span>1. Dados</span>
          <span>→</span>
          <span className="font-semibold text-primary">2. Revisão</span>
          <span>→</span>
          <span>3. Pagamento</span>
        </div>
      </div>

      <div className="mb-6">
        <ReservaTimer reserva={reserva} />
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border bg-card p-6 shadow-xs">
          <div className="flex items-center justify-between border-b pb-4 mb-4">
            <h2 className="text-lg font-bold text-foreground">Pacote e Período</h2>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-mono font-medium text-primary">
              {reserva.id}
            </span>
          </div>

          <h3 className="text-xl font-bold text-primary font-serif">
            {reserva.experience.title}
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="size-4 text-primary shrink-0" />
              <span>Início: {formatarDataCurta(reserva.experience.startsAt)}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="size-4 text-primary shrink-0" />
              <span>Término: {formatarDataCurta(reserva.experience.endsAt)}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="size-4 text-primary shrink-0" />
              <span>
                Quantidade: {reserva.seats} {reserva.seats === 1 ? "vaga" : "vagas"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <FileText className="size-4 text-primary shrink-0" />
              <span>
                Titular: {perfil?.name ?? user?.name}
                {perfil?.email ? ` (${perfil.email})` : ""}
              </span>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-6 shadow-xs">
          <h2 className="text-lg font-bold text-foreground mb-4">Detalhamento Financeiro</h2>
          <div className="flex justify-between text-sm text-muted-foreground border-b pb-4">
            <span>
              Valor unitário ({reserva.seats}x {formatarPrecoExperiencia(valorUnitario)})
            </span>
            <span>{reserva.totalAmountFormatted}</span>
          </div>
          <div className="mt-4 flex justify-between items-baseline">
            <span className="text-base font-bold text-foreground">Valor Total da Reserva</span>
            <span className="text-2xl sm:text-3xl font-extrabold text-primary font-serif">
              {reserva.totalAmountFormatted}
            </span>
          </div>
        </section>

        <section className="rounded-2xl border bg-amber-50/50 border-amber-200/80 p-6">
          <div className="flex items-center gap-2 text-amber-900 font-bold mb-3">
            <ShieldAlert className="size-5 text-amber-700" />
            <h3>Condições da Reserva e Cancelamento</h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-amber-950 list-disc list-inside leading-relaxed">
            <li>
              <strong>Prazo para concluir o pagamento:</strong> {condicoes.retencao}
            </li>
            <li>
              <strong>Pagamento:</strong> {condicoes.pagamento}
            </li>
            <li>
              <strong>Política de cancelamento e reembolso:</strong> {condicoes.cancelamento}
            </li>
            {condicoes.conservacao.length > 0 && (
              <li>
                <strong>Regras de conservação do pacote:</strong>{" "}
                {condicoes.conservacao.join("; ")}.
              </li>
            )}
          </ul>

          <div className="mt-5 pt-4 border-t border-amber-200">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={concordouCondicoes}
                onChange={(e) => {
                  setConcordouCondicoes(e.target.checked);
                  setErro("");
                }}
                className="size-5 rounded-md mt-0.5 accent-primary cursor-pointer"
              />
              <span className="text-sm font-medium text-foreground">
                Revisei os dados da reserva e concordo com as condições e a política de cancelamento acima.
              </span>
            </label>
          </div>
        </section>

        {erro && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200 flex items-center gap-2"
          >
            <AlertCircle className="size-4 text-red-600 shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        <div className="rounded-2xl border bg-card p-6 shadow-xs flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          {podeEditar && editarHref ? (
            <Link
              href={editarHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              <ArrowLeft className="size-4" />
              <span>Voltar e alterar dados</span>
            </Link>
          ) : (
            <div />
          )}
          <button
            type="button"
            disabled={!concordouCondicoes || reservaExpirada || reserva.status !== "PENDING" || confirmando}
            onClick={handleIrParaPagamento}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            <CreditCard className="size-4" />
            <span>{confirmando ? "Confirmando..." : "Confirmar e ir para o pagamento"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResumoConfirmacaoReserva() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Carregando revisão...</div>}>
      <ConfirmacaoContent />
    </Suspense>
  );
}