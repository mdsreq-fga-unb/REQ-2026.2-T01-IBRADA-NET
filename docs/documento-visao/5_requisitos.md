# 5 Engenharia de Requisitos

## 5.1 Atividades e Técnicas de ER

### **Planejamento de Requisitos:**

=== "Elicitação e Descoberta:" 
    - **Entrevistas e Reuniões:** Conversas de profundidade com os representantes do IBRADA (stakeholders) para compreender os problemas, necessidades e desafios enfrentados na operação atual, como a dificuldade de comunicação com os diferentes perfis de clientes e patrocinadores.
    - **Brainstorming:** Sessões de brainstorming permitem que a equipe discuta soluções criativas para melhorar a divulgação dos projetos e serviços expostos no site do IBRADA, o contato com voluntários e parceiros etc.
    - **[Análise de Domínio de Negócio](../evidencias/analise-dominio.md):** Análise do domínio do ecoturismo, aprofundando a compreensão dos valores e diferenciais do IBRADA, como sustentabilidade e fortalecimento da autonomia de comunidades locais, garantindo que os requisitos estejam alinhados com a identidade do instituto.


=== "Análise e Consenso:"
    - **Priorização MoSCoW:** Técnica primária para classificar os requisitos em Must, Should, Could, Won't Have, garantindo um rápido consenso com o IBRADA sobre o que é essencial para compor o portal nas primeiras iterações.
    - **Matriz de Priorização 2x2 (Valor de Negócio vs. Esforço Técnico):** Plotagem gráfica para visualização das funcionalidades, permitindo identificar as candidatas ideais para cada incremento de entrega.


=== "Declaração de Requisitos:"
    - **Temas, Épicos, User Stories (história de usuário):** A definição de temas, épicos e  histórias de usuários ajuda a organizar os requisitos em diferentes níveis de detalhe, gerando uma visão clara do que o usuário final espera obter de valor, proporcionando um entendimento melhor das funcionalidades a serem desenvolvidas para o site do IBRADA.
    - **Catálogo de Requisitos Estruturados e Regras de Negócio (RNs):** Mapeamento textual padronizado para os requisitos funcionais (utilizando a sintaxe padrão de verbo no infinitivo + objeto) , requisitos não funcionais concisos e as restrições e políticas que governam os processos ambientais.


=== "Verificação e Validação de Requisitos:"
    A verificação e a validação são realizadas de forma contínua e iterativa, obtendo grande destaque durante as reuniões de alinhamento com os representantes do IBRADA (stakeholders).
    - **Checklists de Qualidade de Requisitos:** Listas de controle técnico aplicadas internamente para inspecionar clareza, testabilidade, verificabilidade etc. dos requisitos levantados durante o planejamento.


=== "Organização e Atualização de Requisitos:"
    - **Backlog de Requisitos Evolutivo (Product Backlog):** Lista de requisitos priorizados, organizandos em temas, épicos e histórias de usuário associados. A lista traz como características principais unificação, dinamicidade e flexibilidade para o backlog.
    - **Matriz de Rastreabilidade Seletiva:** Relação cruzada que conecta de forma visível as características de produto de alto nível (CPs) com as histórias de usuário e os objetivos de negócio (VNs e OEs) que as motivaram. 

### **Design do Usuário:**

=== "Elicitação e Descoberta: "
    - **Entrevistas e Reuniões:** À medida que os representantes do IBRADA (stakeholders) observam e interagem com os mockups e wireframes clicáveis, surgem novos insights e necessidades latentes que não haviam sido articulados inicialmente.


=== "Análise e Consenso: "
    Análise e Consenso feita de forma constante por meio de reuniões de negociação e alinhamento com os representantes do IBRADA (stakeholders) para avaliar quais funcionalidades farão parte do prótotipo trabalhado. 
    - **Checklists de Qualidade de Requisitos:** Listas de controle técnico aplicadas internamente para inspecionar clareza, testabilidade, verificabilidade etc. dos requisitos levantados durante o planejamento.
    - **Priorização MoSCoW:** Técnica primária para classificar os requisitos em Must, Should, Could, Won't Have, garantindo um rápido consenso com o IBRADA sobre o que é essencial para compor o portal nas primeiras iterações.
    - **Matriz de Priorização 2x2 (Valor de Negócio vs. Esforço Técnico):** Plotagem gráfica para visualização das funcionalidades, permitindo identificar as candidatas ideais para cada incremento de entrega.


=== "Representação de Requisitos:"
    - **Mockups e Protótipos de Baixa Fidelidade:** Esboços visuais e wireframes de telas para materialização de soluções estéticas e dinâmicas de interface. Essas técnicas e ferramentas permitem o uso de documentação simplificada e direta, trazendo mais eficiência ao desenvolvimento e ao processo de validação com os representantes do IBRADA (stakeholders).

