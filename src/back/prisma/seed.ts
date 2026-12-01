import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { createMariaDbAdapter } from '../src/prisma/mariadb-adapter.js';

// Seed idempotente: pode rodar várias vezes sem duplicar registros.
// Os projetos, oportunidades, experiências, usuários, reservas, parcerias e triagens abaixo são
// DADOS DE DEMONSTRAÇÃO para testes;
// troque pelos projetos reais do instituto quando existirem.

const CATEGORIAS_INICIAIS = [
  // De acordo com o documento do dia 15/11/2026 fornecido pelo presidente do IBRADA
  // 1. Perfil e Vínculo Comunitário
  'Estudante de Ensino Médio',
  'Estudante Universitário / Graduação',
  'Pós-graduando / Pesquisador',
  'Profissional / Consultor Técnico',
  'Agricultor(a) Familiar',
  'Morador(a) de Comunidade Rural ou Periferia',
  'Indígena',
  'Quilombola',
  'Comunidade Tradicional / Extrativista',
  'Guia ou Condutor(a) de Turismo',
  'Praticante de Trilhas / Ecoturista',

  // 2. Áreas de Projeto (Alinhadas ao IBRADA)
  // Regularização Fundiária e Geoprocessamento
  'Geoprocessamento / SIG / Mapeamento',
  'Regularização Fundiária e Ambiental (CAR)',
  'Topografia e Memorial Descritivo',
  'Direito Ambiental e Agrário',
  // Ecoturismo e Gestão de Áreas Protegidas
  'Ecoturismo e Trilhas',
  'Turismo de Base Comunitária (TBC)',
  'Venda e Operação de Pacotes Turísticos',
  'Unidades de Conservação (UC) e RPPN',
  'Plano de Manejo e Plano Diretor de UC',
  'Governança do Turismo',
  // Agroecologia e Recuperação Ambiental
  'Agroecologia e Produção Orgânica',
  'Sistemas Agroflorestais (SAFs)',
  'Reflorestamento e Recuperação de Áreas Degradadas (PRAD)',
  'Corredores Ecológicos',
  'Assistência Técnica e Extensão Rural (ATER)',
  // Mobilização Social e Educação
  'Inclusão Socioprodutiva',
  'Mobilização e Organização Comunitária',
  'Educação Ambiental e Patrimonial',
  'Oficinas Educativas e Culturais',

  // 3. Habilidades Práticas e Apoio Operacional
  'Conhecimento Local / Mateiro(a)',
  'Primeiros Socorros em Áreas Remotas',
  'Manejo de Viveiros e Sementes',
  'Comunicação, Fotografia e Documentário',
  'Captação de Recursos e Elaboração de Projetos',
  'Vendas e Atendimento ao Cliente',
  'Logística e Apoio em Campo',
];

const PROJETOS = [
  {
    title: 'Restauração de Nascentes no Cerrado',
    description:
      'Recuperação de nascentes e áreas degradadas com plantio de espécies nativas e mobilização das comunidades do entorno.',
    startDate: '2026-12-01',
    endDate: '2027-06-30',
  },
  {
    title: 'Agroecologia e Quintais Produtivos',
    description:
      'Apoio a famílias agricultoras com oficinas, assistência técnica e troca de saberes sobre produção agroecológica.',
    startDate: '2026-12-01',
    endDate: '2027-12-31',
  },
  {
    title: 'Ecoturismo de Base Comunitária',
    description:
      'Estruturação de roteiros conduzidos por comunidades locais, com formação de monitores e gestão responsável das trilhas.',
    startDate: '2027-01-15',
    endDate: null,
  },
];

type CriterioSeed = {
  exigeExperiencia?: boolean;
  educacaoMinima?: 'FUNDAMENTAL' | 'MEDIO' | 'GRADUACAO' | 'POS_GRADUACAO' | 'MESTRADO' | 'DOUTORADO';
  habilidadesExigidas?: string[];
};

