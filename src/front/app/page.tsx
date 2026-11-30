import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Clock,
  Compass,
  Handshake,
  HeartHandshake,
  Landmark,
  Leaf,
  MapPin,
  Scale,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { Eyebrow } from "@/components/page-intro";
import { buttonVariants } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/site";
import { cn } from "@/lib/utils";

interface FrenteAtuacao {
  readonly titulo: string;
  readonly descricao: string;
  readonly Icone: LucideIcon;
}

interface PilarMissao {
  readonly titulo: string;
  readonly descricao: string;
  readonly Icone: LucideIcon;
}

interface ExperienciaDestaque {
  readonly slug: string;
  readonly bioma: string;
  readonly comunidade: string;
  readonly titulo: string;
  readonly local: string;
  readonly duracao: string;
  readonly data: string;
  readonly vagas: string;
  readonly poucasVagas?: boolean;
  readonly dificuldade: string;
  readonly dificuldadeClasse: string;
  readonly preco: string;
  readonly imagemUrl: string;
  readonly imagemAlt: string;
}

const FRENTES_ATUACAO: readonly FrenteAtuacao[] = [
  {
    titulo: "Apoio Jurídico e Fundiário",
    descricao: "Regularização de terras e defesa de direitos.",
    Icone: Scale,
  },
  {
    titulo: "Agroecologia e Manejo",
    descricao: "Sistemas agroflorestais e produção sustentável.",
    Icone: Sprout,
  },
  {
    titulo: "Ecoturismo Comunitário",
    descricao: "Vivências guiadas por moradores locais.",
    Icone: Compass,
  },
  {
    titulo: "Desenvolvimento Comunitário",
    descricao: "Autonomia produtiva e inclusão social.",
    Icone: Users,
  },
];

const PILARES_MISSAO: readonly PilarMissao[] = [
  {
    titulo: "Autonomia e segurança jurídica",
    descricao:
      "Apoio na regularização fundiária e ambiental, fortalecendo associações e lideranças locais.",
    Icone: Landmark,
  },
  {
    titulo: "Sistemas agroflorestais e geração de renda",
    descricao:
      "Capacitação técnica para produção agroecológica e valorização das cadeias da sociobiodiversidade.",
    Icone: Leaf,
  },
  {
    titulo: "Conexão com o Poder Público e parceiros",
    descricao:
      "Articulação institucional, editais e políticas públicas para ampliar o impacto nos territórios.",
    Icone: Handshake,
  },
];

