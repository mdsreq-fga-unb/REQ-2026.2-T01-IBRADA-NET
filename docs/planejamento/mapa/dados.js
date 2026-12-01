/* Fonte vigente das histórias do MVP, conferida com a main em 01/12/2026. */
window.MAPA_DATA = {
 "oe": {
  "OE1": {
   "curto": "Comunicação e relacionamento",
   "texto": "Otimizar e centralizar o fluxo de comunicação, atendimento e relacionamento com os diferentes públicos."
  },
  "OE2": {
   "curto": "Captação e conversão",
   "texto": "Estruturar processos de captação e conversão de interessados em clientes, apoiadores e parceiros."
  },
  "OE3": {
   "curto": "Recrutamento de voluntários",
   "texto": "Estruturar o processo de recrutamento, seleção e engajamento de voluntários."
  }
 },
 "oeOrder": [
  "OE1",
  "OE2",
  "OE3"
 ],
 "temas": {
  "T01": {
   "nome": "Atendimento e Triagem",
   "oe": "OE1"
  },
  "T04": {
   "nome": "Parcerias Institucionais",
   "oe": "OE1"
  },
  "T02": {
   "nome": "Ecoturismo e Reservas",
   "oe": "OE2"
  },
  "T03": {
   "nome": "Voluntariado",
   "oe": "OE3"
  }
 },
 "temaOrder": [
  "T01",
  "T04",
  "T02",
  "T03"
 ],
 "cp": {
  "CP2": {
   "nome": "Canal Unificado de Atendimento e Triagem",
   "oe": "OE1"
  },
  "CP3": {
   "nome": "Módulo Transacional de Ecoturismo",
   "oe": "OE2"
  },
  "CP4": {
   "nome": "Gestão do Ciclo de Voluntariado",
   "oe": "OE3"
  },
  "CP6": {
   "nome": "Gestão de Solicitações de Parcerias",
   "oe": "OE1"
  }
 },
 "epicos": {
  "EP01": {
   "nome": "Triagem e direcionamento",
   "tema": "T01",
   "cp": "CP2",
   "rn": [
    "RN01",
    "RN09"
   ],
   "rnf": [
    "RNF01",
    "RNF07",
    "RNF09"
   ]
  },
  "EP09": {
   "nome": "Solicitação e análise de parcerias",
   "tema": "T04",
   "cp": "CP6",
   "rn": [],
   "rnf": [
    "RNF01",
    "RNF04",
    "RNF07",
    "RNF08"
   ]
  },
  "EP02": {
   "nome": "Descoberta de pacotes",
   "tema": "T02",
   "cp": "CP3",
   "rn": [],
   "rnf": [
    "RNF01",
    "RNF03",
    "RNF07"
   ]
  },
  "EP04": {
   "nome": "Reserva e pagamento",
   "tema": "T02",
   "cp": "CP3",
   "rn": [
    "RN03",
    "RN06",
    "RN07",
    "RN08"
   ],
   "rnf": [
    "RNF01",
    "RNF02",
    "RNF04",
    "RNF05",
    "RNF08"
   ]
  },
  "EP05": {
   "nome": "Gestão de pacotes",
   "tema": "T02",
   "cp": "CP3",
   "rn": [],
   "rnf": [
    "RNF04"
   ]
  },
  "EP03": {
   "nome": "Conta do cliente",
   "tema": "T02",
   "cp": "CP3",
   "rn": [
    "RN02"
   ],
   "rnf": [
    "RNF01",
    "RNF04",
    "RNF08"
   ]
  },
  "EP06": {
   "nome": "Conta e perfil do voluntário",
   "tema": "T03",
   "cp": "CP4",
   "rn": [
    "RN02"
   ],
   "rnf": [
    "RNF01",
    "RNF04",
    "RNF08"
   ]
  },
  "EP07": {
   "nome": "Descoberta e candidatura",
   "tema": "T03",
   "cp": "CP4",
   "rn": [],
   "rnf": [
    "RNF01",
    "RNF04",
    "RNF07",
    "RNF08"
   ]
  },
  "EP08": {
   "nome": "Gestão de oportunidades e candidatos",
   "tema": "T03",
   "cp": "CP4",
   "rn": [
    "RN04"
   ],
   "rnf": [
    "RNF01",
    "RNF04",
    "RNF08"
   ]
  }
 },
 "epicoOrder": [
  "EP01",
  "EP09",
  "EP02",
  "EP04",
  "EP05",
  "EP03",
  "EP06",
  "EP07",
  "EP08"
 ],
 "rn": {
  "RN01": {
   "nome": "Redirecionar para atendimento via WhatsApp ou email",
   "desc": "Usuários devem ser redirecionados para o WhatsApp ou email do IBRADA após responder uma triagem, carregando uma mensagem automática correspondente às respostas fornecidas informando: A palavra-chave (Assunto), nome, número de telefone e município/estado de cada contato.",
   "rel": "CP2",
   "cps": [
    "CP2"
   ]
  },
  "RN02": {
   "nome": "Cadastro de email de usuário",
   "desc": "Cada email registrado pode ter apenas um usuário vinculado a ele.",
   "rel": "CP3",
   "cps": [
    "CP3",
    "CP4"
   ]
  },
  "RN03": {
   "nome": "Pagamento via gateway externo",
   "desc": "Os pagamentos realizados no produto deverão utilizar um gateway externo via API, exibindo o status do pagamento.",
   "rel": "CP3",
   "cps": [
    "CP3"
   ]
  },
  "RN04": {
   "nome": "Filtro de candidatos",
   "desc": "O sistema avalia automaticamente se cada candidatura atende aos critérios opcionais configurados pelo gestor no cadastro da oportunidade: experiência na área, escolaridade mínima e habilidades exigidas. Sem critérios configurados, todas as candidaturas atendem à triagem. Essa avaliação apenas apoia a análise do gestor, sem gerar classificação automática nem alterar etapas: candidaturas que não atendam aos critérios permanecem visíveis na etapa atual do funil, com os motivos exibidos em “Vaga e Triagem” ao revisar a candidatura; somente o gestor altera a etapa e decide manualmente o resultado da seleção.",
   "rel": "CP4",
   "cps": [
    "CP4"
   ]
  },
  "RN05": {
   "nome": "Notificações de oportunidades e projetos",
   "desc": "Notificações do sistema devem ser enviadas via email.",
   "rel": "CP5",
   "cps": [
    "CP5"
   ]
  },
  "RN06": {
   "nome": "Status da Reserva.",
   "desc": "A reserva deve ter o status 'Pendente' ao ser criada. Após o realizamento do pagamento, seu status deve ser definido como 'Confirmada'.",
   "rel": "CP3",
   "cps": [
    "CP3"
   ]
  },
  "RN07": {
   "nome": "Confirmação da Reserva.",
   "desc": "Reservas com status 'Pendente' devem ter seu status alterado para 'Cancelado' após 30 minutos de serem criadas. A reserva deve ser liberada, enquanto que o seu registro será mantido. Se a reserva tiver o status 'Confirmada' após a experição do prazo, seu status deve ser mantido.",
   "rel": "CP3",
   "cps": [
    "CP3"
   ]
  },
  "RN08": {
   "nome": "Alteração de Dados da Reserva.",
   "desc": "Usuários podem alterar os dados da reserva apenas quando seu status estiver como 'Pendente'.",
   "rel": "CP3",
   "cps": [
    "CP3"
   ]
  },
  "RN09": {
   "nome": "Dados da Triagem.",
   "desc": "A triagem deverá armazernar dados de indentificação (nome, telefone e município) e a palavra-chave/departamento (ecoturismo, voluntariado, patrocionadores/apoiadores, ATER (ass. tec. e extensão rural), regularização de imóveis rurais e projetos) para serem enviadas ao canal de comunicação do IBRADA, sendo obrigatório o preenchimento desses campos.",
   "rel": "CP2",
   "cps": [
    "CP2"
   ]
  }
 },
 "rnf": {
  "RNF01": {
   "nome": "Responsividade da interface",
   "desc": "A interface do sistema deve preservar a usabilidade e adaptar os componentes visuais para resoluções de desktops, laptops, tablets e dispositivos móveis (smartphones).",
   "classe": "Usabilidade",
   "rel": "Transversal (Todas as CPs)",
   "cps": [
    "CP1",
    "CP2",
    "CP3",
    "CP4",
    "CP5",
    "CP6"
   ]
  },
  "RNF02": {
   "nome": "Integridade transacional",
   "desc": "O sistema deve garantir transações ACID e impedir reservas concorrentes para a mesma vaga, evitando overbooking.",
   "classe": "Confiabilidade",
   "rel": "CP3",
   "cps": [
    "CP3"
   ]
  },
  "RNF03": {
   "nome": "Desempenho do catálogo",
   "desc": "As listagens de projetos e do catálogo de pacotes devem carregar em até 3 segundos, em pelo menos 95% das medições, com conexão de 15 Mbps ou mais e com até 50 usuários simultâneos.",
   "classe": "Performance",
   "rel": "CP1, CP3",
   "cps": [
    "CP1",
    "CP3"
   ]
  },
  "RNF04": {
   "nome": "Autenticação e autorização",
   "desc": "O sistema deve negar acesso por padrão a usuários não autenticados ou sem papel de Gestor e registrar em log do sistema as tentativas de acesso não autorizado às rotas de gerenciamento, com data/hora e rota acessada.",
   "classe": "Segurança",
   "rel": "Transversal (CP1, CP3, CP4, CP6)",
   "cps": [
    "CP1",
    "CP3",
    "CP4",
    "CP6"
   ]
  },
  "RNF05": {
   "nome": "Integração Externa",
   "desc": "O sistema deve receber as notificações de pagamento do provedor externo e atualizar o status da reserva correspondente, sem processá-las em duplicidade.",
   "classe": "(+Interfaces/Confiabilidade)",
   "rel": "CP3",
   "cps": [
    "CP3"
   ]
  },
  "RNF07": {
   "nome": "Disponibilidade do sistema",
   "desc": "A plataforma deve ter disponibilidade mínima de 98% nas áreas de acesso público, aferida por monitoramento externo com verificação a cada 5 minutos",
   "classe": "Confiabilidade",
   "rel": "Transversal (Todas as CPs)",
   "cps": [
    "CP1",
    "CP2",
    "CP3",
    "CP4",
    "CP5",
    "CP6"
   ]
  },
  "RNF08": {
   "nome": "Proteção de dados pessoais e credenciais (LGPD)",
   "desc": "O sistema deve proteger os dados pessoais de voluntários e clientes (como CPF e informações de contato), transmitindo-os exclusivamente por conexão criptografada (HTTPS/TLS), e armazenar senhas utilizando o hash, por meio de algoritmo adequado para senhas (bcrypt ou Argon2).",
   "classe": "Segurança",
   "rel": "CP3, CP4, CP6",
   "cps": [
    "CP3",
    "CP4",
    "CP6"
   ]
  },
  "RNF09": {
   "nome": "Usabilidade do formulário de triagem",
   "desc": "O formulário de triagem inicial deve poder ser concluído, sem criação de conta, por pelo menos 90% dos usuários com baixa familiaridade digital em teste de usabilidade com o protótipo, considerando concluído quando o usuário chega ao encaminhamento adequado sem ajuda externa.",
   "classe": "Usabilidade",
   "rel": "CP2",
   "cps": [
    "CP2"
   ]
  }
 },
 "us": [
  {
   "id": "US01",
   "nome": "Realizar triagem",
   "epicos": [
    "EP01"
   ],
   "rf": "RF05",
   "rfUrl": "documento-visao/8_requisitos/#rf05",
   "ciclo": "Incremento 4",
   "cicloUrl": "documento-visao/6_cronograma/#ic4",
   "valorNegocio": "4 / 1,83",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como visitante da plataforma, quero responder a um formulário de triagem guiado e simplificado, para ser encaminhado ao setor ou fluxo de comunicação adequado à minha necessidade.",
   "criterios": [
    "O sistema deve apresentar um formulário de triagem guiado, com campos simplificados, que possa ser concluído sem cadastro.",
    "Ao concluir a triagem, o sistema deve registrar no banco de dados apenas o perfil selecionado, o tipo de solicitação, o departamento de destino e as respostas escolhidas durante a triagem. O nome, o celular e o município/UF informados no formulário de contato devem ser usados exclusivamente para montar a mensagem de WhatsApp ou de e-mail, sem serem gravados no banco de dados.",
    "Após o envio, o sistema deve encaminhar o visitante ao WhatsApp ou ao email do IBRADA, com uma mensagem automática informando: A palavra-chave (Assunto), nome, número de telefone e município/estado de cada contato.",
    "O sistema deve retornar uma mensagem de erro caso a triagem não possa ser concluída ou algum campo obrigatório não seja preenchido; nesse caso, o encaminhamento ao WhatsApp não deve ser realizado."
   ],
   "issue": 58,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/58",
   "feitos": [
    0,
    1,
    2,
    3
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US19",
   "nome": "Enviar solicitação de parceria",
   "epicos": [
    "EP09"
   ],
   "rf": "RF33",
   "rfUrl": "documento-visao/8_requisitos/#rf33",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,56",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como representante de uma organização interessada, quero enviar uma solicitação contendo meus dados de contato e as informações da proposta, para iniciar uma possível parceria com o IBRADA.",
   "criterios": [
    "O sistema deve permitir o preenchimento dos dados de identificação e contato da organização e do representante interessado.",
    "O sistema deve disponibilizar uma seção de texto livre para que o usuário possa descrever o tipo de parceria que queira sugerir ou trabalhar.",
    "Deve haver um botão para enviar a proposta, bloqueado enquanto nome da instituição, responsável, e-mail ou proposta não forem preenchidos; CNPJ e telefone são opcionais.",
    "Caso o registro não possa ser salvo, o sistema deve informar a falha ao usuário com uma mensagem de erro.",
    "Ao enviar uma solicitação de parceria, o sistema deve salvá-la no estado \"Nova\"."
   ],
   "feitos": [1],
   "issue": 44,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/44",
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US20",
   "nome": "Visualizar solicitações de parceria",
   "epicos": [
    "EP09"
   ],
   "rf": "RF34",
   "rfUrl": "documento-visao/8_requisitos/#rf34",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,61",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como gestor do IBRADA, quero visualizar as solicitações de parceria recebidas e suas informações, para organizar sua análise e entrar em contato com os potenciais parceiros.",
   "criterios": [
    "O sistema deve disponibilizar um ambiente com uma lista com as propostas enviadas para os gestores. Deve ser possível selecionar um item da lista para sua própria seção.",
    "Caso não haja registros, o sistema deve informar que a lista está vazia.",
    "Após selecionar um item da lista, o sistema deve direcionar o gestor para a seção da proposta com todas as informações registradas (identificação, contato e proposta).",
    "O sistema deve permitir que o gestor altere livremente o estado da solicitação (Nova, Em Análise, Respondida ou Arquivada)."
   ],
   "issue": 45,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/45",
   "feitos": [
    0,
    1,
    2,
    3
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US02",
   "nome": "Visualizar catálogo de ecoturismo",
   "epicos": [
    "EP02"
   ],
   "rf": "RF06",
   "rfUrl": "documento-visao/8_requisitos/#rf06",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "3,4 / 1,78",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como visitante, quero visualizar o catálogo de pacotes de ecoturismo, para conhecer as opções disponíveis e escolher a mais adequada ao meu interesse e planejamento.",
   "criterios": [
    "O sistema deve exibir uma lista dos pacotes de ecoturismo com imagem de destaque, nome, descrição, data, vagas disponíveis e valor por pessoa.",
    "Pacotes sem vagas ou indisponíveis devem ser sinalizados na listagem, desabilitando o clique para compra.",
    "O catálogo deve carregar em até 3 segundos, pelo menos 95% das medições, em conexões de 15 mbps ou mais (RNF03).",
    "O sistema deve permitir que o usuário selecione um pacote e direcione para sua própria página de detalhes."
   ],
   "feitos": [
    0,
    1,
    3
   ],
   "issue": 59,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/59",
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US03",
   "nome": "Visualizar detalhes de pacote de ecoturismo",
   "epicos": [
    "EP02"
   ],
   "rf": "RF07",
   "rfUrl": "documento-visao/8_requisitos/#rf07",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "3 / 1,61",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como visitante, quero visualizar as informações detalhadas de um pacote de ecoturismo selecionado, para planejar minha participação com precisão.",
   "criterios": [
    "A página de cada pacote deve conter todas as informações sobre o pacote de ecoturismo (descrição, roteiro, data, vagas disponíveis e valor).",
    "O sistema deve exibir uma opção para reservar, e bloqueá-la caso o pacote esteja indisponível ou sem vagas."
   ],
   "feitos": [
    0,
    1
   ],
   "issue": 60,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/60",
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US24",
   "nome": "Compartilhar pacote de ecoturismo",
   "epicos": [
    "EP02"
   ],
   "rf": "RF36",
   "rfUrl": "documento-visao/8_requisitos/#rf36",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "3 / 1,61",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como visitante, quero compartilhar um pacote de ecoturismo, para apresentá-lo a outras pessoas interessadas.",
   "criterios": [
    "O sistema deve disponibilizar, na página de cada pacote, uma opção para compartilhar seu conteúdo.",
    "O conteúdo compartilhado deve identificar o pacote (nome e descrição resumida).",
    "O link compartilhado deve direcionar para a página de detalhes do pacote identificado."
   ],
   "issue": 69,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/69",
   "feitos": [
    0,
    1,
    2
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US08",
   "nome": "Reservar pacote de ecoturismo",
   "epicos": [
    "EP04"
   ],
   "rf": "RF12",
   "rfUrl": "documento-visao/8_requisitos/#rf12",
   "ciclo": "Incremento 4",
   "cicloUrl": "documento-visao/6_cronograma/#ic4",
   "valorNegocio": "4 / 2,22",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como cliente, quero realizar a reserva de um pacote de ecoturismo selecionado, para gerar minha vaga temporária na experiência desejada a ser confirmada após o pagamento.",
   "criterios": [
    "O sistema deve permitir que o cliente autenticado selecione um pacote com vaga disponível e informe os dados da reserva.",
    "Caso o usuário não esteja autenticado, o sistema deve direcioná-lo à página de login antes de prosseguir com a reserva.",
    "O sistema deve verificar a disponibilidade de vagas via transação ACID no banco de dados, bloqueando concorrência (overbooking). Caso não haja vagas deve retornar mensagem de erro.",
    "Havendo vagas, registrar reserva Pendente e iniciar cronômetro de 30 minutos de retenção temporária das vagas.",
    "Exibir aviso orientando que a vaga só será garantida após o pagamento dentro do prazo limite.",
    "Bloquear avanço caso a quantidade de vagas solicitada seja superior ao saldo disponível."
   ],
   "issue": 61,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/61",
   "feitos": [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US09",
   "nome": "Revisar e confirmar reserva",
   "epicos": [
    "EP04"
   ],
   "rf": "RF13",
   "rfUrl": "documento-visao/8_requisitos/#rf13",
   "ciclo": "Incremento 4",
   "cicloUrl": "documento-visao/6_cronograma/#ic4",
   "valorNegocio": "4 / 1,72",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como cliente, quero visualizar um resumo completo da minha reserva e confirmar os dados antes do pagamento, para validar as informações do passeio e os valores, evitando erros ou cobranças indevidas.",
   "criterios": [
    "Antes do pagamento, o sistema deve exibir um resumo da reserva com pacote, data, quantidade, valores, condições e tempo regressivo restante da pré-reserva.",
    "O sistema deve permitir que o cliente volte e altere os dados da reserva dentro do prazo de 30 minutos antes de confirmá-la.",
    "O sistema só deve prosseguir para o pagamento após a confirmação explícita dos dados pelo cliente.",
    "Cancelar automaticamente a reserva e liberar a vaga se o tempo de retenção temporária expirar antes do checkout."
   ],
   "issue": 62,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/62",
   "feitos": [
    0,
    1,
    2,
    3
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US10",
   "nome": "Pagar reserva",
   "epicos": [
    "EP04"
   ],
   "rf": "RF14",
   "rfUrl": "documento-visao/8_requisitos/#rf14",
   "ciclo": "Incremento 4",
   "cicloUrl": "documento-visao/6_cronograma/#ic4",
   "valorNegocio": "4 / 3,39",
   "valorNegocioUrl": "documento-visao/10_backlog/#valor-de-negocio",
   "historia": "Como cliente, quero realizar o pagamento dos pacotes de ecoturismo que reservei, para confirmar minha vaga e receber o comprovante da transação.",
   "criterios": [
    "O sistema deve encaminhar o cliente ao gateway de pagamento externo para realizar o pagamento da reserva.",
    "O sistema deve exibir o status do pagamento retornado pelo gateway (aprovado, pendente ou recusado).",
    "Caso o pagamento seja aprovado, o sistema deve confirmar a reserva e disponibilizar o comprovante da transação.",
    "Caso o pagamento falhe ou seja recusado, o sistema não deve confirmar a vaga e deve retornar uma mensagem de erro.",
    "O sistema deve atualizar a reserva correspondente ao receber a notificação de pagamento do provedor e impedir que notificações repetidas sejam processadas em duplicidade, conforme RNF05."
   ],
   "issue": 63,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/63",
   "feitos": [
    0,
    1,
    2,
    3,
    4
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US11",
   "nome": "Cadastrar pacote de ecoturismo",
   "epicos": [
    "EP05"
   ],
   "rf": "RF15",
   "rfUrl": "documento-visao/8_requisitos/#rf15",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "3 / 1,67",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como gestor do IBRADA, quero cadastrar novos pacotes de ecoturismo, informando seus roteiros, datas, valores e disponibilidade, para oferecê-los aos clientes interessados.",
   "criterios": [
    "O sistema deve verificar o preenchimento dos campos obrigatórios do pacote (roteiro, datas, valores e disponibilidade).",
    "O cadastro de pacotes deve ser permitido apenas ao gestor autenticado.",
    "O sistema deve retornar uma mensagem de erro caso o cadastro não seja concluído e uma mensagem de sucesso caso o pacote seja salvo.",
    "O pacote cadastrado deve aparecer no catálogo conforme sua disponibilidade."
   ],
   "feitos": [
    0,
    1,
    3
   ],
   "issue": 64,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/64",
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US12",
   "nome": "Controlar disponibilidade de pacotes",
   "epicos": [
    "EP05"
   ],
   "rf": "RF17",
   "rfUrl": "documento-visao/8_requisitos/#rf17",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "4 / 1,61",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como gestor, quero habilitar ou desabilitar a disponibilidade de pacotes de ecoturismo, para controlar a oferta dos pacotes.",
   "criterios": [
    "O sistema deve permitir que o gestor autenticado marque um pacote como disponível ou indisponível.",
    "Pacotes indisponíveis devem ser sinalizados no catálogo e não devem aceitar novas reservas.",
    "O sistema deve retornar uma mensagem de sucesso caso a alteração seja salva e uma mensagem de erro caso contrário."
   ],
   "feitos": [
    0,
    1,
    2
   ],
   "issue": 65,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/65",
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US04",
   "nome": "Cadastrar-se como cliente",
   "epicos": [
    "EP03"
   ],
   "rf": "RF08",
   "rfUrl": "documento-visao/8_requisitos/#rf08",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,72",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como visitante da plataforma, quero me cadastrar como cliente de ecoturismo, para criar uma conta pessoal e acessar as funcionalidades de compra de pacotes de ecoturismo.",
   "criterios": [
    "O sistema deve verificar o preenchimento dos campos obrigatórios.",
    "A senha do cadastro deve ter no mínimo 8 caracteres, contendo um caractere maiúsculo, um número e um caractere especial.",
    "O sistema deve verificar se o email já foi registrado.",
    "O sistema deve retornar uma mensagem de erro caso o cadastro não seja realizado com sucesso.",
    "O sistema deve direcionar o usuário para a página de login após o cadastro."
   ],
   "feitos": [
    0,
    1,
    2,
    3,
    4
   ],
   "issue": 37,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/37",
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US05",
   "nome": "Visualizar e editar dados pessoais",
   "epicos": [
    "EP03"
   ],
   "rf": "RF09",
   "rfUrl": "documento-visao/8_requisitos/#rf09",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "3,4 / 1,5",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como cliente, quero visualizar e editar meus dados pessoais registrados, para manter minhas informações corretas e atualizadas durante o uso dos serviços da plataforma.",
   "criterios": [
    "O sistema deve verificar se os dados preenchidos obedecem às regras de seu campo antes do salvamento.",
    "O sistema deve retornar uma mensagem de erro caso a edição não seja concluída e uma mensagem de sucesso caso os dados sejam salvos."
   ],
   "issue": 38,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/38",
   "feitos": [
    0,
    1
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US06",
   "nome": "Autenticar-se como cliente",
   "epicos": [
    "EP03"
   ],
   "rf": "RF10",
   "rfUrl": "documento-visao/8_requisitos/#rf10",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 2,06",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como usuário com conta cadastrada (cliente ou voluntário), quero autenticar-me no sistema informando minhas credenciais na conta única, para acessar com segurança minha área logada e utilizar as funcionalidades de ecoturismo e voluntariado.",
   "criterios": [
    "O sistema deve verificar se as credenciais correspondem aos dados registrados da conta única (RN02, usando o mesmo fluxo de login de US17).",
    "Em caso de falha de autenticação, o sistema deve bloquear o acesso e apresentar mensagem genérica de erro (\"Credenciais inválidas\"), sem informar qual dado está incorreto.",
    "Caso as credenciais sejam válidas, o sistema deve autenticar o usuário emitindo sessão segura (token JWT com o papel da conta) e direcioná-lo à página inicial ou à página de origem informada no redirecionamento (next, como reserva ou oportunidade)."
   ],
   "feitos": [],
   "issue": 39,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/39",
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US07",
   "nome": "Encerrar sessão de cliente",
   "epicos": [
    "EP03"
   ],
   "rf": "RF11",
   "rfUrl": "documento-visao/8_requisitos/#rf11",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,5",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como usuário autenticado (cliente ou voluntário), quero encerrar minha sessão ativa na conta única, para proteger minha conta e impedir acessos não autorizados no dispositivo utilizado.",
   "criterios": [
    "O sistema deve solicitar confirmação antes de encerrar a sessão do usuário, mantendo a opção de sair acessível na navegação e na área logada (Minha Conta).",
    "Após a confirmação, o sistema deve encerrar a sessão ativa descartando o token JWT e os dados de sessão no cliente (sem revogação de estado no servidor, por ser JWT stateless) e retornar para a página inicial ou página de login.",
    "Após o encerramento, o sistema deve impedir acesso a regiões protegidas sem uma nova autenticação."
   ],
   "feitos": [0, 2, 3],
   "issue": 40,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/40",
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US23",
   "nome": "Registrar consentimento de uso de dados",
   "epicos": [
    "EP03"
   ],
   "rf": "RF29",
   "rfUrl": "documento-visao/8_requisitos/#rf29",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,44",
   "valorNegocioUrl": "documento-visao/6_cronograma/#ic",
   "historia": "Como usuário em processo de cadastro, quero consultar e aceitar explicitamente o termo de uso de dados pessoais, para decidir de forma consciente sobre o tratamento das minhas informações.",
   "criterios": [
    "Durante o cadastro, o sistema deve exibir uma opção para ver os termos de uso de dados pessoais.",
    "O sistema deve permitir que o usuário aceite explicitamente os termos de uso de dados pessoais durante o cadastro e registrar data, hora e versão do termo aceito, conforme RF29.",
    "O sistema deve bloquear o cadastro de uma nova conta caso os termos de uso de dados pessoais não sejam aceitos."
   ],
   "feitos": [0],
   "issue": 48,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/48",
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US15",
   "nome": "Criar perfil de voluntário",
   "epicos": [
    "EP06"
   ],
   "rf": "RF23",
   "rfUrl": "documento-visao/8_requisitos/#rf23",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,89",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como interessado em atuar como voluntário (com conta de cliente já autenticada ou realizando meu cadastro único), quero criar o perfil complementar de voluntário informando escolaridade, apresentação e áreas de interesse, para apresentar ao IBRADA como posso contribuir com seus projetos.",
   "criterios": [
    "Jornada do cliente já autenticado: quem já possui conta única (CLIENTE) deve poder criar apenas o perfil complementar de voluntário na mesma conta em Minha Conta (#perfil-voluntario), sem novo cadastro de conta, senha, e-mail único ou aceite inicial de criação de conta; caso já possua perfil de voluntário, o sistema deve impedir criação duplicada e exibir o perfil existente.",
    "Dados e validações do perfil de voluntário: no perfil complementar, nível de escolaridade, situação da formação e apresentação, experiências e disponibilidade são obrigatórios; áreas de interesse (palavras-chave/categorias) e outras habilidades são opcionais.",
    "Jornada da pessoa sem conta: durante o cadastro único (US04/US23), o visitante pode marcar a opção de cadastrar-se também como voluntário, aplicando-se as validações da conta (nome, e-mail único, telefone, data de nascimento, cidade, estado, senha forte com hash e aceite LGPD) em conjunto com os dados do perfil de voluntário.",
    "Validação e retorno de erro: o sistema deve verificar os campos obrigatórios do perfil e retornar mensagem de erro caso a criação não seja concluída com sucesso.",
    "Sessão após concluir o perfil: quando o perfil complementar é criado por cliente já autenticado em Minha Conta, a sessão ativa é atualizada com o novo token/papel sem exigir novo login; quando o cadastro único com opção de voluntário é concluído por pessoa sem conta no formulário público, o usuário é direcionado à página de login (/login), sem autenticação automática.",
    "Retorno à oportunidade durante a candidatura: quando a criação do perfil complementar for iniciada a partir de uma oportunidade por usuário autenticado (US16), o sistema deve retornar automaticamente à página da oportunidade após salvar o perfil em Minha Conta."
   ],
   "issue": 42,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/42",
   "feitos": [],
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US17",
   "nome": "Autenticar-se como voluntário",
   "epicos": [
    "EP06"
   ],
   "rf": "RF26",
   "rfUrl": "documento-visao/8_requisitos/#rf26",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 2",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como usuário com conta cadastrada e perfil de voluntário, quero autenticar-me com minhas credenciais na conta única, para acessar com segurança meu perfil e as funcionalidades destinadas aos voluntários.",
   "criterios": [
    "O sistema deve verificar se as credenciais correspondem aos dados registrados da conta única (RN02, usando o mesmo fluxo de login de US06).",
    "Em caso de falha de autenticação, o sistema deve bloquear o acesso e apresentar mensagem genérica de erro (\"Credenciais inválidas\"), sem informar qual dado está incorreto.",
    "Caso as credenciais sejam válidas, o sistema deve autenticar o usuário emitindo sessão segura (token JWT com o papel da conta, restringindo rotas administrativas a GESTOR conforme RNF04) e direcioná-lo à página inicial ou à página de origem informada no redirecionamento (next, como oportunidade de voluntariado)."
   ],
   "feitos": [],
   "issue": 43,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/43",
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US22",
   "nome": "Encerrar sessão de voluntário",
   "epicos": [
    "EP06"
   ],
   "rf": "RF27",
   "rfUrl": "documento-visao/8_requisitos/#rf27",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,39",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como usuário autenticado com perfil de voluntário, quero encerrar minha sessão ativa na conta única, para proteger minha conta contra acessos não autorizados no dispositivo utilizado.",
   "criterios": [
    "O sistema deve solicitar confirmação antes de encerrar a sessão do usuário, mantendo a opção de sair acessível na navegação e na área logada (Minha Conta).",
    "Após a confirmação, o sistema deve encerrar a sessão ativa descartando o token JWT e os dados de sessão no cliente (sem revogação de estado no servidor, por ser JWT stateless) e retornar para a página inicial ou página de login.",
    "Após o encerramento, o sistema deve impedir acesso a regiões protegidas sem uma nova autenticação."
   ],
   "feitos": [0, 2, 3],
   "issue": 47,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/47",
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US14",
   "nome": "Visualizar detalhes da oportunidade",
   "epicos": [
    "EP07"
   ],
   "rf": "RF22",
   "rfUrl": "documento-visao/8_requisitos/#rf22",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "3,4 / 1,5",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como visitante da plataforma, quero visualizar as informações detalhadas de uma oportunidade de voluntariado selecionada, para conhecer o projeto associado, a duração, a disponibilidade e as habilidades requeridas.",
   "criterios": [
    "A página de cada oportunidade deve conter todas as informações sobre a atividade de voluntariado (projeto associado, atividades planejadas, duração, disponibilidade e habilidades requeridas).",
    "O sistema deve exibir uma opção para se candidatar. Oportunidades pausadas pelo gestor deixam de ser exibidas na listagem pública, em vez de aparecer com a opção bloqueada."
   ],
   "issue": 41,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/41",
   "feitos": [
    0,
    1
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US16",
   "nome": "Candidatar-se a uma oportunidade",
   "epicos": [
    "EP07"
   ],
   "rf": "RF25",
   "rfUrl": "documento-visao/8_requisitos/#rf25",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "4 / 1,72",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como voluntário, quero me candidatar a oportunidades abertas de voluntariado que se encaixem no meu perfil, para que o gestor visualize meu interesse em participar do projeto.",
   "criterios": [
    "O sistema deve permitir a candidatura apenas a voluntários autenticados, direcionando os demais à página de login.",
    "O sistema deve permitir que o voluntário se candidate a uma oportunidade aberta e registrar a candidatura.",
    "O sistema deve impedir candidatura duplicada ou para oportunidade fechada, retornando uma mensagem de erro.",
    "O sistema deve exibir uma mensagem de sucesso após o envio da candidatura."
   ],
   "issue": 67,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/67",
   "feitos": [
    0,
    1,
    3
   ],
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US21",
   "nome": "Consultar oportunidades abertas",
   "epicos": [
    "EP07"
   ],
   "rf": "RF21",
   "rfUrl": "documento-visao/8_requisitos/#rf21",
   "ciclo": "Incremento 2",
   "cicloUrl": "documento-visao/6_cronograma/#ic2",
   "valorNegocio": "4 / 1,44",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como interessado em voluntariado, quero consultar as oportunidades abertas, para encontrar formas de contribuir compatíveis com meus interesses e disponibilidade.",
   "criterios": [
    "O sistema deve listar somente oportunidades abertas para candidatura.",
    "Cada item deve exibir o nome da oportunidade, sua duração e sua disponibilidade.",
    "Ao selecionar uma oportunidade, o usuário deve ser direcionado aos detalhes da mesma oportunidade (US14).",
    "Se não houver oportunidades abertas, o sistema deve exibir 'Não há oportunidades abertas no momento' e um botão 'Criar perfil de voluntário' que direcione ao cadastro da US15."
   ],
   "issue": 46,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/46",
   "feitos": [
    0,
    1,
    2
   ],
   "sincronizacaoIssue": "alinhada"
  },
  {
   "id": "US13",
   "nome": "Cadastrar oportunidade de voluntariado",
   "epicos": [
    "EP08"
   ],
   "rf": "RF18",
   "rfUrl": "documento-visao/8_requisitos/#rf18",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "3,4 / 2,06",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como gestor, quero cadastrar oportunidades de voluntariado, definindo habilidades requeridas, duração, disponibilidade e projeto associado, para divulgar as vagas disponíveis e atrair voluntários com o perfil adequado às necessidades de cada ação.",
   "criterios": [
    "O sistema deve verificar o preenchimento dos campos obrigatórios da oportunidade (habilidades requeridas, duração, disponibilidade e projeto associado).",
    "O gestor deve poder configurar os critérios opcionais de triagem da oportunidade: experiência na área, escolaridade mínima e habilidades exigidas (RN04).",
    "O cadastro de oportunidades deve ser permitido apenas ao gestor autenticado.",
    "O sistema deve retornar uma mensagem de erro caso o cadastro não seja concluído e uma mensagem de sucesso caso a oportunidade seja salva."
   ],
   "issue": 66,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/66",
   "feitos": [
    0,
    2
   ],
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US18",
   "nome": "Avaliar candidatos em funil",
   "epicos": [
    "EP08"
   ],
   "rf": "RF28",
   "rfUrl": "documento-visao/8_requisitos/#rf28",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "4 / 1,94",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como gestor membro da equipe do IBRADA, quero poder alterar o estado das candidaturas dos voluntários de uma oportunidade listados em formato de funil, para acompanhar com clareza o processo de seleção e avaliar quais candidatos são mais adequados.",
   "criterios": [
    "O sistema deve exibir ao gestor os candidatos de uma oportunidade agrupados por etapa do funil.",
    "O sistema deve avaliar automaticamente os critérios da oportunidade e exibir o resultado em “Vaga e Triagem” para apoiar a análise do gestor; candidaturas que não atendem aos critérios permanecem visíveis na etapa atual, com os motivos disponíveis ao gestor (RN04).",
    "Cada candidato deve exibir as informações de seu perfil (habilidades, experiências e disponibilidade) para a análise do gestor.",
    "O acesso ao funil de candidatos deve ser permitido apenas ao gestor autenticado.",
    "Estruturar os candidatos nas 4 etapas mínimas: 1. Inscritos, 2. Em Triagem, 3. Em Avaliação/Contato, 4. Concluídos (Aprovados ou Não Selecionados).",
    "O sistema deve permitir que o gestor altere a etapa das candidaturas no funil."
   ],
   "issue": 68,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/68",
   "feitos": [
    0,
    2,
    3,
    4,
    5
   ],
   "sincronizacaoIssue": "pendente"
  },
  {
   "id": "US28",
   "nome": "Controlar disponibilidade de oportunidades",
   "epicos": [
    "EP08"
   ],
   "rf": "RF38",
   "rfUrl": "documento-visao/8_requisitos/#rf38",
   "ciclo": "Incremento 3",
   "cicloUrl": "documento-visao/6_cronograma/#ic3",
   "valorNegocio": "4 / 1,61",
   "valorNegocioUrl": "documento-visao/10_backlog/#102-priorizacao-do-backlog-e-mvp",
   "historia": "Como gestor, quero habilitar ou desabilitar a disponibilidade de oportunidades de voluntariado, para controlar quando as oportunidades estaram disponíveis para candidatura.",
   "criterios": [
    "O sistema deve permitir que o gestor autenticado marque uma oportunidade como aberta ou fechada.",
    "Candidaturas fechadas não devem permitir novas candidaturas.",
    "O sistema deve retornar uma mensagem de sucesso caso a alteração seja salva e uma mensagem de erro caso contrário."
   ],
   "feitos": [
    0,
    1,
    2
   ],
   "issue": 126,
   "issueUrl": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/126",
   "sincronizacaoIssue": "alinhada"
  }
 ],
 "dataConsulta": "01/12/2026"
};
