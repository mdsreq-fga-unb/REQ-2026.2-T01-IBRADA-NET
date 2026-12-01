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
| [OE2](../documento-visao/2_solucao.md#oe2) | <span id="t02"></span>**T02** — Ecoturismo e Reservas | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep02"></span>**EP02** — Descoberta de pacotes | US02 → [RF06](../documento-visao/8_requisitos.md#rf06)<br>US03 → [RF07](../documento-visao/8_requisitos.md#rf07)<br>US24 → [RF36](../documento-visao/8_requisitos.md#rf36) |
| [OE2](../documento-visao/2_solucao.md#oe2) | T02 | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep03"></span>**EP03** — Conta do cliente | US04 → [RF08](../documento-visao/8_requisitos.md#rf08)<br>US05 → [RF09](../documento-visao/8_requisitos.md#rf09)<br>US06 → [RF10](../documento-visao/8_requisitos.md#rf10)<br>US07 → [RF11](../documento-visao/8_requisitos.md#rf11)<br>US23 → [RF29](../documento-visao/8_requisitos.md#rf29) |
| [OE2](../documento-visao/2_solucao.md#oe2) | T02 | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep04"></span>**EP04** — Reserva e pagamento | US08 → [RF12](../documento-visao/8_requisitos.md#rf12)<br>US09 → [RF13](../documento-visao/8_requisitos.md#rf13)<br>US10 → [RF14](../documento-visao/8_requisitos.md#rf14) |
| [OE2](../documento-visao/2_solucao.md#oe2) | T02 | [CP3](../documento-visao/2_solucao.md#cp3) | <span id="ep05"></span>**EP05** — Gestão de pacotes | US11 → [RF15](../documento-visao/8_requisitos.md#rf15)<br>US12 → [RF17](../documento-visao/8_requisitos.md#rf17) |
| [OE3](../documento-visao/2_solucao.md#oe3) | <span id="t03"></span>**T03** — Voluntariado | [CP4](../documento-visao/2_solucao.md#cp4) | <span id="ep06"></span>**EP06** — Conta e perfil do voluntário | US15 → [RF23](../documento-visao/8_requisitos.md#rf23)<br>US17 → [RF26](../documento-visao/8_requisitos.md#rf26)<br>US22 → [RF27](../documento-visao/8_requisitos.md#rf27) |
| [OE3](../documento-visao/2_solucao.md#oe3) | T03 | [CP4](../documento-visao/2_solucao.md#cp4) | <span id="ep07"></span>**EP07** — Descoberta e candidatura | US14 → [RF22](../documento-visao/8_requisitos.md#rf22)<br>US16 → [RF25](../documento-visao/8_requisitos.md#rf25)<br>US21 → [RF21](../documento-visao/8_requisitos.md#rf21) |
| [OE3](../documento-visao/2_solucao.md#oe3) | T03 | [CP4](../documento-visao/2_solucao.md#cp4) | <span id="ep08"></span>**EP08** — Gestão de oportunidades e candidatos | US13 → [RF18](../documento-visao/8_requisitos.md#rf18)<br>US18 → [RF28](../documento-visao/8_requisitos.md#rf28)<br>US28 → [RF38](../documento-visao/8_requisitos.md#rf38) |
| [OE1](../documento-visao/2_solucao.md#oe1) | <span id="t04"></span>**T04** — Parcerias Institucionais | [CP6](../documento-visao/2_solucao.md#cp6) | <span id="ep09"></span>**EP09** — Solicitação e análise de parcerias | US19 → [RF33](../documento-visao/8_requisitos.md#rf33)<br>US20 → [RF34](../documento-visao/8_requisitos.md#rf34) |

## Regras de Negócio e Requisitos Não Funcionais

As regras de negócio e os requisitos não funcionais de cada épico já estão na tabela do [Backlog do Produto](../documento-visao/10_backlog.md), e sua relação com as características de produto está nos catálogos [8.2](../documento-visao/8_requisitos.md#82-lista-de-regras-de-negocio) e [8.3](../documento-visao/8_requisitos.md#83-lista-de-requisitos-nao-funcionais). As User Stories herdam os vínculos do seu épico, e o mapa acima mostra, ao clicar em uma RN ou RNF, quais histórias dependem dela. O catálogo é a fonte vigente dos identificadores: RN04 trata da filtragem de candidatos; RN05 trata de notificações por e-mail da CP5 e não se vincula às histórias do MVP. Os dados do mapa devem ser mantidos em conformidade com essa fonte.

## Situação do MVP

O recorte do MVP tem 24 histórias ([backlog](../documento-visao/10_backlog.md#102-priorizacao-do-backlog-e-mvp)). Esta seção registra o que estava implementado e demonstrado em cada entrega; o detalhe por história, com DoR e DoD, está nas páginas dos incrementos [2](../evidencias/ciclos/ciclo2.md#definition-of-done), [3](../evidencias/ciclos/ciclo3.md#definition-of-done) e [4](../evidencias/ciclos/ciclo4.md#definition-of-done). Os níveis de objeto avaliado seguem a [seção 9.3](../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas).

### Entrega da Unidade 3 (17/11/2026)

Na entrega, **19 das 24 histórias estavam implementadas**; faltavam a US24 e as do Incremento 4, iniciado em 19/11. A evidência de demonstração é a reunião de [15/11](../atas-reuniao/unidade-3/15-11.md), a última com o cliente antes da entrega:

| Como foi demonstrada em 15/11 | Histórias |
| :--- | :--- |
| Integrada, de ponta a ponta | [US04](../user-stories/us04.md), [US06](../user-stories/us06.md), [US07](../user-stories/us07.md), [US21](../user-stories/us21.md), [US23](../user-stories/us23.md) (US04 com ressalva) |
| Integrada, por rota direta | [US14](../user-stories/us14.md) |
| Tela com dados fictícios | [US02](../user-stories/us02.md), [US03](../user-stories/us03.md), [US15](../user-stories/us15.md) |
| Resultado de testes de back-end, sem tela | [US11](../user-stories/us11.md), [US12](../user-stories/us12.md) |
| Implementada, não demonstrada | [US05](../user-stories/us05.md), [US13](../user-stories/us13.md), [US16](../user-stories/us16.md), [US17](../user-stories/us17.md), [US18](../user-stories/us18.md), [US19](../user-stories/us19.md), [US20](../user-stories/us20.md), [US22](../user-stories/us22.md) |
| Não implementada | [US24](../user-stories/us24.md), [US01](../user-stories/us01.md), [US08](../user-stories/us08.md), [US09](../user-stories/us09.md), [US10](../user-stories/us10.md) |

A única jornada demonstrada de ponta a ponta foi a do **cliente**: cadastro com aceite de termos, login e logout, sem dependências além da conta criada no próprio fluxo. O voluntário viu a lista de oportunidades e os detalhes da vaga por rota direta; as telas de gestor não foram demonstradas. A conclusão do MVP “em aproximadamente duas semanas”, registrada na ata, era uma previsão daquela reunião.

### Situação atual (30/11/2026)

Com a integração da `developer` à `main` ([PR #136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/136)), a evidência combina as atas de [22/11](../atas-reuniao/unidade-3/22-11.md) e [29/11](../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) com os checklists das issues:

| Situação | Histórias | O que falta |
| :--- | :--- | :--- |
| Concluídas (checklist completo) | [US01](../user-stories/us01.md), [US02](../user-stories/us02.md), [US03](../user-stories/us03.md), [US04](../user-stories/us04.md), [US05](../user-stories/us05.md), [US06](../user-stories/us06.md), [US07](../user-stories/us07.md), [US08](../user-stories/us08.md), [US14](../user-stories/us14.md), [US16](../user-stories/us16.md), [US17](../user-stories/us17.md), [US18](../user-stories/us18.md), [US21](../user-stories/us21.md), [US22](../user-stories/us22.md), [US23](../user-stories/us23.md), [US24](../user-stories/us24.md) | — |
| Validadas, com uma caixa do DoD por marcar | [US12](../user-stories/us12.md), [US19](../user-stories/us19.md), [US20](../user-stories/us20.md) | Aceite ([#65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/65), [#44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/44)); documentação ([#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/45)) |
| Falta um critério de aceitação | [US11](../user-stories/us11.md), [US13](../user-stories/us13.md), [US15](../user-stories/us15.md) | Mensagem de sucesso ao salvar ([#64](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/64), [#66](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/66)); login automático, com redação em revisão ([#42](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/42)) |
| Em andamento | [US09](../user-stories/us09.md), [US10](../user-stories/us10.md) | Resumo e confirmação da reserva ([#62](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/62)); encaminhamento ao PagSeguro e status do pagamento ([#63](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/63)) |

O MVP será considerado completo quando as 24 histórias tiverem critérios e DoD atendidos ou com exceção registrada, a reserva e o pagamento (US09, US10) forem demonstrados ao cliente e o sistema estiver publicado no ambiente acordado em 29/11.

Quanto aos requisitos não funcionais transversais e de integração do MVP, o **[RNF07](../documento-visao/8_requisitos.md#rnf07)** (disponibilidade mínima de 98% aferida por monitoramento externo a cada 5 minutos) não é comprovado por demonstração pontual ou teste local, permanecendo pendente/registrado como exceção ao DoD nas histórias vinculadas (`US01`, `US02`, `US03`, `US14`, `US16`, `US19`, `US20`, `US21` e `US24`) até a publicação do ambiente apropriado e a apuração contínua; da mesma forma, o **[RNF05](../documento-visao/8_requisitos.md#rnf05)** (processamento idempotente de notificações de pagamento) permanece pendente de verificação integrada com o provedor externo na `US10`, pois a existência de back-end ou teste isolado não comprova o comportamento com o gateway. O detalhamento por RNF e suas evidências constam nas páginas dos incrementos [2](../evidencias/ciclos/ciclo2.md#estado-dos-rnfs-no-incremento), [3](../evidencias/ciclos/ciclo3.md#estado-dos-rnfs-no-incremento) e [4](../evidencias/ciclos/ciclo4.md#estado-dos-rnfs-no-incremento). Já **[RNF06](../documento-visao/8_requisitos.md#rnf06)** e **[RNF10](../documento-visao/8_requisitos.md#rnf10)** permanecem fora do MVP (aplicáveis apenas ao produto completo).

## Referências fora do MVP

Os vínculos abaixo reproduzem o [backlog geral](../documento-visao/10_backlog.md) e a [lista de histórias fora do MVP](../user-stories/fora-do-mvp.md). Eles permitem consultar os itens posteriores sem incluí-los no mapa do MVP.

| Tema | Épico | CP de origem | Histórias → RF |
| --- | --- | --- | --- |
| <span id="t05"></span>T05 — Gestão e Transparência de Projetos | <span id="ep10"></span>EP10 — Gestão de projetos | [CP1](../documento-visao/2_solucao.md#cp1) | [US25](../user-stories/us25.md) → RF01; [US26](../user-stories/us26.md) → RF02; [US27](../user-stories/us27.md) → RF03 |
| T05 | <span id="ep11"></span>EP11 — Transparência e impacto dos projetos | [CP1](../documento-visao/2_solucao.md#cp1) | [US29](../user-stories/us29.md) → RF04 |
| T03 — Voluntariado | <span id="ep12"></span>EP12 — Gestão de acesso administrativo | [CP4](../documento-visao/2_solucao.md#cp4) | [US32](../user-stories/us32.md) → [RF20](../documento-visao/8_requisitos.md#rf20) |
| <span id="t06"></span>T06 — Notificações e Engajamento | <span id="ep13"></span>EP13 — Preferências de notificações | [CP5](../documento-visao/2_solucao.md#cp5) | [US34](../user-stories/us34.md) → RF30 |
| T06 | <span id="ep14"></span>EP14 — Gestão e monitoramento de notificações | [CP5](../documento-visao/2_solucao.md#cp5) | [US35](../user-stories/us35.md) → RF31; [US36](../user-stories/us36.md) → RF32 |
