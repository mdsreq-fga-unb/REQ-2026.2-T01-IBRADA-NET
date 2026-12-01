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
      "CAR",
      "Planos de uso e manejo",
    ],
    imagemUrl: "/equipe_login.jpg",
    imagemAlt:
      "Agricultores familiares exibindo colheita agroecológica em propriedade regularizada",
  },
  {
    id: "agroecologia",
    titulo: "Oficinas Educativas",
    descricao:
      "Oficinas de educação ambiental e patrimonial na rede de trilhas do Distrito Federal",
    tags: [],
    imagemUrl:
      "/oficina.jpg",
    imagemAlt:
      "Produtora local apresentando artesanato e produtos da sociobiodiversidade",
  },
  {
    id: "ecoturismo",
    titulo: "A Escola Vai a Fazenda",
    descricao:
      "Projeto de educação, cultura e meio ambiente em parceria com a comunidade, um caminho para superação dos desafios de jovens e famílias da periferia e zona rural do Distrito Federal",
    tags: [],
    imagemUrl: "/escola_vai_fazenda.jpg",
    imagemAlt:
      "Crianças e educadores em atividade de educação ambiental na mata pelo projeto A Escola Vai a Fazenda",
  },
];

export default function QuemSomosPage() {
  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow="Atuação & Projetos"
        title="O Brasil é grande,
nosso trabalho também"
        description="Da Amazônia ao Pampa, todos os biomas têm uma capacidade de suporte das atividades neles desenvolvidas. Desenvolvimento sustentável é respeitar esses limites. Nossa equipe multidisciplinar sabe como fazer isso."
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
