"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Clock,
  Compass,
  MapPin,
  RefreshCw,
  Users,
} from "lucide-react";
import {
  calcularDuracaoTexto,
  formatarDataCurta,
  formatarPrecoExperiencia,
  IMAGEM_SEM_FOTO,
  listarExperiencias,
  obterVagasDisponiveis,
  resolverMetaVisual,
  type ExperienciaResponseDto,
  type NivelDificuldade,
} from "@/lib/experiencias";
import { cn } from "@/lib/utils";

const ESTILO_DIFICULDADE: Record<NivelDificuldade, string> = {
  moderada: "bg-[#f6e7c8] text-[#8a5a14]",
  leve: "bg-[#dcf2e2] text-[#1f6239]",
  intensa: "bg-[#f9ded5] text-[#9b3b24]",
};

function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-muted" />
      <div className="flex flex-1 flex-col p-5">
        <div className="h-3 w-40 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-6 w-56 animate-pulse rounded bg-muted" />
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="h-4 animate-pulse rounded bg-muted" />
          <div className="h-4 animate-pulse rounded bg-muted" />
          <div className="h-4 animate-pulse rounded bg-muted" />
          <div className="h-4 animate-pulse rounded bg-muted" />
        </div>
        <div className="my-4 border-t border-border" />
        <div className="flex items-end justify-between">
          <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-20 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-4 h-10 w-full animate-pulse rounded-lg bg-muted" />
      </div>
    </div>
  );
}

/**
 * Exibe na Home os 3 primeiros pacotes de ecoturismo disponíveis no banco de dados.
 */
export function HomeEcoturismoDestaques() {
  const [experiencias, setExperiencias] = useState<ExperienciaResponseDto[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      try {
        const dados = await listarExperiencias();
        if (!ativo) return;

        const disponiveis = dados
          .filter((exp) => {
            const vagas = obterVagasDisponiveis(exp);
            const esgotada = exp.isSoldOut ?? vagas <= 0;
            return exp.isAvailable && !esgotada;
          })
          .slice(0, 3);

        setExperiencias(disponiveis);
        setError(null);
      } catch (err: unknown) {
        if (!ativo) return;
        setExperiencias([]);
        setError(
          err instanceof Error
            ? err.message
            : "Não foi possível carregar os pacotes de ecoturismo.",
        );
      } finally {
        if (ativo) setLoading(false);
      }
    }

    void carregar();

    return () => {
      ativo = false;
    };
  }, [tentativa]);

  function tentarNovamente() {
    setLoading(true);
    setError(null);
    setTentativa((prev) => prev + 1);
  }

  if (loading) {
    return (
      <div
        aria-busy="true"
        aria-label="Carregando pacotes de ecoturismo"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center rounded-2xl border border-destructive/25 bg-card px-6 py-12 text-center"
      >
        <AlertCircle
          aria-hidden="true"
          className="size-10 text-destructive"
        />
        <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
          Erro ao carregar pacotes
        </h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{error}</p>
        <button
          type="button"
          onClick={tentarNovamente}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          Tentar novamente
        </button>
      </div>
    );
  }

  if (experiencias.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-12 text-center">
        <Compass aria-hidden="true" className="size-10 text-primary/70" />
        <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
          Nenhum pacote disponível no momento
        </h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Novas vivências de ecoturismo serão publicadas em breve.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {experiencias.map((experiencia) => {
        const meta = resolverMetaVisual(experiencia);
        const vagas = obterVagasDisponiveis(experiencia);
        const poucasVagas = vagas <= 5;
        const precoTexto = formatarPrecoExperiencia(
          experiencia.priceDecimal ?? experiencia.price,
        );
        const dataTexto = formatarDataCurta(experiencia.startsAt);
        const duracaoTexto = calcularDuracaoTexto(
          experiencia.startsAt,
          experiencia.endsAt,
          meta.duracaoTexto,
        );
        const vagasTexto = `${vagas} ${vagas === 1 ? "vaga" : "vagas"}`;

        return (
          <article
            key={experiencia.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <img
                src={meta.imagemUrl}
                alt={meta.imagemAlt}
                onError={(evento) => {
                  evento.currentTarget.onerror = null;
                  evento.currentTarget.src = IMAGEM_SEM_FOTO;
                }}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
              {meta.bioma && (
                <span className="absolute top-3 left-3 rounded-full bg-card/95 px-3 py-1 text-xs font-medium text-foreground shadow-xs">
                  {meta.bioma}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              {meta.comunidade && (
                <p className="text-xs font-medium text-earth">
                  {meta.comunidade}
                </p>
              )}
              <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-foreground">
                {experiencia.title}
              </h3>

              <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-muted-foreground">
                {meta.local && (
                  <div className="flex min-w-0 items-center gap-1.5">
                    <dt className="sr-only">Local</dt>
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                    <dd className="truncate">{meta.local}</dd>
                  </div>
                )}
                <div className="flex min-w-0 items-center gap-1.5">
                  <dt className="sr-only">Duração</dt>
                  <Clock aria-hidden="true" className="size-3.5 shrink-0" />
                  <dd className="truncate">{duracaoTexto}</dd>
                </div>
                <div className="flex min-w-0 items-center gap-1.5">
                  <dt className="sr-only">Data</dt>
                  <Calendar aria-hidden="true" className="size-3.5 shrink-0" />
                  <dd className="truncate">{dataTexto}</dd>
                </div>
                <div
                  className={cn(
                    "flex min-w-0 items-center gap-1.5",
                    poucasVagas && "font-semibold text-earth",
                  )}
                >
                  <dt className="sr-only">Vagas disponíveis</dt>
                  <Users aria-hidden="true" className="size-3.5 shrink-0" />
                  <dd className="truncate">{vagasTexto}</dd>
                </div>
              </dl>

              <hr className="my-4 border-border" />

              <div className="mt-auto flex items-end justify-between gap-3">
                {meta.dificuldade ? (
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap",
                      ESTILO_DIFICULDADE[meta.dificuldade],
                    )}
                  >
                    {meta.dificuldadeLabel}
                  </span>
                ) : (
                  <span />
                )}

                <div className="text-right leading-none">
                  <span className="mb-1 block text-[11px] text-muted-foreground">
                    a partir de
                  </span>
                  <span className="font-serif text-xl font-bold tracking-tight text-foreground">
                    {precoTexto}
                  </span>
                </div>
              </div>

              <Link
                href={`/ecoturismo/${experiencia.slug}`}
                className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
              >
                Ver detalhes e reservar
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