const OPORTUNIDADES: Array<{
  title: string;
  projeto: string;
  categoria: string;
  description: string;
  atividades: string;
  duracao: string;
  disponibilidade: string;
  habilidades: string[];
  localAtuacao: string;
  isOpen: boolean;
  criterios?: CriterioSeed;
}> = [
  {
    title: 'Monitor(a) de Trilhas Ecológicas',
    projeto: 'Ecoturismo de Base Comunitária',
    categoria: 'Ecoturismo e Trilhas',
    description: 'Apoio à condução de grupos nas trilhas e à recepção de visitantes.',
    atividades: 'Acompanhar grupos nas trilhas\nApresentar a fauna e a flora local\nApoiar a recepção dos visitantes',
    duracao: '3 meses',
    disponibilidade: 'Finais de semana',
    habilidades: ['Condução de grupos', 'Primeiros socorros'],
    localAtuacao: 'Presencial, a combinar com a equipe',
    isOpen: true,
    criterios: { exigeExperiencia: true, educacaoMinima: 'MEDIO', habilidadesExigidas: ['Primeiros socorros'] },
  },
  {
    title: 'Apoio na Captação de Recursos',
    projeto: 'Restauração de Nascentes no Cerrado',
    categoria: 'Captação de Recursos e Elaboração de Projetos',
    description: 'Pesquisa de editais e apoio à escrita de propostas de financiamento.',
    atividades: 'Pesquisar editais abertos\nApoiar a escrita de propostas\nOrganizar a documentação exigida',
    duracao: '2 meses',
    disponibilidade: 'Meio período, remoto',
    habilidades: ['Escrita de projetos', 'Pesquisa de editais'],
    localAtuacao: 'Remoto',
    isOpen: true,
    criterios: { educacaoMinima: 'GRADUACAO' },
  },
  {
    title: 'Oficinas de Agroecologia',
    projeto: 'Agroecologia e Quintais Produtivos',
    categoria: 'Agroecologia e Produção Orgânica',
    description: 'Apoio às oficinas práticas com famílias agricultoras.',
    atividades: 'Preparar o material das oficinas\nApoiar a condução das atividades práticas\nRegistrar a participação das famílias',
    duracao: '6 meses',
    disponibilidade: 'Sábados pela manhã',
    habilidades: ['Agricultura familiar', 'Educação ambiental'],
    localAtuacao: 'Presencial, comunidades parceiras',
    isOpen: true,
  },
  {
    title: 'Apoio Jurídico em Regularização Fundiária',
    projeto: 'Restauração de Nascentes no Cerrado',
    categoria: 'Direito Ambiental e Agrário',
    description: 'Apoio à análise de documentos e à elaboração de peças em processos de regularização.',
    atividades: 'Analisar documentos fundiários\nRedigir minutas e pareceres simples\nApoiar o atendimento às comunidades',
    duracao: '4 meses',
    disponibilidade: 'Remoto, 6 horas por semana',
    habilidades: ['Direito ambiental', 'Redação jurídica'],
    localAtuacao: 'Remoto',
    isOpen: true,
    criterios: { exigeExperiencia: false, educacaoMinima: 'GRADUACAO', habilidadesExigidas: ['Direito ambiental'] },
  },
  {
    // Fechada: serve para testar o bloqueio da candidatura e o botão "Retomar" do gestor.
    title: 'Mutirão de Plantio de Mudas',
    projeto: 'Restauração de Nascentes no Cerrado',
    categoria: 'Agroecologia e Produção Orgânica',
    description: 'Mutirão de plantio de mudas nativas em áreas de nascente.',
    atividades: 'Preparar as covas\nPlantar e irrigar as mudas',
    duracao: '1 dia',
    disponibilidade: 'Um sábado, dia inteiro',
    habilidades: ['Trabalho em equipe'],
    localAtuacao: 'Presencial',
    isOpen: false,
  },
];

// Só fora de produção. Senha de desenvolvimento, nunca use em ambiente real.
const SENHA_TESTE = 'Teste@123';

// O gestor NÃO é criado aqui: ele vem de GESTOR_EMAIL/GESTOR_PASSWORD no startup (user.service.ts).

type Perfil = {
  bio: string;
  outros: string;
  educacaoNivel: 'FUNDAMENTAL' | 'MEDIO' | 'GRADUACAO' | 'POS_GRADUACAO' | 'MESTRADO' | 'DOUTORADO';
  educacaoCompletude: 'COMPLETO' | 'EM_ANDAMENTO' | 'INCOMPLETO';
  interesses: string[];
};
type StatusCandidaturaSeed = 'INSCRITO' | 'EM_ANALISE' | 'ENTREVISTA' | 'APROVADO' | 'REJEITADO';
type CandidaturaSeed = {
  oportunidade: string;
  experienciaNaArea: boolean;
  status: StatusCandidaturaSeed;
  mensagem?: string;
};

