import type { Metadata } from "next";
import { WhatsAppIcon } from "@/components/brand-icons";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Quem Somos",
  description:
    "Conheça as frentes de atuação do IBRADA no Distrito Federal, no Cerrado e na Amazônia.",
};

interface FrenteTerritorio {
  readonly id: string;
  readonly titulo: string;
  readonly descricao: string;
  readonly tags: readonly string[];
  readonly imagemUrl: string;
  readonly imagemAlt: string;
}

const FRENTES_TERRITORIO: readonly FrenteTerritorio[] = [
  {
    id: "regularizacao",
    titulo: "Regularização fundiária e ambiental",
    descricao:
      "Orientamos famílias e associações para conseguir o título de terra, fazer o Cadastro Ambiental Rural (CAR) e elaborar planos de uso do imóvel.",
    tags: [
      "Assessoria jurídica gratuita",
      "CAR e PRA",
      "Planos de uso e manejo",
    ],
    imagemUrl: "/equipe_login.jpg",
    imagemAlt:
      "Agricultores familiares exibindo colheita agroecológica em propriedade regularizada",
  },
  {
    id: "agroecologia",
    titulo: "Agroecologia e inclusão socioprodutiva",
    descricao:
      "Apoiamos assentamentos, quilombos e pequenos produtores a produzir de forma sustentável e a vender melhor o que produzem.",
    tags: [
      "Oficinas de agroecologia",
      "Organização de cooperativas",
      "Acesso a mercados",
    ],
    imagemUrl:
      "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=1000&q=80",
    imagemAlt:
      "Produtora local apresentando artesanato e produtos da sociobiodiversidade",
  },
  {
    id: "ecoturismo",
    titulo: "Ecoturismo de base comunitária",
    descricao:
      "Estruturamos roteiros conduzidos pelas próprias comunidades, gerando renda local e valorizando a natureza preservada.",
    tags: [
      "Formação de condutores locais",
      "Roteiros no Cerrado e Amazônia",
      "Turismo responsável",
    ],
    imagemUrl:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
    imagemAlt:
      "Cachoeira de águas cristalinas em área de preservação no Cerrado",
  },
];

export default function QuemSomosPage() {
  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow="Atuação & Projetos"
        title="Três frentes, um mesmo território"
        description="Atuamos no Distrito Federal, no Cerrado e na Amazônia, sempre junto das comunidades locais."
      />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 py-12 sm:px-6 sm:py-16 lg:gap-20 lg:py-20">
        {FRENTES_TERRITORIO.map((frente, index) => {
          const inverterDesktop = index % 2 === 1;

          return (
            <article
              key={frente.id}
              className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={cn(
                  "overflow-hidden rounded-2xl border border-border bg-muted shadow-xs lg:col-span-6",
                  inverterDesktop && "lg:order-2",
                )}
              >
                <img
                  src={frente.imagemUrl}
                  alt={frente.imagemAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div
                className={cn(
                  "flex flex-col items-start gap-4 lg:col-span-6",
                  inverterDesktop && "lg:order-1",
                )}
              >
                <h2 className="font-serif text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
                  {frente.titulo}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {frente.descricao}
                </p>
                <ul className="flex flex-wrap gap-2 pt-1">
                  {frente.tags.map((tag) => (
                    <li key={tag}>
                      <Badge
                        variant="secondary"
                        className="h-auto px-3 py-1 text-xs font-medium"
                      >
                        {tag}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}

        {/* Banner CTA inferior */}
        <section className="rounded-2xl bg-primary px-6 py-10 text-center text-primary-foreground shadow-sm sm:px-10 sm:py-12">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
            <h2 className="font-serif text-2xl leading-snug font-semibold text-white sm:text-3xl">
              É agricultor ou faz parte de uma comunidade tradicional?
            </h2>
            <p className="text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              Fale com nossa equipe técnica e jurídica pelo WhatsApp.
            </p>
            <a
              href={buildWhatsAppLink(
                "Olá! Sou agricultor(a) / integrante de comunidade tradicional e gostaria de orientação do IBRADA.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-2 h-11 bg-accent px-6 text-sm font-medium text-accent-foreground hover:bg-accent/90",
              )}
            >
              Pedir orientação
            </a>
          </div>
        </section>
      </section>

      {/* Botão Flutuante WhatsApp */}
      <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
        <a
          href={buildWhatsAppLink(
            "Olá! Gostaria de saber mais sobre a atuação do IBRADA.",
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
