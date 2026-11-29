"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Users,
  FileText,
  AlertCircle,
  ArrowLeft,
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
import {
  ReservaAcessoNegadoError,
  confirmarReserva,
  obterReserva,
  type Reserva,
} from "@/lib/reservas";
import {
  construirCondicoesReserva,
  estaReservaExpirada,
} from "@/lib/reservas-helpers";
import { ReservaTimer } from "@/components/reserva-timer";

function ConfirmacaoContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [reserva, setReserva] = useState<Reserva | null>(null);
  const [perfil, setPerfil] = useState<UserProfile | null>(null);
  const [regrasConservacao, setRegrasConservacao] = useState<readonly string[]>([]);
  const [loading, setLoading] = useState(true);
  const [acessoNegado, setAcessoNegado] = useState(false);

  const [concordouCondicoes, setConcordouCondicoes] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!params?.id || !user) return;
    const currentUserId = user.id;
    const reservaId = params.id;
    let ativo = true;

    async function carregar() {
      try {
        const [dados, me] = await Promise.all([
          obterReserva(reservaId, currentUserId),
          getMe().catch(() => null),
        ]);
        if (!ativo) return;

        if (!dados) {
          setAcessoNegado(true);
          setLoading(false);
          return;
        }

        setReserva(dados);
        setPerfil(me);

        try {
          if (!dados.experienceSlug) return;
          const exp = await buscarExperienciaPorSlug(dados.experienceSlug);
          if (ativo) {
            setRegrasConservacao(resolverMetaVisual(exp).regrasConservacao);
          }
        } catch {
          // Usa conjunto vazio se catálogo não responder
        }
      } catch (err) {
        if (!ativo) return;
        if (err instanceof ReservaAcessoNegadoError) {
          setAcessoNegado(true);
        } else {
          setErro(err instanceof Error ? err.message : "Erro ao carregar reserva.");
        }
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

  if (acessoNegado || !reserva) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-foreground">
          Reserva não encontrada ou sem permissão de acesso
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Somente o titular autenticado pode visualizar e confirmar esta reserva.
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

  if (reserva.status === "CANCELED") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-foreground">
          Esta reserva foi cancelada ou expirou
        </h2>
        <p className="text-sm text-muted-foreground">
          Ela não pode mais ser confirmada. Consulte a disponibilidade antes de iniciar uma nova reserva.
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

  const condicoes = construirCondicoesReserva(regrasConservacao);
  const reservaExpirada =
    reserva.isExpired ||
    estaReservaExpirada(reserva.status, reserva.expiresAt);

  const handleConfirmarEIrParaPagamento = async () => {
    if (!user) return;
    if (!concordouCondicoes) {
      setErro("É necessário concordar com as condições da reserva para prosseguir.");
      return;
    }

    setConfirmando(true);
    setErro("");

    try {
      await confirmarReserva(reserva.id, user.id);
      router.push(`/reservas/${encodeURIComponent(reserva.id)}/pagamento`);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao confirmar reserva.");
      setConfirmando(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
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
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">
              Código: {reserva.id}
            </span>
          </div>

          <h3 className="text-xl font-bold text-primary font-serif">
            {reserva.experienceTitle}
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="size-4 text-primary shrink-0" />
              <span>
                Data:{" "}
                {formatarDataCurta(reserva.experienceStartsAt)}
              </span>
            </div>
            {reserva.experienceEndsAt && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="size-4 text-primary shrink-0" />
                <span>Término previsto: {formatarDataCurta(reserva.experienceEndsAt)}</span>
              </div>
            )}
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
          <div className="space-y-2 text-sm border-b pb-4">
            <div className="flex justify-between text-muted-foreground">
              <span>
                Valor unitário ({reserva.seats}x {formatarPrecoExperiencia(reserva.unitPrice)})
              </span>
              <span>{reserva.totalAmountFormatted}</span>
            </div>
          </div>

          <div className="mt-4 flex justify-between items-baseline">
            <span className="text-base font-bold text-foreground">Valor Total da Reserva</span>
            <span className="text-2xl sm:text-3xl font-extrabold text-primary font-serif">
              {reserva.totalAmountFormatted}
            </span>
          </div>
        </section>

        {/* Condições estritamente baseadas na documentação do projeto */}
        <section className="rounded-2xl border bg-amber-50/50 border-amber-200/80 p-6">
          <div className="flex items-center gap-2 text-amber-900 font-bold mb-3">
            <ShieldAlert className="size-5 text-amber-700" />
            <h3>Condições da Reserva e do Ecoturismo</h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-amber-950 list-disc list-inside leading-relaxed">
            <li>
              <strong>Prazo para concluir a reserva:</strong> {condicoes.retencao}
            </li>
            <li>
              <strong>Pagamento:</strong> {condicoes.pagamento}
            </li>
            {condicoes.conservacao.length > 0 && (
              <li>
                <strong>Regras de conservação do pacote:</strong>{" "}
                {condicoes.conservacao.join("; ")}.
              </li>
            )}
            {reserva.conditions.length > 0 && (
              <li>
                <strong>Condições da reserva informadas pelo servidor:</strong>{" "}
                {reserva.conditions.join("; ")}
              </li>
            )}
            <li>
              <strong>Termos e cancelamento:</strong> {condicoes.cancelamento}{" "}
              <Link href="/termos" target="_blank" className="text-primary underline">
                Ler Termos de Uso e Privacidade
              </Link>
              .
            </li>
          </ul>

          <div className="mt-5 pt-4 border-t border-amber-200">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={concordouCondicoes}
                onChange={(e) => setConcordouCondicoes(e.target.checked)}
                className="size-5 rounded-md mt-0.5 accent-primary cursor-pointer"
              />
              <span className="text-sm font-medium text-foreground">
                Revisei os dados da reserva (pacote, data, quantidade e valor) e concordo com as
                condições acima.
              </span>
            </label>
          </div>
        </section>

        {reservaExpirada && (
          <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
            O prazo da reserva terminou. Consulte a disponibilidade e inicie uma nova reserva.
          </p>
        )}

        {erro && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200 flex items-center gap-2"
          >
            <AlertCircle className="size-4 text-red-600 shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        <div className="rounded-2xl border bg-card p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          {reserva.canEdit && (
            <Link
              href={
                reserva.experienceSlug
                  ? `/ecoturismo/${encodeURIComponent(reserva.experienceSlug)}/reserva?reservaId=${encodeURIComponent(reserva.id)}`
                  : "/ecoturismo"
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              <ArrowLeft className="size-4" />
              {reserva.experienceSlug ? "Voltar e editar dados" : "Voltar ao catálogo"}
            </Link>
          )}

          {reserva.isConfirmedByCustomer ? (
            <Link
              href={`/reservas/${encodeURIComponent(reserva.id)}/pagamento`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
            >
              <CreditCard className="size-4" />
              <span>Continuar para o pagamento</span>
            </Link>
          ) : (
            <button
              type="button"
              disabled={
                !concordouCondicoes ||
                confirmando ||
                reservaExpirada ||
                !reserva.canEdit
              }
              onClick={handleConfirmarEIrParaPagamento}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xs"
            >
              <CreditCard className="size-4" />
              <span>{confirmando ? "Confirmando..." : "Confirmar e ir para o pagamento"}</span>
            </button>
          )}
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