const USUARIOS_TESTE: Array<{
  name: string;
  email: string;
  role: 'CLIENTE' | 'VOLUNTARIO';
  cidade: string;
  estado: string;
  perfil?: Perfil;
  candidaturas?: CandidaturaSeed[];
}> = [
  {
    name: 'Cliente Teste',
    email: 'cliente@exemplo.com',
    role: 'CLIENTE',
    cidade: 'Brasília',
    estado: 'DF',
  },
  {
    name: 'Voluntária Teste',
    email: 'voluntario1@exemplo.com',
    role: 'VOLUNTARIO',
    cidade: 'Planaltina',
    estado: 'DF',
    perfil: {
      bio: 'Disponível aos finais de semana. Tenho experiência com educação ambiental.',
      outros: 'Primeiros socorros, Educação ambiental',
      educacaoNivel: 'GRADUACAO',
      educacaoCompletude: 'COMPLETO',
      interesses: ['Ecoturismo e Trilhas', 'Agroecologia e Produção Orgânica', 'Primeiros Socorros em Áreas Remotas'],
    },
    candidaturas: [
      // Atende todos os critérios da vaga (experiência, ensino médio, primeiros socorros).
      {
        oportunidade: 'Monitor(a) de Trilhas Ecológicas',
        experienciaNaArea: true,
        status: 'ENTREVISTA',
        mensagem: 'Já conduzi grupos escolares em trilhas no Cerrado.',
      },
      { oportunidade: 'Oficinas de Agroecologia', experienciaNaArea: false, status: 'APROVADO' },
    ],
  },
  {
    name: 'Voluntário em Formação',
    email: 'voluntario2@exemplo.com',
    role: 'VOLUNTARIO',
    cidade: 'Formosa',
    estado: 'GO',
    perfil: {
      bio: 'Estudante, disponível à noite e aos sábados.',
      outros: 'Pesquisa de editais',
      educacaoNivel: 'MEDIO',
      educacaoCompletude: 'EM_ANDAMENTO',
      interesses: ['Captação de Recursos e Elaboração de Projetos', 'Estudante de Ensino Médio'],
    },
    candidaturas: [
      // Não atende os critérios (sem experiência e sem primeiros socorros): fica para o gestor recusar.
      { oportunidade: 'Monitor(a) de Trilhas Ecológicas', experienciaNaArea: false, status: 'REJEITADO' },
      // Educação abaixo do mínimo (GRADUACAO), ainda na primeira etapa.
      { oportunidade: 'Apoio na Captação de Recursos', experienciaNaArea: false, status: 'INSCRITO' },
    ],
  },
  {
    name: 'Voluntária Jurídica',
    email: 'voluntario3@exemplo.com',
    role: 'VOLUNTARIO',
    cidade: 'Brasília',
    estado: 'DF',
    perfil: {
      bio: 'Advogada, atuo com direito ambiental e agrário. Disponível remotamente.',
      outros: 'Direito ambiental, Redação jurídica',
      educacaoNivel: 'POS_GRADUACAO',
      educacaoCompletude: 'COMPLETO',
      interesses: ['Direito Ambiental e Agrário', 'Regularização Fundiária e Ambiental (CAR)'],
    },
    candidaturas: [
      {
        oportunidade: 'Apoio Jurídico em Regularização Fundiária',
        experienciaNaArea: true,
        status: 'EM_ANALISE',
        mensagem: 'Trabalho com CAR e regularização de áreas rurais há 4 anos.',
      },
      { oportunidade: 'Apoio na Captação de Recursos', experienciaNaArea: true, status: 'INSCRITO' },
    ],
  },
];

// Fotos do próprio IBRADA servidas pelo front (src/front/public). O DTO de experiência exige
// link http(s), então a URL é montada com a origem do front (primeira de FRONTEND_URL).
const FOTOS_FRONT = {
  oficina: 'oficina.jpg',
  escola: 'escola_vai_fazenda.jpg',
  equipe: 'equipe_login.jpg',
};