=== "Verificação e Validação de Requisitos:"
    - **Oficinas de [Validação Baseadas em Protótipos](../evidencias/oficina-validacao.md) (Prototype Walkthroughs):** Sessões de navegação assistida e walkthroughs onde apresentamos o design das soluções interativas diretamente aos representantes do IBRADA para obtenção de feedback imediato.


=== "Organização e Atualização de Requisitos:"
    - **Backlog de Requisitos Evolutivo (Product Backlog):** Lista de requisitos priorizados, organizandos em temas, épicos e histórias de usuário associados. A lista traz como características principais unificação, dinamicidade e flexibilidade para o backlog.
    - **Matriz de Rastreabilidade Seletiva:** Relação cruzada que conecta de forma visível as características de produto de alto nível (CPs) com as histórias de usuário e os objetivos de negócio (VNs e OEs) que as motivaram. 

### **Construção:**

=== "Elicitação e Descoberta:"
    - **Retorno de testes, integrações e cliente:** qualquer comportamento não previsto será registrado em uma Issue ou ata, com evidência, origem e requisito afetado.
    - "**Testes Exploratórios:** Investigação prática direcionada no código e no fluxo de execução da aplicação, focada em alguma funcionalidade, para descobrir potenciais bugs, desvendar contratos de APIs de terceiros etc.

=== "Análise e Consenso:"
    - **Análise de impacto:** a equipe classificará o achado como requisito novo, alteração, defeito ou esclarecimento e avaliará impacto em escopo, dependências, segurança e esforço.
    - **Decisão registrada:** aceitar, rejeitar ou postergar será decidido pela equipe e, quando envolver escopo, prioridade ou regra de negócio, validado pelo representante autorizado do IBRADA. A decisão, justificativa, responsável e data ficarão registrados.

=== "Declaração de Requisitos:"
    - **Atualização dos artefatos:** achados aceitos serão descritos como RNF, RN, história de usuário ou critério de aceitação. A mudança é formalizada e refletida no catálogo, backlog, matriz de rastreabilidade e história afetada antes da implementação.

=== "Verificação e Validação de Requisitos:"
    - **Checklists de Qualidade de Requisitos:** Listas de controle técnico aplicadas internamente para inspecionar clareza, testabilidade, completude técnica, verificabilidade e ausência de acoplamento com soluções específicas de design.

=== "Organização e Atualização de Requisitos:"
    - **Backlog de Requisitos Evolutivo (Product Backlog):** Lista de requisitos priorizados, organizandos em temas, épicos e histórias de usuário associados. A lista traz como características principais unificação, dinamicidade e flexibilidade para o backlog.
    - **Matriz de Rastreabilidade Seletiva:** Relação cruzada que conecta de forma visível as características de produto de alto nível (CPs) com as histórias de usuário e os objetivos de negócio (VNs e OEs) que as motivaram.

### **Transição (Cutover):**

=== "Verificação e Validação de Requisitos:"
    - **Testes Finais de Aceitação do Usuário (UAT):** Homologação final do sistema integrado em ambiente de homologação, garantindo que os requisitos de usabilidade, conformidade de dados e desempenho atendam plenamente aos padrões acordados antes do lançamento definitivo em produção.



## 5.2 Engenharia de Requisitos e o RAD