const EXPERIENCIAS_DESTAQUE: readonly ExperienciaDestaque[] = [
  {
    slug: "trilha-das-aguas-e-saberes-do-cerrado",
    bioma: "Cerrado",
    comunidade: "Quilombo Kalunga · Cavalcante/GO",
    titulo: "Trilha das Águas e Saberes do Cerrado",
    local: "Cavalcante, GO",
    duracao: "2 dias (1 pernoite)",
    data: "14–15 nov 2026",
    vagas: "6 vagas",
    dificuldade: "Dificuldade moderada",
    dificuldadeClasse: "bg-[#f6e7c8] text-[#8a5a14]",
    preco: "R$ 480",
    imagemUrl:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",
    imagemAlt: "Cachoeira de águas cristalinas cercada por vegetação do Cerrado",
  },
  {
    slug: "vivencia-de-agroecologia-e-artesanato",
    bioma: "Cerrado",
    comunidade: "Comunidade Rio da Prata · Alto Paraíso/GO",
    titulo: "Vivência de Agroecologia e Artesanato",
    local: "Alto Paraíso, GO",
    duracao: "1 dia (8h)",
    data: "22 nov 2026",
    vagas: "3 vagas",
    poucasVagas: true,
    dificuldade: "Dificuldade leve",
    dificuldadeClasse: "bg-[#dcf2e2] text-[#1f6239]",
    preco: "R$ 320",
    imagemUrl:
      "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=900&q=80",
    imagemAlt: "Encontro comunitário com exposição de artesanato e produtos locais",
  },
  {
    slug: "rota-das-aguas-e-memoria-ribeirinha",
    bioma: "Amazônia",
    comunidade: "Comunidade Ribeirinha · Novo Airão/AM",
    titulo: "Rota das Águas e Memória Ribeirinha",
    local: "Novo Airão, AM",
    duracao: "3 dias (2 pernoites)",
    data: "05–07 dez 2026",
    vagas: "8 vagas",
    dificuldade: "Dificuldade intensa",
    dificuldadeClasse: "bg-[#f9ded5] text-[#9b3b24]",
    preco: "R$ 890",
    imagemUrl:
      "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=900&q=80",
    imagemAlt: "Canoa navegando por rio cercado pela floresta amazônica",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[#1e3d28] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/equipe_login.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#162f1f]/90 via-[#1e3d28]/80 to-[#14281b]/95"
        />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 pt-10 pb-12 sm:px-6 md:pt-16 md:pb-14">
          <div className="flex max-w-3xl flex-col items-start gap-5">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/95 backdrop-blur-xs">
              OSCIP · Regularização Fundiária, Agroecologia e Ecoturismo
            </span>

            <h1 className="font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Direito Ambiental, Agroecologia e Inclusão de Comunidades no Cerrado e na Amazônia.
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
              O IBRADA promove regularização fundiária e ambiental, fortalece a autonomia produtiva
              de povos tradicionais e conecta visitantes a experiências de base comunitária.
            </p>

            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/quem-somos"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full justify-center bg-accent px-5 text-sm font-medium text-accent-foreground hover:bg-accent/90 sm:w-auto",
                )}
              >
                Conhecer nosso trabalho e projetos
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/ecoturismo"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 w-full justify-center border-white/30 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-xs hover:bg-white/20 hover:text-white sm:w-auto",
                )}
              >
                Ver experiências de ecoturismo
              </Link>
            </div>
          </div>

          <div className="pt-2">
            <p className="mb-3 text-xs font-medium tracking-wide text-white/75">
              Nossas frentes de atuação
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FRENTES_ATUACAO.map(({ titulo, descricao, Icone }) => (
                <div
                  key={titulo}
                  className="flex items-start gap-3 rounded-xl border border-white/15 bg-card/95 p-4 text-card-foreground shadow-sm backdrop-blur-xs"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icone className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-sans text-sm font-semibold leading-snug text-foreground">
                      {titulo}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {descricao}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUEM SOMOS / MISSÃO */}
      <section className="bg-background py-14 sm:py-18 lg:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
              <img
                src="/equipe_login.jpg"
                alt="Equipe do IBRADA em atividade junto a comunidades parceiras"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-md sm:absolute sm:-right-4 sm:-bottom-5 sm:mt-0 sm:max-w-[230px]">
              <p className="font-serif text-2xl font-bold text-primary">20+ anos</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                de atuação jurídica e socioambiental no Cerrado e na Amazônia
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <Eyebrow>Quem somos e onde atuamos</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
              O meio ambiente se protege junto com as pessoas que vivem nele.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Como OSCIP, o Instituto Brasileiro do Direito Ambiental (IBRADA) une assessoria
              jurídica, agroecologia e educação ambiental para garantir que comunidades tradicionais
              permaneçam em seus territórios com dignidade e autonomia.
            </p>

            <ul className="mt-2 flex w-full flex-col gap-4">
              {PILARES_MISSAO.map(({ titulo, descricao, Icone }) => (
                <li key={titulo} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-foreground sm:text-base">
                      {titulo}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {descricao}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/quem-somos"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Conhecer nossa história e equipe
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ECOTURISMO DE BASE COMUNITÁRIA */}
      <section className="border-t border-border/60 bg-background py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-2xl flex-col gap-2.5">
              <Eyebrow>Ecoturismo de base comunitária</Eyebrow>
              <h2 className="font-serif text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
                Viaje com quem conhece e protege o território.
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Cada vivência é conduzida por anfitriões locais e reverte renda direta para as
                famílias e projetos de conservação.
              </p>
            </div>

            <Link
              href="/ecoturismo"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Ver todas os pacotes
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCIAS_DESTAQUE.map((exp) => (
              <article
                key={exp.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={exp.imagemUrl}
                    alt={exp.imagemAlt}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-card/95 px-3 py-1 text-xs font-medium text-foreground shadow-xs">
                    {exp.bioma}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-earth">{exp.comunidade}</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-foreground">
                    {exp.titulo}
                  </h3>

                  <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-muted-foreground">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <dt className="sr-only">Local</dt>
                      <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                      <dd className="truncate">{exp.local}</dd>
                    </div>
                    <div className="flex min-w-0 items-center gap-1.5">
                      <dt className="sr-only">Duração</dt>
                      <Clock aria-hidden="true" className="size-3.5 shrink-0" />
                      <dd className="truncate">{exp.duracao}</dd>
                    </div>
                    <div className="flex min-w-0 items-center gap-1.5">
                      <dt className="sr-only">Data</dt>
                      <Calendar aria-hidden="true" className="size-3.5 shrink-0" />
                      <dd className="truncate">{exp.data}</dd>
                    </div>
                    <div
                      className={cn(
                        "flex min-w-0 items-center gap-1.5",
                        exp.poucasVagas && "font-semibold text-earth",
                      )}
                    >
                      <dt className="sr-only">Vagas</dt>
                      <Users aria-hidden="true" className="size-3.5 shrink-0" />
                      <dd className="truncate">{exp.vagas}</dd>
                    </div>
                  </dl>

                  <hr className="my-4 border-border" />

                  <div className="mt-auto flex items-end justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap",
                        exp.dificuldadeClasse,
                      )}
                    >
                      {exp.dificuldade}
                    </span>

                    <div className="text-right leading-none">
                      <span className="mb-1 block text-[11px] text-muted-foreground">
                        a partir de
                      </span>
                      <span className="font-serif text-xl font-bold tracking-tight text-foreground">
                        {exp.preco}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/ecoturismo"
                    className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                  >
                    Ver detalhes e reservar
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VOLUNTARIADO E PARCERIAS */}
      <section className="bg-secondary/65 py-14 sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center">
            <Eyebrow>Faça parte da transformação</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
              Seu tempo, sua visita ou sua empresa mudam a realidade de uma comunidade.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Card 1: Voluntariado (Claro) */}
            <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80"
                  alt="Voluntários participando de mutirão agroecológico em comunidade"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col items-start gap-3 p-6 sm:p-8">
                <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary">
                  <HeartHandshake className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  Seja voluntário(a)
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Participe de ações em campo, mutirões agroecológicos, oficinas educativas ou
                  ofereça apoio técnico e jurídico às comunidades atendidas pelo IBRADA.
                </p>
                <Link
                  href="/voluntariado"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-auto h-10 bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90",
                  )}
                >
                  Ver vagas de voluntariado
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>

            {/* Card 2: Parcerias (Verde escuro) */}
            <article className="flex flex-col overflow-hidden rounded-2xl border border-primary bg-primary text-primary-foreground shadow-xs">
              <div className="aspect-[16/9] w-full overflow-hidden bg-primary/80">
                <img
                  src="/equipe_login.jpg"
                  alt="Lideranças comunitárias e parceiros em projeto socioambiental"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col items-start gap-3 p-6 sm:p-8">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Building2 className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  Parcerias &amp; Financiamento ESG
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/85">
                  Conecte sua empresa, instituto ou edital a projetos socioambientais estruturados,
                  com impacto mensurável nos biomas brasileiros e prestação de contas transparente.
                </p>
                <Link
                  href="/parcerias"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-auto h-10 bg-accent px-5 text-sm font-medium text-accent-foreground hover:bg-accent/90",
                  )}
                >
                  Propor parceria
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Botão Flutuante WhatsApp */}
      <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
        <a
          href={buildWhatsAppLink(
            "Olá! Gostaria de saber mais sobre os projetos e iniciativas do IBRADA.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Precisa de ajuda? Fale conosco pelo WhatsApp"
          className="group flex items-center gap-3"
        >
          <span className="hidden rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground shadow-md transition-transform group-hover:-translate-x-0.5 md:inline-block">
            Precisa de ajuda? Fale conosco
          </span>
          <span className="flex size-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform group-hover:scale-105 sm:size-13">
            <WhatsAppIcon className="size-6" />
          </span>
        </a>
      </div>
    </div>
  );
}