type ExperienciaSeed = {
  slug: string;
  title: string;
  description: string;
  itinerary: string;
  price: string;
  capacity: number;
  isAvailable: boolean;
  diasAteInicio: number;
  duracaoHoras: number;
  location: string;
  community: string;
  biome: 'Cerrado' | 'Amazônia' | 'Caatinga' | 'Mata Atlântica' | 'Pantanal' | 'Pampa';
  difficulty: 'LEVE' | 'MODERADA' | 'INTENSA';
  meetingPoint: string;
  meetingTime: string;
  includedItems: string[];
  rules: string[];
  clothingTips: string[];
  communityImpact: string;
  guideName: string | null;
  guideRole: string | null;
  maxPerBooking: number;
  fotos: Array<keyof typeof FOTOS_FRONT>;
};

const EXPERIENCIAS_DEMONSTRACAO: ExperienciaSeed[] = [
  {
    slug: 'trilha-das-nascentes-do-cerrado',
    title: 'Trilha das Nascentes do Cerrado',
    description:
      'Experiência de demonstração. Caminhada guiada em Planaltina/DF para observar veredas e conhecer iniciativas de recuperação de nascentes.',
    itinerary:
      '08h00 – Recepção e orientações\n09h00 – Caminhada pelas veredas\n12h00 – Pausa para almoço\n16h00 – Encerramento',
    price: '95.00',
    capacity: 15,
    isAvailable: true,
    diasAteInicio: 14,
    duracaoHoras: 8,
    location: 'Planaltina/DF',
    community: 'Agricultores familiares do Núcleo Rural Pipiripau',
    biome: 'Cerrado',
    difficulty: 'LEVE',
    meetingPoint: 'Sede do IBRADA em Planaltina/DF',
    meetingTime: '07h30',
    includedItems: ['Condução por guia local', 'Almoço com produtos da agricultura familiar', 'Seguro de acidentes pessoais'],
    rules: ['Não sair da trilha demarcada', 'Não coletar plantas, sementes ou animais', 'Levar todo o lixo de volta'],
    clothingTips: ['Calçado fechado com solado firme', 'Chapéu ou boné', 'Protetor solar e repelente', 'Garrafa de água reutilizável'],
    communityImpact: 'Parte do valor financia o viveiro de mudas usado na recuperação das nascentes da região.',
    guideName: 'Guia local do Pipiripau',
    guideRole: 'Condutor(a) de turismo',
    maxPerBooking: 6,
    fotos: ['escola', 'oficina'],
  },
  {
    slug: 'vivencia-de-saberes-quilombolas',
    title: 'Pacote Vivência de Saberes Quilombolas',
    description:
      'Experiência de demonstração. Roteiro de dois dias em Cavalcante/GO, com atividades culturais, oficina de artesanato e caminhada leve.',
    itinerary: 'Dia 1 – Chegada, roda de conversa e oficina de artesanato\nDia 2 – Caminhada guiada e encerramento',
    price: '320.00',
    capacity: 8,
    isAvailable: true,
    diasAteInicio: 28,
    duracaoHoras: 32,
    location: 'Cavalcante/GO',
    community: 'Comunidade quilombola Kalunga',
    biome: 'Cerrado',
    difficulty: 'MODERADA',
    meetingPoint: 'Centro de Atendimento ao Turista de Cavalcante/GO',
    meetingTime: '08h00',
    includedItems: ['Hospedagem em casa de família (1 noite)', 'Refeições do roteiro', 'Oficina de artesanato', 'Condução por guia da comunidade'],
    rules: ['Pedir autorização antes de fotografar moradores', 'Respeitar os espaços de uso da comunidade', 'Não deixar resíduos nas trilhas'],
    clothingTips: ['Roupas leves e confortáveis', 'Calçado fechado', 'Agasalho para a noite', 'Lanterna'],
    communityImpact: 'A maior parte do valor fica com as famílias anfitriãs e com a associação da comunidade.',
    guideName: 'Guia da comunidade Kalunga',
    guideRole: 'Condutor(a) quilombola',
    maxPerBooking: 4,
    fotos: ['oficina', 'equipe'],
  },
  {
    slug: 'rio-e-floresta-ribeirinha',
    title: 'Pacote Rio e Floresta Ribeirinha',
    description:
      'Experiência de demonstração. Roteiro de quatro dias em Novo Airão/AM, com navegação e caminhadas guiadas para conhecer a floresta amazônica.',
    itinerary:
      'Dia 1 – Recepção e orientações\nDia 2 – Navegação e observação da paisagem\nDia 3 – Caminhada guiada na floresta\nDia 4 – Retorno e encerramento',
    price: '790.00',
    capacity: 12,
    isAvailable: true,
    diasAteInicio: 42,
    duracaoHoras: 80,
    location: 'Novo Airão/AM',
    community: 'Comunidades ribeirinhas do Rio Negro',
    biome: 'Amazônia',
    difficulty: 'INTENSA',
    meetingPoint: 'Porto de Novo Airão/AM',
    meetingTime: '07h00',
    includedItems: ['Transporte fluvial', 'Hospedagem em pousada comunitária (3 noites)', 'Todas as refeições', 'Coletes salva-vidas'],
    rules: ['Usar colete salva-vidas durante a navegação', 'Não alimentar animais silvestres', 'Seguir sempre as orientações do guia'],
    clothingTips: ['Roupas de secagem rápida', 'Capa de chuva', 'Repelente', 'Calçado que possa molhar'],
    communityImpact: 'O valor remunera barqueiros, cozinheiras e guias das comunidades ribeirinhas.',
    guideName: null,
    guideRole: null,
    maxPerBooking: 6,
    fotos: ['equipe'],
  },
  {
    // Indisponível: serve para testar a US12 (gestor liga/desliga a oferta) e o catálogo filtrando.
    slug: 'oficina-de-sementes-crioulas',
    title: 'Oficina de Sementes Crioulas',
    description:
      'Experiência de demonstração. Manhã em uma propriedade agroecológica em Formosa/GO, com troca de sementes e visita ao viveiro.',
    itinerary: '08h00 – Recepção\n08h30 – Visita ao viveiro\n10h00 – Oficina de troca de sementes\n12h00 – Encerramento',
    price: '60.00',
    capacity: 20,
    isAvailable: false,
    diasAteInicio: 21,
    duracaoHoras: 4,
    location: 'Formosa/GO',
    community: 'Agricultores familiares de Formosa',
    biome: 'Cerrado',
    difficulty: 'LEVE',
    meetingPoint: 'Feira do produtor de Formosa/GO',
    meetingTime: '07h45',
    includedItems: ['Kit de sementes', 'Lanche da agricultura familiar'],
    rules: ['Não retirar mudas do viveiro sem orientação'],
    clothingTips: ['Chapéu', 'Calçado fechado'],
    communityImpact: 'O valor apoia o banco comunitário de sementes.',
    guideName: null,
    guideRole: null,
    maxPerBooking: 6,
    fotos: ['oficina'],
  },
];

