"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Calendar,
  AlertTriangle,
  Plus,
  Minus,
  ArrowRight,
  Clock,
  UserRound,
} from "lucide-react";
import { ReservaAuthGuard } from "@/components/reserva-auth-guard";
import { ReservaTimer } from "@/components/reserva-timer";
import { getMe, type UserProfile } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import {
  buscarExperienciaPorSlug,
  calcularPrecoTotalExperiencia,
  formatarDataCurta,
  formatarPrecoExperiencia,
  obterVagasDisponiveis,
  resolverMetaVisual,
} from "@/lib/experiencias";
import type { ExperienciaResponseDto } from "@/types/experiencia";
import {
  alterarQuantidadeReserva,
  criarReserva,
  obterReservaPorId,
  type ReservaResumo,
} from "@/lib/pagamentos";
import {
  AVISO_RETENCAO_VAGA,
  estaReservaExpirada,
  validarQuantidadeVagas,
} from "@/lib/reservas-helpers";
import { mensagemDeErro } from "@/lib/gestor-oportunidades";

function ReservaFormContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const vagasParam = Number(searchParams.get("vagas"));
  const reservaIdParam = searchParams.get("reservaId");

  const [experiencia, setExperiencia] = useState<ExperienciaResponseDto | null>(null);
  const [reservaExistente, setReservaExistente] = useState<ReservaResumo | null>(null);
  const [perfil, setPerfil] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [vagas, setVagas] = useState<number>(
    Number.isInteger(vagasParam) && vagasParam >= 1 ? vagasParam : 1,
  );
  const [erroVagas, setErroVagas] = useState("");
  const [erroForm, setErroForm] = useState("");
  const [submetendo, setSubmetendo] = useState(false);

  useEffect(() => {
    if (!params?.slug || !user) return;
    let ativo = true;

    async function carregar() {
      try {
        const [exp, me, dadosReserva] = await Promise.all([
          buscarExperienciaPorSlug(params.slug),
          getMe().catch(() => null),
          reservaIdParam ? obterReservaPorId(reservaIdParam) : Promise.resolve(null),
        ]);
        if (!ativo) return;

        setSubmetendo(false);
        setErroForm("");
        setExperiencia(exp);
        setPerfil(me);

        if (dadosReserva) {
          if (dadosReserva.experience?.id !== exp.id) {
            setErroForm("A reserva informada não pertence a este pacote.");
            return;
          }

          const expirada = estaReservaExpirada(dadosReserva.status, dadosReserva.expiresAt);
          const editavel =
            dadosReserva.status === "PENDING" &&
            !expirada &&
            (dadosReserva.canEdit ?? !dadosReserva.checkoutConfirmedAt);

          if (!editavel) {
            router.replace(`/reservas/${encodeURIComponent(dadosReserva.id)}/confirmacao`);
            return;
          }

          setReservaExistente(dadosReserva);
          setVagas(dadosReserva.seats);
          setErroVagas("");
        } else {
          setReservaExistente(null);
          const vagasDisp = obterVagasDisponiveis(exp);
          const meta = resolverMetaVisual(exp);
          if (Number.isInteger(vagasParam) && vagasParam >= 1) {
            const check = validarQuantidadeVagas(vagasParam, vagasDisp, meta.maxPorReserva);
            if (!check.ok) {
              setErroVagas(check.message);
              setVagas(Math.max(1, Math.min(vagasDisp, meta.maxPorReserva)));
            }
          }
        }
      } catch (err) {
        if (!ativo) return;
        setErroForm(mensagemDeErro(err, "Não foi possível carregar o pacote."));
      } finally {
        if (ativo) setLoading(false);
      }
    }

    void carregar();
    return () => {
      ativo = false;
    };
  }, [params?.slug, user, vagasParam, reservaIdParam, router]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-muted-foreground">
        Carregando dados da reserva...
      </div>
    );
  }

  if (!experiencia) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold">Experiência não encontrada</h2>
        <Link href="/ecoturismo" className="mt-4 inline-block text-primary underline">
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const meta = resolverMetaVisual(experiencia);
  const editandoReserva = reservaExistente !== null;
  const vagasDisponiveis = obterVagasDisponiveis(experiencia);
  const vagasDisponiveisParaReserva = editandoReserva
    ? vagasDisponiveis + reservaExistente.seats
    : vagasDisponiveis;
  const isSoldOut = editandoReserva
    ? vagasDisponiveisParaReserva <= 0
    : (experiencia.isSoldOut ?? vagasDisponiveis <= 0);
  const bloqueado = !experiencia.isAvailable || isSoldOut;
  const limiteVagasTela = Math.max(1, Math.min(meta.maxPorReserva, vagasDisponiveisParaReserva));

  const alterarQuantidadeVagas = (novaQtd: number) => {
    if (novaQtd < 1) return;
    const validacao = validarQuantidadeVagas(
      novaQtd,
      vagasDisponiveisParaReserva,
      meta.maxPorReserva,
    );
    if (!validacao.ok) {
      setErroVagas(validacao.message);
      return;
    }
    setErroVagas("");
    setVagas(novaQtd);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErroForm("");
    if (!user) return;

    const validacao = validarQuantidadeVagas(
      vagas,
      vagasDisponiveisParaReserva,
      meta.maxPorReserva,
    );
    if (!validacao.ok) {
      setErroVagas(validacao.message);
      return;
    }

    setSubmetendo(true);
    try {
      if (editandoReserva) {
        if (vagas !== reservaExistente.seats) {
          await alterarQuantidadeReserva(reservaExistente.id, {
            seats: vagas,
            revision: reservaExistente.revision ?? 1,
          });
        }
        router.push(`/reservas/${encodeURIComponent(reservaExistente.id)}/confirmacao`);
      } else {
        const res = await criarReserva({
          experienceId: experiencia.id,
          seats: vagas,
        });
        router.push(`/reservas/${encodeURIComponent(res.data.id)}/confirmacao`);
      }
    } catch (err) {
      setErroForm(mensagemDeErro(err, "Erro ao registrar dados da reserva."));
    } finally {
      setSubmetendo(false);
    }
  };

  const confirmacaoHref = editandoReserva
    ? `/reservas/${encodeURIComponent(reservaExistente.id)}/confirmacao`
    : null;
  const retornoMinhaConta = editandoReserva
    ? `/ecoturismo/${encodeURIComponent(experiencia.slug)}/reserva?reservaId=${encodeURIComponent(reservaExistente.id)}`
    : `/ecoturismo/${encodeURIComponent(experiencia.slug)}/reserva?vagas=${vagas}`;

  const unitPrice = experiencia.priceDecimal ?? experiencia.price;
  const precoUnitarioTexto = formatarPrecoExperiencia(unitPrice);
  const precoTotalTexto = calcularPrecoTotalExperiencia(unitPrice, vagas);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={
          editandoReserva
            ? `/reservas/${encodeURIComponent(reservaExistente.id)}/confirmacao`
            : `/ecoturismo/${encodeURIComponent(experiencia.slug)}`
        }
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="size-4" />
        {editandoReserva ? "Voltar para a revisão da reserva" : "Voltar para os detalhes do pacote"}
      </Link>

      <div className="mb-8 flex items-center justify-between border-b pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Passo 1 de 3
          </span>
          <h1 className="text-2xl font-bold font-serif text-foreground sm:text-3xl">
            {editandoReserva ? "Alterar Dados da Reserva" : "Dados da Reserva"}
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-semibold text-primary">1. Dados</span>
          <span>→</span>
          <span>2. Revisão</span>
          <span>→</span>
          <span>3. Pagamento</span>
        </div>
      </div>

      {editandoReserva && (
        <div className="mb-6">
          <ReservaTimer reserva={reservaExistente} />
        </div>
      )}

      {bloqueado ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <AlertTriangle className="mx-auto size-10 text-red-600 mb-3" />
          <h2 className="text-lg font-bold text-red-800">
            {!experiencia.isAvailable ? "Pacote Indisponível" : "Vagas Esgotadas"}
          </h2>
          <Link
            href="/ecoturismo"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
          >
            Escolher outro pacote
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-2xl border bg-secondary/30 p-5 sm:p-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-earth">
              Pacote Selecionado
            </span>
            <h2 className="text-xl font-bold text-foreground mt-1">{experiencia.title}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="size-4 text-primary" />
                <span>{formatarDataCurta(experiencia.startsAt)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="size-4 text-primary" />
                <span className="font-medium text-emerald-800">
                  {editandoReserva
                    ? `${vagasDisponiveisParaReserva} ${vagasDisponiveisParaReserva === 1 ? "vaga disponível" : "vagas disponíveis"} (incluindo ${reservaExistente.seats} da sua reserva)`
                    : `${vagasDisponiveis} ${vagasDisponiveis === 1 ? "vaga restante" : "vagas restantes"}`}
                </span>
              </div>
              <div>
                Valor unitário: <strong className="text-foreground">{precoUnitarioTexto}</strong>
              </div>
            </div>
          </div>

          <section className="rounded-2xl border bg-card p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <UserRound className="size-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Titular da Reserva</h3>
              </div>
              <Link
                href={`/minha-conta?retorno=${encodeURIComponent(retornoMinhaConta)}#dados-pessoais`}
                className="text-xs font-medium text-primary hover:underline"
              >
                Atualizar em Minha Conta
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 text-sm rounded-xl bg-secondary/30 p-4">
              <div>
                <span className="text-xs text-muted-foreground block">Nome completo</span>
                <span className="font-semibold text-foreground">{perfil?.name ?? user?.name}</span>
              </div>
              {perfil?.email && (
                <div>
                  <span className="text-xs text-muted-foreground block">E-mail de contato</span>
                  <span className="font-medium text-foreground">{perfil.email}</span>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">Quantidade de Vagas</h3>
                <p className="text-sm text-muted-foreground">
                  Máximo de {meta.maxPorReserva} participantes por reserva (disponíveis:{" "}
                  {vagasDisponiveisParaReserva}).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => alterarQuantidadeVagas(vagas - 1)}
                  disabled={vagas <= 1}
                  aria-label="Diminuir vagas"
                  className="size-10 rounded-lg border flex items-center justify-center text-foreground hover:bg-secondary disabled:opacity-40"
                >
                  <Minus className="size-4" />
                </button>
                <span className="min-w-12 text-center text-xl font-bold text-foreground">
                  {vagas}
                </span>
                <button
                  type="button"
                  onClick={() => alterarQuantidadeVagas(vagas + 1)}
                  disabled={vagas >= limiteVagasTela}
                  aria-label="Aumentar vagas"
                  className="size-10 rounded-lg border flex items-center justify-center text-foreground hover:bg-secondary disabled:opacity-40"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            {erroVagas && (
              <div
                role="alert"
                className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200 flex items-center gap-2"
              >
                <AlertTriangle className="size-4 text-red-600 shrink-0" />
                <span>{erroVagas}</span>
              </div>
            )}
          </section>

          {!editandoReserva && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3 text-xs sm:text-sm text-foreground">
              <Clock className="size-5 text-primary shrink-0 mt-0.5" />
              <p>{AVISO_RETENCAO_VAGA}</p>
            </div>
          )}

          {erroForm && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200 flex items-center gap-2"
            >
              <AlertTriangle className="size-4 text-red-600 shrink-0" />
              <span>{erroForm}</span>
            </div>
          )}

          <div className="rounded-2xl border bg-card p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-xs text-muted-foreground block">
                Valor Total ({vagas} {vagas === 1 ? "vaga" : "vagas"})
              </span>
              <span className="text-3xl font-extrabold text-primary font-serif">
                {precoTotalTexto}
              </span>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3">
              {editandoReserva && confirmacaoHref && (
                <Link
                  href={confirmacaoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  <span>Voltar para 2. Revisão</span>
                </Link>
              )}

              <button
                type="submit"
                disabled={submetendo || !!erroVagas}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-60"
              >
                <span>
                  {editandoReserva
                    ? submetendo
                      ? "Salvando alterações..."
                      : "Salvar e voltar para 2. Revisão"
                    : submetendo
                      ? "Reservando..."
                      : "Revisar e Confirmar"}
                </span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export default function PaginaReserva() {
  return (
    <ReservaAuthGuard>
      <Suspense fallback={<div className="p-12 text-center">Carregando formulário...</div>}>
        <ReservaFormContent />
      </Suspense>
    </ReservaAuthGuard>
  );
}