<table>
  <thead>
    <tr>
      <th>Fases do Processo</th>
      <th>Atividades ER</th>
      <th>Prática</th>
      <th>Técnica</th>
      <th>Resultado Esperado</th>
    </tr>
  </thead>

  <tbody>
    <!-- PLANEJAMENTO -->
    <tr>
      <td rowspan="5"><strong>Planejamento de Requisitos</strong></td> <!-- Corrigido para 5 -->
      <td>Elicitação e Descoberta</td>
      <td>Levantamento de Requisitos</td>
      <td>Entrevistas e Reuniões, Brainstorming, Análise de Domínio de Negócio.</td>
      <td>Identificação e entendimento dos requisitos e objetivos do ciclo.</td>
    </tr>
    <tr>
      <td>Análise e Consenso</td>
      <td>Priorização de Requisitos</td>
      <td>Matriz de Priorização, Priorização MoSCoW</td>
      <td>Priorização dos requisitos críticos bem definida.</td>
    </tr>
    <tr>
      <td>Declaração</td>
      <td>Registro de Requisitos</td>
      <td>Temas, Épicos, User Stories, Catálogo de Requisitos Estruturados e Regras de Negócio (RNs)</td>
      <td>Registro das histórias de usuário e dos requisitos e suas relações.</td>
    </tr>
    <tr>
      <td>Verificação e Validação</td>
      <td>Verificação e Validação de Requisitos</td>
      <td>Checklists de Qualidade de Requisitos, Reuniões para alinhamento do projeto com os Representantes do IBRADA (stakeholders)</td>
      <td>Confirmação de que os requisitos levantados e selecionados para o MVP trazem o valor esperado pelo cliente (IBRADA)</td>
    </tr>
    <tr>
      <td>Organização e Atualização</td>
      <td>Organização e Atualização do MVP</td>
      <td>Backlog de Requisitos Evolutivo (Product Backlog), Matriz de Rastreabilidade Seletiva</td>
      <td>Ajustes em temas, épicos e histórias de usuário conforme o design evolui</td>
    </tr>

    <!-- DESIGN DO USUÁRIO -->
    <tr>
      <td rowspan="5"><strong>Design do Usuário</strong></td> <!-- Corrigido para 5 -->
      <td>Elicitação e Descoberta</td>
      <td>Levantamento de Requisitos</td>
      <td>Entrevistas e Reuniões</td>
      <td>Descoberta de novos requisitos após a interação do cliente com os protótipos.</td>
    </tr>
    <tr>
      <td>Análise e Consenso</td>
      <td>Priorização de requisitos</td>
      <td>Checklists de Qualidade de Requisitos, matriz de priorização e priorização MoSCoW </td>
      <td>Inspeção da qualidade e registro da prioridade com valor, esforço, dependências, justificativa, responsável e aprovação do cliente quando aplicável.</td>
    </tr>
    <tr>
      <td>Representação</td>
      <td>Criação de Protótipos Visuais</td>
      <td>Mockups e Protótipos de Baixa Fidelidade</td>
      <td>Protótipos de interface visual e fluxos de navegação interativos e dinâmicos para avaliação com o cliente.</td>
    </tr>
    <tr>
      <td>Verificação e Validação</td>
      <td>Verificação e Validação de Requisitos</td>
      <td>Oficinas de Validação Baseadas em Protótipos (Prototype Walkthroughs)</td>
      <td>Avaliação com o cliente para garantir que protótipos estão alinhados com as histórias de usuário e obtenção de feedback imediato.</td>
    </tr>
    <tr>
      <td>Organização e Atualização</td>
      <td>Organização e Atualização do MVP</td>
      <td>Backlog de Requisitos Evolutivo (Product Backlog), Matriz de Rastreabilidade Seletiva</td>
      <td>Ajustes em temas, épicos e histórias de usuário conforme o design evolui</td>
    </tr>

    <!-- CONSTRUÇÃO -->
    <tr>
      <td rowspan="5"><strong>Construção</strong></td>
      <td>Elicitação e Descoberta</td>
      <td>Registro de achados de testes, integração e feedback</td>
      <td>Testes, demonstrações, Issues e atas</td>
      <td>Identificação documentada de novas regras, necessidades, restrições ou divergências.</td>
    </tr>
    <tr>
      <td>Análise e Consenso</td>
      <td>Análise de impacto e decisão</td>
      <td>Reunião de refinamento e matriz de impacto</td>
      <td>Classificação do achado, impacto avaliado e decisão registrada.</td>
    </tr>
    <tr>
      <td>Declaração</td>
      <td>Atualização do requisito e da rastreabilidade</td>
      <td>Catálogo, backlog, histórias e matriz de rastreabilidade</td>
      <td>Regra ou requisito aceito descrito, vinculado e pronto para verificação.</td>
    </tr>
    <tr>
      <td>Verificação e Validação</td>
      <td>Controle de Qualidade</td>
      <td>Checklists de Qualidade de Requisitos</td>
      <td>Garantia de qualidade e refinamento durante a construção.</td>
    </tr>
    <tr>
      <td>Organização e Atualização</td>
      <td>Evolução e Manutenção Contínua do Backlog</td>
      <td>Backlog de Requisitos Evolutivo (Product Backlog), Matriz de Rastreabilidade Seletiva</td>
      <td>Ajustes em temas, épicos e histórias de usuário conforme o design evolui.</td>
    </tr>

    <!-- TRANSIÇÃO -->
    <tr>
      <td><strong>Transição (Cutover)</strong></td>
      <td>Verificação e Validação</td>
      <td>Testes finais de Aceitação do Usuário (UAT)</td>
      <td>Testes de Aceitação</td>
      <td>Validação final da entrega junto ao cliente por meio dos testes de aceitação.</td>
    </tr>
  </tbody>
</table>