// Reservas do Cliente Teste. Os IDs do gateway têm prefixo SEED_ (não existem no PagBank).
const RESERVAS_DEMONSTRACAO = [
  {
    chave: 'SEED_RESERVA_CONFIRMADA',
    experiencia: 'trilha-das-nascentes-do-cerrado',
    seats: 2,
    status: 'CONFIRMED' as const,
    pagamento: { status: 'PAID' as const, installments: 1, percentualEstorno: undefined as number | undefined },
  },
  {
    // Cancelada fora do prazo de 7 dias: estorno de 90% e retenção de 10%.
    chave: 'SEED_RESERVA_CANCELADA',
    experiencia: 'vivencia-de-saberes-quilombolas',
    seats: 1,
    status: 'CANCELED' as const,
    pagamento: { status: 'REFUNDED' as const, installments: 2, percentualEstorno: 0.9 },
  },
];

const PEDIDOS_PARCERIA = [
  {
    organization: 'Cooperativa Cerrado Vivo',
    cnpj: '12.345.678/0001-90',
    contactName: 'Responsável pela Cooperativa',
    contactEmail: 'contato@cerradovivo.exemplo.com',
    contactPhone: '61988887777',
    proposal: 'Pedido de demonstração. Doação de mudas nativas para o projeto de restauração de nascentes.',
    tipoApoio: 'doacao',
    status: 'RECEIVED' as const,
  },
  {
    organization: 'Agência Trilhas do Planalto',
    cnpj: null,
    contactName: 'Comercial da Agência',
    contactEmail: 'comercial@trilhasdoplanalto.exemplo.com',
    contactPhone: null,
    proposal: 'Pedido de demonstração. Patrocínio da formação de monitores de trilha nas comunidades.',
    tipoApoio: 'patrocinio',
    status: 'IN_ANALYSIS' as const,
  },
  {
    organization: 'Universidade Parceira',
    cnpj: null,
    contactName: 'Coordenação de Extensão',
    contactEmail: 'extensao@universidade.exemplo.com',
    contactPhone: '6133334444',
    proposal: 'Pedido de demonstração. Acordo institucional para estágios em geoprocessamento e regularização fundiária.',
    tipoApoio: 'institucional',
    status: 'ACCEPTED' as const,
  },
];

