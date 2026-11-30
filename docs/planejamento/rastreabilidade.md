# Rastreabilidade do Produto

Esta página reúne, em um só lugar, como os itens do planejamento se relacionam para as histórias do **MVP**. Cada nível do backlog se liga a um nível dos objetivos e requisitos do produto, e as páginas das [User Stories](../user-stories/us01.md) apontam para os itens já existentes na documentação, sem repetir suas descrições.

Os níveis e suas relações (Tema → OE, Épico → CP, User Story → RF) estão descritos na seção [10.1.1 do Backlog](../documento-visao/10_backlog.md#1011-composicao-e-rastreabilidade-do-backlog).

!!! info "Escopo desta página"
    O mapa interativo e a visão consolidada apresentam apenas as 24 histórias dentro do MVP. As 12 histórias restantes estão listadas em [User Stories fora do MVP](../user-stories/fora-do-mvp.md), sem critérios de aceitação por enquanto. RF20 → US32 → EP12 → CP4 permanece fora do mapa interativo porque não integra o MVP; RF36 → US24 → EP02 → CP3 integra o MVP e aparece no mapa e na tabela.

## Mapa Interativo

Navegue pelo caminho **Objetivo → Tema → Épico → User Story**. Clique em qualquer item para abrir os detalhes, inclusive características de produto, regras de negócio e requisitos não funcionais.

!!! note "Sobre os critérios de aceitação"
    Os critérios são sincronizados automaticamente a partir das issues vinculadas no GitHub de cada história.

<div id="mapa-rastreabilidade" data-base="../../"></div>

<link rel="stylesheet" href="../mapa/mapa.css">

<script src="../mapa/dados.js"></script>

<script src="../mapa/mapa.js"></script>


## Visão consolidada

| OE | Tema | CP | Épico | User Stories → RF |
| --- | --- | --- | --- | --- |
| [OE1](../documento-visao/2_solucao.md#oe1) | <span id="t01"></span>**T01** — Atendimento e Triagem | [CP2](../documento-visao/2_solucao.md#cp2) | <span id="ep01"></span>**EP01** — Triagem e direcionamento | US01 → [RF05](../documento-visao/8_requisitos.md#rf05) |
| [OE2](../documento-visao/2_solucao.md#oe2) | <span id="t02"></span>**T02** — Ecoturismo e Reservas | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep02"></span>**EP02** — Descoberta de experiências e pacotes | US02 → [RF06](../documento-visao/8_requisitos.md#rf06)<br>US03 → [RF07](../documento-visao/8_requisitos.md#rf07)<br>US24 → [RF36](../documento-visao/8_requisitos.md#rf36) |
| [OE2](../documento-visao/2_solucao.md#oe2) | T02 | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep03"></span>**EP03** — Conta do cliente | US04 → [RF08](../documento-visao/8_requisitos.md#rf08)<br>US05 → [RF09](../documento-visao/8_requisitos.md#rf09)<br>US06 → [RF10](../documento-visao/8_requisitos.md#rf10)<br>US07 → [RF11](../documento-visao/8_requisitos.md#rf11)<br>US23 → [RF29](../documento-visao/8_requisitos.md#rf29) |
| [OE2](../documento-visao/2_solucao.md#oe2) | T02 | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep04"></span>**EP04** — Reserva e pagamento | US08 → [RF12](../documento-visao/8_requisitos.md#rf12)<br>US09 → [RF13](../documento-visao/8_requisitos.md#rf13)<br>US10 → [RF14](../documento-visao/8_requisitos.md#rf14) |
| [OE2](../documento-visao/2_solucao.md#oe2) | T02 | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep05"></span>**EP05** — Gestão de experiências e pacotes | US11 → [RF15](../documento-visao/8_requisitos.md#rf15)<br>US12 → [RF17](../documento-visao/8_requisitos.md#rf17) |
| [OE3](../documento-visao/2_solucao.md#oe3) | <span id="t03"></span>**T03** — Voluntariado | [CP4](../documento-visao/2_solucao.md#cp4) | <span id="ep06"></span>**EP06** — Conta e perfil do voluntário | US15 → [RF23](../documento-visao/8_requisitos.md#rf23)<br>US17 → [RF26](../documento-visao/8_requisitos.md#rf26)<br>US22 → [RF27](../documento-visao/8_requisitos.md#rf27) |
| [OE3](../documento-visao/2_solucao.md#oe3) | T03 | [CP4](../documento-visao/2_solucao.md#cp4) | <span id="ep07"></span>**EP07** — Descoberta e candidatura | US14 → [RF22](../documento-visao/8_requisitos.md#rf22)<br>US16 → [RF25](../documento-visao/8_requisitos.md#rf25)<br>US21 → [RF21](../documento-visao/8_requisitos.md#rf21) |
| [OE3](../documento-visao/2_solucao.md#oe3) | T03 | [CP4](../documento-visao/2_solucao.md#cp4) | <span id="ep08"></span>**EP08** — Gestão de oportunidades e candidatos | US13 → [RF18](../documento-visao/8_requisitos.md#rf18)<br>US18 → [RF28](../documento-visao/8_requisitos.md#rf28) |
| [OE1](../documento-visao/2_solucao.md#oe1) | <span id="t04"></span>**T04** — Parcerias Institucionais | [CP6](../documento-visao/2_solucao.md#cp6) | <span id="ep09"></span>**EP09** — Solicitação e análise de parcerias | US19 → [RF33](../documento-visao/8_requisitos.md#rf33)<br>US20 → [RF34](../documento-visao/8_requisitos.md#rf34) |

## Regras de Negócio e Requisitos Não Funcionais

As regras de negócio e os requisitos não funcionais de cada épico já estão na tabela do [Backlog do Produto](../documento-visao/10_backlog.md), e sua relação com as características de produto está nos catálogos [8.2](../documento-visao/8_requisitos.md#82-lista-de-regras-de-negocio) e [8.3](../documento-visao/8_requisitos.md#83-lista-de-requisitos-nao-funcionais). As User Stories herdam os vínculos do seu épico, e o mapa acima mostra, ao clicar em uma RN ou RNF, quais histórias dependem dela.

## Situação do MVP na Unidade 3

Esta seção separa três coisas que não são equivalentes: o **recorte do MVP** (24 histórias, ver [backlog](../documento-visao/10_backlog.md#102-priorizacao-do-backlog-e-mvp)), a **versão apresentada na entrega da Unidade 3** e a **situação atual**. O vocabulário de objeto avaliado segue a [seção 9.3](../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas).

### 1. Versão apresentada na Unidade 3

A entrega da Unidade 3 ao professor ocorreu em **17/11/2026**. A última demonstração ao cliente antes dela foi a de [15/11](../atas-reuniao/unidade-3/15-11.md); por isso, o retrato abaixo usa essa reunião como evidência. Funcionalidades integradas entre 15/11 e 17/11 sem demonstração registrada não são contadas como demonstradas. Esta tabela é um registro histórico: a situação atual, em que a maior parte dessas histórias já está integrada, está na [subseção 4](#4-previsao-de-conclusao-e-situacao-atual).

| US | Incremento | Implementada | Teste registrado | Demonstrada ao cliente em 15/11 | Objeto avaliado na demonstração |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [US04](../user-stories/us04.md) | 2 | Sim | — | Sim, com ressalva | Integrado ponta a ponta |
| [US05](../user-stories/us05.md) | 2 | Sim | — | Não (postergada) | — |
| [US06](../user-stories/us06.md) | 2 | Sim | — | Sim | Integrado ponta a ponta |
| [US07](../user-stories/us07.md) | 2 | Sim | — | Sim | Integrado ponta a ponta |
| [US14](../user-stories/us14.md) | 2 | Sim | — | Sim, **por rota direta** | Integrado parcial |
| [US15](../user-stories/us15.md) | 2 | Sim | — | Parcialmente | Front estático |
| [US17](../user-stories/us17.md) | 2 | Sim | — | Não (postergada) | — |
| [US19](../user-stories/us19.md) | 2 | Sim | — | Não registrada | — |
| [US20](../user-stories/us20.md) | 2 | Sim | — | Não registrada | — |
| [US21](../user-stories/us21.md) | 2 | Sim | — | Sim | Tela funcional |
| [US22](../user-stories/us22.md) | 2 | Sim | — | Não (postergada) | — |
| [US23](../user-stories/us23.md) | 2 | Sim | — | Sim | Integrado ponta a ponta |
| [US02](../user-stories/us02.md) | 3 | Sim | — | Sim, **com dados fictícios** | Front estático |
| [US03](../user-stories/us03.md) | 3 | Sim | — | Sim, **com dados fictícios** | Front estático |
| [US11](../user-stories/us11.md) | 3 | Sim | Testes unitários aprovados | Não (só resultado de testes) | Back testado |
| [US12](../user-stories/us12.md) | 3 | Sim | Regra aprovada | Não (só resultado de testes) | Back testado |
| [US13](../user-stories/us13.md) | 3 | Sim | — | Não (postergada) | — |
| [US16](../user-stories/us16.md) | 3 | Sim | — | Não | — |
| [US18](../user-stories/us18.md) | 3 | Sim | — | Não | — |
| [US24](../user-stories/us24.md) | 3 | Não | — | Não | — |
| [US01](../user-stories/us01.md), [US08](../user-stories/us08.md), [US09](../user-stories/us09.md), [US10](../user-stories/us10.md) | 4 | Não (o Incremento 4 começou em 19/11) | — | — | — |

*A coluna “Teste registrado” indica apenas o que a ata de 15/11 menciona; “—” significa que a ata não registra teste, não que ele não existia.*

**Resumo da versão de 17/11:** 19 das 24 histórias estavam implementadas; ficavam de fora a US24 e as histórias do Incremento 4 (US01, US08, US09, US10). Na demonstração de 15/11, 5 foram mostradas de ponta a ponta (US04 com ressalva, US06, US07, US21, US23), 1 por rota direta (US14), 3 como tela estática ou com dados fictícios (US02, US03, US15) e 2 pelo resultado dos testes de back-end (US11, US12). As demais não foram demonstradas nessa reunião.

### 2. Jornadas demonstradas de ponta a ponta antes da entrega

| Perfil | Jornada demonstrada em 15/11 | Dependências | Não demonstrado nessa reunião |
| :--- | :--- | :--- | :--- |
| **Cliente** | Cadastro com aceite de termos (US04, US23) → login (US06) → logout (US07). | Conta criada no próprio fluxo. | Edição de perfil (US05) e catálogo com dados reais (US02, US03). Reserva e pagamento ainda não implementados. |
| **Voluntário** | Consulta da lista de oportunidades (US21). | Nenhuma: acesso público. | Acesso aos detalhes da vaga pela lista (US14, mostrada por rota direta); perfil de voluntário completo (US15), login de voluntário (US17) e candidatura (US16). |
| **Gestor** | Nenhuma jornada pela interface; cadastro e disponibilidade de pacotes mostrados pelos testes de back-end (US11, US12). | Acesso de gestor e telas administrativas. | Telas de gestão de pacotes (US11, US12), de oportunidades (US13) e do funil (US18). |

### 3. Pendências de 15/11 e evidência posterior

A ata de 15/11 encaminhou como pendentes as histórias abaixo. A evidência posterior combina as atas de validação e os checklists de critérios e DoD das issues no GitHub.

| US | Pendência em 15/11 | Evidência posterior | Situação em 30/11 |
| :--- | :--- | :--- | :--- |
| US05 | Postergada | Validada em [29/11](../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | Resolvida |
| US11 | Só back-end testado | Validada com ressalva em [22/11](../atas-reuniao/unidade-3/22-11.md); na [issue #64](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/64) só falta o critério da mensagem de sucesso (14/15) | Pendente (1 critério) |
| US12 | Só back-end testado | Validada em 22/11 e 29/11; na [issue #65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/65) falta marcar a caixa de aceite (13/14) | Resolvida |
| US13 | Postergada | Validada em 29/11, mas na [issue #66](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/66) o critério da mensagem de sucesso segue desmarcado (14/15) | A confirmar |
| US14 | Validada só por rota direta | Validada pelo caminho real em 22/11 | Resolvida |
| US15 | Fluxo incompleto | Validada com ressalvas em 22/11; na [issue #42](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/42) só falta o critério de login automático, em revisão (16/17) | Pendente (1 critério) |
| US17 | Postergada | Critérios e DoD marcados na [issue #43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/43) (14/14); sem ata da demonstração | Resolvida |
| US22 | Postergada | Critérios e DoD marcados na [issue #47](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/47) (14/14); sem ata da demonstração | Resolvida |

### 4. Previsão de conclusão e situação atual

Na reunião de 15/11, a equipe previu concluir o MVP completo em **aproximadamente duas semanas**. Esse registro é uma **previsão daquela reunião**, não uma constatação.

Situação em 30/11/2026, após a última reunião de validação da disciplina (detalhes por história nas páginas dos incrementos [2](../evidencias/ciclos/ciclo2.md#definition-of-done), [3](../evidencias/ciclos/ciclo3.md#definition-of-done) e [4](../evidencias/ciclos/ciclo4.md#definition-of-done)):

| Situação | Quantidade | Histórias |
| :--- | :--- | :--- |
| Aceitas pelo cliente | 17 | US01, US02, US03, US04, US05, US06, US07, US12, US14, US16, US17, US18, US19, US20, US21, US22, US23 |
| Pendentes de um critério | 3 | US11 e US13 (mensagem de sucesso ao salvar), US15 (login automático, em revisão) |
| Não concluídas | 4 | US08 (validada parcialmente), US09, US10, US24 |

Portanto, **o MVP não está completo em 30/11**: a maior parte das jornadas está integrada e aceita, mas restam a reserva e o pagamento, o compartilhamento e três critérios pontuais. A afirmação de MVP completo só deve ser feita quando:

1. as 24 histórias do recorte vigente tiverem aceite do cliente registrado em ata ou vídeo;
2. os demais critérios do DoD estiverem atendidos ou com exceção registrada (ver as exceções nas páginas dos incrementos);
3. as jornadas de reserva e pagamento (US08 a US10) estiverem integradas ao PagSeguro e demonstradas;
4. o MVP estiver publicado no ambiente acordado com o cliente em 29/11.

## Referências fora do MVP

Os vínculos abaixo reproduzem o [backlog geral](../documento-visao/10_backlog.md) e a [lista de histórias fora do MVP](../user-stories/fora-do-mvp.md). Eles permitem consultar os itens posteriores sem incluí-los no mapa do MVP.

| Tema | Épico | CP de origem | Histórias → RF |
| --- | --- | --- | --- |
| <span id="t05"></span>T05 — Gestão e Transparência de Projetos | <span id="ep10"></span>EP10 — Gestão de projetos | [CP1](../documento-visao/2_solucao.md#cp1) | [US25](../user-stories/us25.md) → RF01; [US26](../user-stories/us26.md) → RF02; [US27](../user-stories/us27.md) → RF03 |
| T05 | <span id="ep11"></span>EP11 — Transparência e impacto dos projetos | [CP1](../documento-visao/2_solucao.md#cp1) | [US29](../user-stories/us29.md) → RF04 |
| T03 — Voluntariado | <span id="ep12"></span>EP12 — Gestão de acesso administrativo | [CP4](../documento-visao/2_solucao.md#cp4) | [US32](../user-stories/us32.md) → [RF20](../documento-visao/8_requisitos.md#rf20) |
| <span id="t06"></span>T06 — Notificações e Engajamento | <span id="ep13"></span>EP13 — Preferências de notificações | [CP5](../documento-visao/2_solucao.md#cp5) | [US34](../user-stories/us34.md) → RF30 |
| T06 | <span id="ep14"></span>EP14 — Gestão e monitoramento de notificações | [CP5](../documento-visao/2_solucao.md#cp5) | [US35](../user-stories/us35.md) → RF31; [US36](../user-stories/us36.md) → RF32 |