*Tabela 5: Atividades em cada fase do RAD*

## 5.3 Resultados das técnicas aplicadas

A tabela relaciona cada técnica ao objeto analisado, aos achados e às decisões ou alterações que dela resultaram. Uma mesma reunião pode apoiar mais de uma técnica. As alterações de requisitos decorrentes estão registradas no [processo de atualização](../planejamento/atualizacao.md).

| Técnica | Objeto analisado | Achados | Decisões e alterações | Registro |
| :--- | :--- | :--- | :--- | :--- |
| Entrevistas e reuniões | Contexto, dores e expectativas do IBRADA | Site com informações dispersas; dificuldade de captar voluntários, recursos e clientes; tempo perdido com explicações manuais repetitivas | Características de produto CP1 a CP6 ([seção 2.3](2_solucao.md#23-caracteristicas-de-produto-mapeadas-com-os-objetivos-especificos-do-produto)) | Atas de [24/08](../atas-reuniao/unidade-1/24-08.md) e [06/09](../atas-reuniao/unidade-1/06-09.md) |
| Reuniões de validação de funcionalidades | Características de produto e requisitos funcionais derivados | Ajustes e novas necessidades nas funcionalidades propostas | Catálogo de requisitos funcionais ([seção 8](8_requisitos.md)) | Atas de [21/09](../atas-reuniao/unidade-2/21-09.md) e [28/09](../atas-reuniao/unidade-2/28-09.md) |
| Priorização MoSCoW e matriz de valor × esforço | Requisitos funcionais | Necessidade de considerar a frequência de uso no valor de negócio | Recorte do MVP; edição de pacotes, gestão de projetos e notificações fora do MVP; "pacote" no lugar de "experiência"; RNF06 e RNF10 fora do MVP | Atas de [04/10](../atas-reuniao/unidade-2/04-10.md) e [11/10](../atas-reuniao/unidade-2/11-10.md); [seção 10.2](10_backlog.md#102-priorizacao-do-backlog-e-mvp) |
| Análise de domínio | Seleção de voluntários, reserva, pagamento e atendimento | Seleção depende de avaliação humana; risco de overbooking; necessidade de gateway externo | Funil automático com avaliação manual ([RN04](8_requisitos.md#rn04)); reserva com transação ACID e retenção de 30 minutos; pagamento pelo PagSeguro ([RN03](8_requisitos.md#rn03)); atendimento pelo WhatsApp ([RN01](8_requisitos.md#rn01)) | [Análise de domínio](../evidencias/analise-dominio.md) |
| Oficinas de validação com protótipos | Protótipos de baixa e média fidelidade dos fluxos do MVP | Identidade visual divergente; venda paralela no Supertur com risco de overbooking; necessidade de uma conta para comprar e se voluntariar | Vermelho institucional e logomarca; Supertur apenas como vitrine; cadastro único com perfil complementar de voluntário; edição de pacotes e contas de gestor tratadas por procedimento provisório | Atas de [01/11](../atas-reuniao/unidade-3/01-11.md) e [08/11](../atas-reuniao/unidade-3/08-11.md); [oficinas](../evidencias/oficina-validacao.md) |
| Validação de funcionalidades implementadas | Funcionalidades integradas em demonstração ao cliente | Mensagens de sucesso ausentes; vaga pausada exibida de forma diferente do critério; descrição ausente no compartilhamento; erro na revisão da reserva | Ajuste do critério da US14; pendências registradas por história; status por história nas páginas dos incrementos | Atas de [15/11](../atas-reuniao/unidade-3/15-11.md), [22/11](../atas-reuniao/unidade-3/22-11.md) e [29/11](../atas-reuniao/unidade-3/29-11.md) |
| Checklists de qualidade (DoR e DoD) | Histórias selecionadas para cada incremento | Estimativas sem registro; critérios sem caixa marcada; validações sem ata | Registro de DoR e DoD por história e exceções ao DoD | Páginas dos incrementos [2](../evidencias/ciclos/ciclo2.md), [3](../evidencias/ciclos/ciclo3.md) e [4](../evidencias/ciclos/ciclo4.md) |
| Atualização e auditoria de artefatos | Mapa de rastreabilidade, issues, histórias e catálogos | Numeração antiga de regras; critérios divergentes entre mapa e issues; uso de "experiência" | Vínculos de RN corrigidos; critérios sincronizados; nomenclatura atualizada | [Processo de atualização](../planejamento/atualizacao.md#auditoria-por-ciclo) |
| Brainstorming | Soluções para divulgação e captação | Não há registro próprio dos resultados | Registro não localizado; a técnica deve passar a ter seus resultados anotados em ata ou na página do incremento | — |