// Registros de triagem no mesmo formato que o TriagemService grava.
const TRIAGENS_DEMONSTRACAO = [
  { perfil: 'ecoturismo', departamento: 'Ecoturismo', tipoSolicitacao: 'disponiveis', escolha: undefined },
  {
    perfil: 'apoio',
    departamento: 'Apoio técnico e regularização fundiária',
    tipoSolicitacao: 'regularizacao',
    escolha: undefined,
  },
  { perfil: 'voluntariado', departamento: 'Voluntariado', tipoSolicitacao: 'duvidas', escolha: undefined },
];

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL não está definida para executar o seed.');
  }

  const adapter = createMariaDbAdapter(url);
  const prisma = new PrismaClient({ adapter });

  try {
    // 1. Categorias
    for (const nome of CATEGORIAS_INICIAIS) {
      await prisma.categoria.upsert({ where: { nome }, update: {}, create: { nome } });
    }
    console.log(`Categorias: ${CATEGORIAS_INICIAIS.length} verificadas/criadas.`);

    const categorias = new Map(
      (await prisma.categoria.findMany()).map((c) => [c.nome, c.id] as const),
    );
    const idCategoria = (nome: string) => {
      const id = categorias.get(nome);
      if (!id) throw new Error(`Categoria não encontrada no seed: ${nome}`);
      return id;
    };

    // 2. Projetos (sem campo único: confere pelo título antes de criar)
    const projetos = new Map<string, string>();
    let projetosCriados = 0;
    for (const p of PROJETOS) {
      let projeto = await prisma.projeto.findFirst({ where: { title: p.title } });
      if (!projeto) {
        projeto = await prisma.projeto.create({
          data: {
            title: p.title,
            description: p.description,
            startDate: p.startDate ? new Date(p.startDate) : null,
            endDate: p.endDate ? new Date(p.endDate) : null,
          },
        });
        projetosCriados++;
      }
      projetos.set(p.title, projeto.id);
    }
    console.log(`Projetos: ${projetosCriados} criado(s), ${PROJETOS.length - projetosCriados} já existiam.`);

    // 3. Oportunidades (com critérios do funil)
    const oportunidades = new Map<string, string>();
    let oportunidadesCriadas = 0;
    for (const o of OPORTUNIDADES) {
      let oportunidade = await prisma.oportunidade.findFirst({ where: { title: o.title } });
      if (!oportunidade) {
        const projetoId = projetos.get(o.projeto);
        if (!projetoId) throw new Error(`Projeto não encontrado no seed: ${o.projeto}`);
        oportunidade = await prisma.oportunidade.create({
          data: {
            title: o.title,
            description: o.description,
            atividades: o.atividades,
            duracao: o.duracao,
            disponibilidade: o.disponibilidade,
            habilidades: JSON.stringify(o.habilidades),
            localAtuacao: o.localAtuacao,
            isOpen: o.isOpen,
            projetoId,
            categoriaId: idCategoria(o.categoria),
            ...(o.criterios && {
              criteriosFunil: {
                create: {
                  exigeExperiencia: o.criterios.exigeExperiencia ?? false,
                  educacaoMinima: o.criterios.educacaoMinima ?? null,
                  habilidadesExigidas: o.criterios.habilidadesExigidas?.length
                    ? JSON.stringify(o.criterios.habilidadesExigidas)
                    : null,
                },
              },
            }),
          },
        });
        oportunidadesCriadas++;
      }
      oportunidades.set(o.title, oportunidade.id);
    }
    console.log(
      `Oportunidades: ${oportunidadesCriadas} criada(s), ${OPORTUNIDADES.length - oportunidadesCriadas} já existiam.`,
    );

    // Daqui para baixo tudo é demonstração e fica restrito ao ambiente de desenvolvimento.
    if (process.env.NODE_ENV === 'production') {
      console.log('Dados de demonstração ignorados (NODE_ENV=production).');
      return;
    }

    // 4. Experiências (upsert pelo slug; o update mantém vagas, datas e o que o gestor já editou de preço)
    const origemFront = (process.env.FRONTEND_URL ?? 'http://localhost:3000').split(',')[0].trim().replace(/\/$/, '');
    const inicio = new Date();
    inicio.setUTCHours(11, 0, 0, 0);
    const experiencias = new Map<string, { id: string; price: string }>();
    for (const { diasAteInicio, duracaoHoras, fotos, ...e } of EXPERIENCIAS_DEMONSTRACAO) {
      const startsAt = new Date(inicio);
      startsAt.setUTCDate(startsAt.getUTCDate() + diasAteInicio);
      const endsAt = new Date(startsAt);
      endsAt.setUTCHours(endsAt.getUTCHours() + duracaoHoras);

      const detalhes = {
        location: e.location,
        community: e.community,
        biome: e.biome,
        difficulty: e.difficulty,
        meetingPoint: e.meetingPoint,
        meetingTime: e.meetingTime,
        includedItems: e.includedItems,
        rules: e.rules,
        clothingTips: e.clothingTips,
        communityImpact: e.communityImpact,
        guideName: e.guideName,
        guideRole: e.guideRole,
        maxPerBooking: e.maxPerBooking,
      };

      const experiencia = await prisma.experiencia.upsert({
        where: { slug: e.slug },
        // Bancos com o seed antigo: completa os campos do catálogo (US02/US03) sem mexer em vagas e datas.
        update: detalhes,
        create: {
          slug: e.slug,
          title: e.title,
          description: e.description,
          itinerary: e.itinerary,
          price: e.price,
          capacity: e.capacity,
          availableSeats: e.capacity,
          isAvailable: e.isAvailable,
          startsAt,
          endsAt,
          ...detalhes,
        },
      });
      experiencias.set(e.slug, { id: experiencia.id, price: String(experiencia.price) });

      // Mídias (US11): só cria se o pacote ainda não tiver nenhuma.
      const totalMidias = await prisma.midiaExperiencia.count({ where: { experienciaId: experiencia.id } });
      if (totalMidias === 0) {
        await prisma.midiaExperiencia.createMany({
          data: fotos.map((foto, ordem) => ({
            experienciaId: experiencia.id,
            tipo: 'FOTO' as const,
            url: `${origemFront}/${FOTOS_FRONT[foto]}`,
            ordem,
          })),
        });
      }
    }
    console.log(`Experiências de demonstração: ${EXPERIENCIAS_DEMONSTRACAO.length} verificadas/criadas (com mídias).`);

    // 5. Usuários de teste, perfis de voluntário e candidaturas em etapas diferentes do funil (US18)
    const passwordHash = await bcrypt.hash(SENHA_TESTE, 10);
    const usuarios = new Map<string, string>();
    let usuariosCriados = 0;
    for (const u of USUARIOS_TESTE) {
      let user = await prisma.user.findUnique({ where: { email: u.email } });
      if (!user) {
        user = await prisma.user.create({
          data: {
            name: u.name,
            email: u.email,
            passwordHash,
            phone: '61999999999',
            dataNascimento: new Date('1998-05-20'),
            cidade: u.cidade,
            estado: u.estado,
            role: u.role,
            consents: { create: { termVersion: 'seed' } },
            ...(u.perfil && {
              perfilVoluntario: {
                create: {
                  bio: u.perfil.bio,
                  outros: u.perfil.outros,
                  educacaoNivel: u.perfil.educacaoNivel,
                  educacaoCompletude: u.perfil.educacaoCompletude,
                  interesses: {
                    create: u.perfil.interesses.map((nome) => ({
                      categoria: { connect: { id: idCategoria(nome) } },
                    })),
                  },
                },
              },
            }),
          },
        });
        usuariosCriados++;
      }
      usuarios.set(u.email, user.id);

      if (u.candidaturas) {
        const perfil = await prisma.perfilVoluntario.findUnique({ where: { userId: user.id } });
        if (perfil) {
          for (const c of u.candidaturas) {
            const oportunidadeId = oportunidades.get(c.oportunidade);
            if (!oportunidadeId) throw new Error(`Oportunidade não encontrada no seed: ${c.oportunidade}`);
            // update vazio: não desfaz o andamento que o gestor já deu no funil.
            await prisma.candidatura.upsert({
              where: { perfilId_oportunidadeId: { perfilId: perfil.id, oportunidadeId } },
              update: {},
              create: {
                perfilId: perfil.id,
                oportunidadeId,
                experienciaNaArea: c.experienciaNaArea,
                status: c.status,
                mensagem: c.mensagem ?? null,
              },
            });
          }
        }
      }
    }
    console.log(
      `Usuários de teste: ${usuariosCriados} criado(s) (senha de desenvolvimento: ${SENHA_TESTE}).`,
    );

    // 6. Reservas e pagamentos do Cliente Teste (US08–US10 e cancelamento com estorno)
    const clienteId = usuarios.get('cliente@exemplo.com');
    let reservasCriadas = 0;
    if (clienteId) {
      for (const r of RESERVAS_DEMONSTRACAO) {
        const existe = await prisma.payment.findUnique({ where: { externalId: r.chave } });
        if (existe) continue;

        const experiencia = experiencias.get(r.experiencia);
        if (!experiencia) throw new Error(`Experiência não encontrada no seed: ${r.experiencia}`);
        const totalCents = Math.round(Number(experiencia.price) * 100) * r.seats;
        const total = (totalCents / 100).toFixed(2);
        const agora = new Date();
        const pagoEm = new Date(agora.getTime() - 10 * 24 * 60 * 60 * 1000); // há 10 dias

        await prisma.$transaction(async (tx) => {
          await tx.booking.create({
            data: {
              userId: clienteId,
              experienceId: experiencia.id,
              seats: r.seats,
              totalAmount: total,
              status: r.status,
              expiresAt: new Date(pagoEm.getTime() + 30 * 60 * 1000),
              createdAt: pagoEm,
              checkoutConfirmedAt: pagoEm,
              payments: {
                create: {
                  amount: total,
                  method: 'CHECKOUT_PAGBANK',
                  status: r.pagamento.status,
                  externalId: r.chave,
                  checkoutId: `${r.chave}_CHEC`,
                  chargeId: `${r.chave}_CHAR`,
                  installments: r.pagamento.installments,
                  paidAt: pagoEm,
                  ...(r.pagamento.percentualEstorno !== undefined && {
                    refundedAmount: ((totalCents * r.pagamento.percentualEstorno) / 100).toFixed(2),
                    retainedAmount: ((totalCents * (1 - r.pagamento.percentualEstorno)) / 100).toFixed(2),
                    refundedAt: agora,
                  }),
                },
              },
            },
          });
          // Só reserva confirmada ocupa vaga; a cancelada já devolveu.
          if (r.status === 'CONFIRMED') {
            await tx.experiencia.update({
              where: { id: experiencia.id },
              data: { availableSeats: { decrement: r.seats } },
            });
          }
        });
        reservasCriadas++;
      }
    }
    console.log(`Reservas de demonstração: ${reservasCriadas} criada(s).`);

    // 7. Pedidos de parceria (confere pelo e-mail de contato)
    let parceriasCriadas = 0;
    for (const p of PEDIDOS_PARCERIA) {
      const existe = await prisma.pedidoParceria.findFirst({ where: { contactEmail: p.contactEmail } });
      if (!existe) {
        await prisma.pedidoParceria.create({ data: p });
        parceriasCriadas++;
      }
    }
    console.log(`Pedidos de parceria: ${parceriasCriadas} criado(s).`);

    // 8. Triagens (sem campo único: só cria se a tabela estiver vazia)
    if ((await prisma.triagem.count()) === 0) {
      await prisma.triagem.createMany({
        data: TRIAGENS_DEMONSTRACAO.map(({ perfil, departamento, tipoSolicitacao, escolha }) => ({
          perfil,
          departamento,
          tipoSolicitacao,
          respostas: { tipoSolicitacao, ...(escolha === undefined ? {} : { escolha }) },
        })),
      });
      console.log(`Triagens de demonstração: ${TRIAGENS_DEMONSTRACAO.length} criada(s).`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('Erro ao executar seed:', err);
  process.exit(1);
});
