import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Handshake,
  HeartHandshake,
  Landmark,
  Leaf,
  Scale,
  Users,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { HomeEcoturismoDestaques } from "@/components/home-ecoturismo-destaques";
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

const FRENTES_ATUACAO: readonly FrenteAtuacao[] = [
  {
    titulo: "Regularização Fundiária",
    descricao: "Precisa de serviços de geoprocessamento, plano de utilização e memorial descritivo de propriedades rurais? Entre em contato!",
    Icone: Scale,
  },
  {
    titulo: "Ecoturismo",
    descricao: "Deseja fazer trekking em Brasília ou em outras regiões? Nós realizamos trilhas para todos os níveis de dificuldade. Escolha o seu passeio ideal!",
    Icone: Compass,
  },
  {
    titulo: "Consultoria",
    descricao: "Se o seu município, empresa, comunidade ou assentamento precisa de serviços de ATER, implantação de sistemas agroflorestais, corredores ecológicos, RPPN, parques e outras unidades de conservação,  entre em contato!",
    Icone: Users,
  },
];

const PILARES_MISSAO: readonly PilarMissao[] = [
  {
    titulo: "Ecoturismo de base comunitária e trilhas",
    descricao:
      "Capacitação local, sinalização e roteiros em unidades de conservação e áreas rurais para gerar renda sustentável e proteger o meio ambiente.",
    Icone: Landmark,
  },
  {
    titulo: "Regularização ambiental e fundiária",
    descricao:
      "Apoio a pequenos agricultores e comunidades tradicionais na regularização rural e no acesso a políticas públicas, crédito e segurança jurídica.",
    Icone: Leaf,
  },
  {
    titulo: "Sistemas agroflorestais e educação ambiental",
    descricao:
      "Fomento a SAFs, aquaponia, recuperação de áreas degradadas e oficinas educativas que unem ciência e saberes locais.",
    Icone: Handshake,
  },
  {
    titulo: "Articulação jurídica, institucional e audiovisual",
    descricao:
      "Atuação em defesa de áreas protegidas, apoio a movimentos e associações e produção documental sobre conservação e sustentabilidade.",
    Icone: Handshake,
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
            <h1 className="font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Instituto Brasileiro do Direito Ambiental
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
              Realizamos geoprocessamento, trilhas de ecoturismo, planos de manejo de unidades de conservação, educação ambiental e patrimonial, ATER, implantamos corredores ecológicos e sistemas agroflorestais. Confira a seguir!
            </p>

            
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

          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <Eyebrow>Quem somos e onde atuamos</Eyebrow>
            <h2 className="font-serif text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
              O meio ambiente se protege junto com as pessoas que vivem nele.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Venha caminhar conosco, realizar trabalhos voluntários, estudos, pesquisas e deixar um legado verde às futuras gerações.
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
              <Eyebrow>Ecoturismo</Eyebrow>
              <h2 className="font-serif text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
                Viaje com quem conhece.
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Selecione entre os roteiros o passeio que mais te interessa e entre em contato!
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

          <HomeEcoturismoDestaques />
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
                  Participe de ações em campo, oficinas educativas ou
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
                <span className="flex size-9 items-center justify-center rounded-full bg-[#e31b1b] text-accent-foreground">
                  <Building2 className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  Seja Parceiro(a)
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/85">
                  Conecte sua empresa, instituto ou edital a projetos socioambientais estruturados,
                  com impacto mensurável nos biomas brasileiros e prestação de contas transparente.
                </p>
                <Link
                  href="/parcerias"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-auto h-10 bg-[#e31b1b] px-5 text-sm font-medium text-accent-foreground hover:bg-[#e31b1b]/90",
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
