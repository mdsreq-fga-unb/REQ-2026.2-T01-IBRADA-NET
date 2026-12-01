# Rastreabilidade do Produto

Esta página reúne, em um só lugar, como os itens do planejamento se relacionam para as histórias do **MVP**. Cada nível do backlog se liga a um nível dos objetivos e requisitos do produto, e as páginas das [User Stories](#mapa-interativo) apontam para os itens já existentes na documentação, sem repetir suas descrições.

Os níveis e suas relações (Tema → OE, Épico → CP, User Story → RF) estão descritos na seção [10.1.1 do Backlog](../documento-visao/10_backlog.md#1011-composicao-e-rastreabilidade-do-backlog).

!!! info "Escopo desta página"
    O mapa interativo e a visão consolidada apresentam as 25 histórias atualmente incluídas no MVP, incluindo US28/RF38 já acrescentada ao backlog e ao cronograma. As 12 histórias restantes estão listadas em [User Stories fora do MVP](../user-stories/fora-do-mvp.md), sem critérios de aceitação por enquanto. RF20 → US32 → EP12 → CP4 permanece fora do mapa interativo porque não integra o MVP; RF36 → US24 → EP02 → CP3 integra o MVP e aparece no mapa e na tabela.

## Mapa Interativo

Navegue pelo caminho **Objetivo → Tema → Épico → User Story**. Clique em qualquer item para abrir os detalhes, inclusive características de produto, regras de negócio e requisitos não funcionais.

!!! note "Sobre os critérios de aceitação"
    O mapa (`mapa/dados.js`) é a fonte vigente do texto dos critérios. As issues registram marcações de execução, lidas por seção (critérios, DoR e DoD) e texto correspondente, sem associação por posição. Critérios novos, alterados ou ambíguos não herdam marcações. As páginas das histórias são propagadas por `node scripts/sincronizar-historias.cjs`; `--check` confere a correspondência.

<div id="mapa-rastreabilidade" data-base="../../"></div>

<link rel="stylesheet" href="../mapa/mapa.css">

<script src="../mapa/dados.js"></script>

<script src="../mapa/checklists.js"></script>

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

O recorte vigente do MVP tem 25 histórias, incluindo a US28 ([backlog](../documento-visao/10_backlog.md#102-priorizacao-do-backlog-e-mvp)). Esta seção registra o que estava implementado e demonstrado em cada entrega; o detalhe por história, com DoR e DoD, está nas páginas dos incrementos [2](../evidencias/ciclos/ciclo2.md#definition-of-done), [3](../evidencias/ciclos/ciclo3.md#definition-of-done) e [4](../evidencias/ciclos/ciclo4.md#definition-of-done). Os níveis de objeto avaliado seguem a [seção 9.3](../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas).

### Entrega da Unidade 3 (17/11/2026)

Na entrega, **19 das 24 histórias então consideradas estavam implementadas**; faltavam a US24 e as do Incremento 4, iniciado em 19/11. A evidência de demonstração é a reunião de [15/11](../atas-reuniao/unidade-3/15-11.md), a última com o cliente antes da entrega:

| Como foi demonstrada em 15/11 | Histórias |
| :--- | :--- |
| Integrada, de ponta a ponta | [US04](#mapa-interativo), [US06](#mapa-interativo), [US07](#mapa-interativo), [US21](#mapa-interativo), [US23](#mapa-interativo) (US04 com ressalva) |
| Integrada, por rota direta | [US14](#mapa-interativo) |
| Tela com dados fictícios | [US02](#mapa-interativo), [US03](#mapa-interativo), [US15](#mapa-interativo) |
| Resultado de testes de back-end, sem tela | [US11](#mapa-interativo), [US12](#mapa-interativo) |
| Implementada, não demonstrada | [US05](#mapa-interativo), [US13](#mapa-interativo), [US16](#mapa-interativo), [US17](#mapa-interativo), [US18](#mapa-interativo), [US19](#mapa-interativo), [US20](#mapa-interativo), [US22](#mapa-interativo) |
| Não implementada | [US24](#mapa-interativo), [US01](#mapa-interativo), [US08](#mapa-interativo), [US09](#mapa-interativo), [US10](#mapa-interativo) |

A única jornada demonstrada de ponta a ponta foi a do **cliente**: cadastro com aceite de termos, login e logout, sem dependências além da conta criada no próprio fluxo. O voluntário viu a lista de oportunidades e os detalhes da vaga por rota direta; as telas de gestor não foram demonstradas. A conclusão do MVP “em aproximadamente duas semanas”, registrada na ata, era uma previsão daquela reunião.

### Situação registrada em 30/11/2026, antes da sincronização da #118

Com a integração da `developer` à `main` ([PR #136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/136)), a evidência combina as atas de [22/11](../atas-reuniao/unidade-3/22-11.md) e [29/11](../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) com os checklists das issues. O quadro abaixo preserva o resultado daquela consulta e não atesta os critérios complementados nesta revisão:

| Situação | Histórias | O que falta |
| :--- | :--- | :--- |
| Concluídas (checklist completo) | [US01](#mapa-interativo), [US02](#mapa-interativo), [US03](#mapa-interativo), [US04](#mapa-interativo), [US05](#mapa-interativo), [US06](#mapa-interativo), [US07](#mapa-interativo), [US08](#mapa-interativo), [US14](#mapa-interativo), [US16](#mapa-interativo), [US17](#mapa-interativo), [US18](#mapa-interativo), [US21](#mapa-interativo), [US22](#mapa-interativo), [US23](#mapa-interativo), [US24](#mapa-interativo) | — |
| Validadas, com uma caixa do DoD por marcar | [US12](#mapa-interativo), [US19](#mapa-interativo), [US20](#mapa-interativo) | Aceite ([#65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/65), [#44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/44)); documentação ([#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/45)) |
| Falta um critério de aceitação | [US11](#mapa-interativo), [US13](#mapa-interativo), [US15](#mapa-interativo) | Mensagem de sucesso ao salvar ([#64](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/64), [#66](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/66)); login automático, com redação em revisão ([#42](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/42)) |
| Em andamento | [US09](#mapa-interativo), [US10](#mapa-interativo) | Resumo e confirmação da reserva ([#62](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/62)); encaminhamento ao PagSeguro e status do pagamento ([#63](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/63)) |

### Situação final em 01/12/2026 (encerramento da disciplina)

Após a validação assíncrona de 30/11 ([ata de 29/11, seção 8](../atas-reuniao/unidade-3/29-11.md#8-registro-de-validacao-assincrona-30112026)), o quadro acima fica superado da seguinte forma:

| Situação | Histórias | Observação |
| :--- | :--- | :--- |
| Validadas com o cliente e com critérios marcados nas issues | [US01](#mapa-interativo), [US02](#mapa-interativo), [US03](#mapa-interativo), [US04](#mapa-interativo), [US05](#mapa-interativo), [US06](#mapa-interativo), [US07](#mapa-interativo), [US08](#mapa-interativo), [US09](#mapa-interativo), [US10](#mapa-interativo), [US11](#mapa-interativo), [US12](#mapa-interativo), [US13](#mapa-interativo), [US14](#mapa-interativo), [US15](#mapa-interativo), [US16](#mapa-interativo), [US17](#mapa-interativo), [US18](#mapa-interativo), [US19](#mapa-interativo), [US20](#mapa-interativo), [US21](#mapa-interativo), [US22](#mapa-interativo), [US23](#mapa-interativo), [US24](#mapa-interativo), [US28](#mapa-interativo) | US09 e US10 validadas por vídeo e formulário em 30/11 (4/4 e 5/5 critérios); US10 em checkout simulado. MVP publicado em <https://req-2026-2-t01-ibrada-net.vercel.app/>. |

!!! note "US28 e complementos sincronizados"
    A US28 já integra o backlog e o cronograma; sua página reproduz o mapa e a issue #126, sem presumir aceite funcional. As contagens das entregas anteriores foram preservadas como histórico. As tabelas de status acima registram as versões avaliadas; complementos da issue #118 exigem evidência própria e não herdam automaticamente o aceite anterior.

Quanto aos requisitos não funcionais transversais e de integração do MVP, o **[RNF07](../documento-visao/8_requisitos.md#rnf07)** (disponibilidade mínima de 98% aferida por monitoramento externo a cada 5 minutos) não é comprovado por demonstração pontual ou teste local, permanecendo pendente/registrado como exceção ao DoD nas histórias vinculadas (`US01`, `US02`, `US03`, `US14`, `US16`, `US19`, `US20`, `US21` e `US24`) até a publicação do ambiente apropriado e a apuração contínua; da mesma forma, o **[RNF05](../documento-visao/8_requisitos.md#rnf05)** (processamento idempotente de notificações de pagamento) permanece pendente de verificação integrada com o provedor externo na `US10`, pois a existência de back-end ou teste isolado não comprova o comportamento com o gateway. O detalhamento por RNF e suas evidências constam nas páginas dos incrementos [2](../evidencias/ciclos/ciclo2.md#estado-dos-rnfs-no-incremento), [3](../evidencias/ciclos/ciclo3.md#estado-dos-rnfs-no-incremento) e [4](../evidencias/ciclos/ciclo4.md#estado-dos-rnfs-no-incremento). Já **[RNF06](../documento-visao/8_requisitos.md#rnf06)** e **[RNF10](../documento-visao/8_requisitos.md#rnf10)** permanecem fora do MVP (aplicáveis apenas ao produto completo).

## Referências fora do MVP

Os vínculos abaixo reproduzem o [backlog geral](../documento-visao/10_backlog.md) e a [lista de histórias fora do MVP](../user-stories/fora-do-mvp.md). Eles permitem consultar os itens posteriores sem incluí-los no mapa do MVP.

| Tema | Épico | CP de origem | Histórias → RF |
| --- | --- | --- | --- |
| <span id="t05"></span>T05 — Gestão e Transparência de Projetos | <span id="ep10"></span>EP10 — Gestão de projetos | [CP1](../documento-visao/2_solucao.md#cp1) | [US25](#mapa-interativo) → RF01; [US26](#mapa-interativo) → RF02; [US27](#mapa-interativo) → RF03 |
| T05 | <span id="ep11"></span>EP11 — Transparência e impacto dos projetos | [CP1](../documento-visao/2_solucao.md#cp1) | [US29](#mapa-interativo) → RF04 |
| T03 — Voluntariado | <span id="ep12"></span>EP12 — Gestão de acesso administrativo | [CP4](../documento-visao/2_solucao.md#cp4) | [US32](#mapa-interativo) → [RF20](../documento-visao/8_requisitos.md#rf20) |
| <span id="t06"></span>T06 — Notificações e Engajamento | <span id="ep13"></span>EP13 — Preferências de notificações | [CP5](../documento-visao/2_solucao.md#cp5) | [US34](#mapa-interativo) → RF30 |
| T06 | <span id="ep14"></span>EP14 — Gestão e monitoramento de notificações | [CP5](../documento-visao/2_solucao.md#cp5) | [US35](#mapa-interativo) → RF31; [US36](#mapa-interativo) → RF32 |
