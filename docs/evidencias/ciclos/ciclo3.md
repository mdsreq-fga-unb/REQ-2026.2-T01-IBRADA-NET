# Resumo do Incremento 3

**Ciclo 6 · 09/11 – 18/11** · Planejamento no [cronograma](../../documento-visao/6_cronograma.md#ic3)

| Item | Registro |
|-|-|
| Escopo assumido | US02, US03, US11, US12, US13, US16, US18, US24 (CP3 e CP4). |
| Versão demonstrada | Telas estáticas e back-end testado em [15/11](../../atas-reuniao/unidade-3/15-11.md); versão integrada demonstrada com a conta `gestor 01` em [22/11](../../atas-reuniao/unidade-3/22-11.md). |
| Jornadas executadas de ponta a ponta | Controle de disponibilidade (US12), candidatura (US16) e funil de candidatos (US18) em 22/11. Cadastro de pacote (US11) e de oportunidade (US13) com ressalva. |
| Componentes isolados ou parciais | US02 e US03 validadas apenas com dados estáticos; US11 e US12 apenas como back-end testado em 15/11; US24 sem a descrição resumida. |
| Itens transportados | US02, US03, US12, US13, US16 e US18 para a reunião de 29/11, onde foram validadas; US11 (mensagem de sucesso) segue pendente; US24 (critério 2) foi concluída depois. |

# Protótipos de Média/Alta Fidelidade

> Os protótipos foram desenvolvidos para auxiliar na representação do fluxo e do aspecto visual do produto. Pequenos ajustes não relacionados aos requisitos, como alterações de texto e cores, não foram atualizados aqui, sendo aplicados diretamente durante a implementação. Caso algum protótipo seja rejeitado, sua versão atual será arquivada e substituída pela nova.

=== "EP02"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us02.png" alt="Protótipo da US02">
          <p class="slide-caption">US02</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us03.png" alt="Protótipo da US03">
          <p class="slide-caption">US03</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us24.svg" alt="Protótipo de baixa fidelidade da US24">
          <p class="slide-caption">US24 (baixa fidelidade)</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP05"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us11.png" alt="Protótipo da US11 e US12">
          <p class="slide-caption">US11 e US12</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP07"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us16.png" alt="Protótipo da US16">
          <p class="slide-caption">US16</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP08"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us18.png" alt="Protótipo da US18">
          <p class="slide-caption">US18, US13 e US28</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

# Diagramas de Atividade

> Alguns diagramas representam mais de uma história de usuário. Nestes casos, as histórias complementam ou representam o mesmo fluxo de atividades.

=== "EP02"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us02_03.png" alt="Diagrama de Atividades da US02, US03">
          <p class="slide-caption">US02 e US03</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us24.png" alt="Diagrama de Atividades da US24">
          <p class="slide-caption">US24</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP05"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us11.png" alt="Diagrama de Atividades da US11">
          <p class="slide-caption">US11</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us12.png" alt="Diagrama de Atividades da US12">
          <p class="slide-caption">US12</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP07"

    **US16 — Candidatar-se a uma oportunidade**

    ```mermaid
    flowchart TD
        A([Início]) --> B[Visitante abre a oportunidade]
        B --> C{Está autenticado?}
        C -- Não --> D[Redireciona para o login] --> B
        C -- Sim --> E{Tem perfil de voluntário?}
        E -- Não --> F[Completa o perfil em Minha conta] --> G[Retorna à oportunidade]
        G --> H
        E -- Sim --> H{Oportunidade aberta?}
        H -- Não --> I[Exibe erro: oportunidade encerrada] --> Z([Fim])
        H -- Sim --> J{Já se candidatou?}
        J -- Sim --> K[Exibe erro: candidatura duplicada] --> Z
        J -- Não --> L[Informa experiência na área e mensagem opcional]
        L --> M[Envia a candidatura]
        M --> N[Registra com status Inscrito no funil - US18]
        N --> O[Exibe mensagem de sucesso e marca Candidatura enviada]
        O --> Z
    ```

=== "EP08"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us13.png" alt="Diagrama de Atividades da US13">
          <p class="slide-caption">US13</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us18.png" alt="Diagrama de Atividades da US18">
          <p class="slide-caption">US18</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us28.png" alt="Diagrama de Atividades da US28">
          <p class="slide-caption">US28</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

# Definition of Ready

!!! note "Registro retroativo"
    Este registro foi feito em 30/11/2026 a partir das atas e das issues, depois da construção. A estimativa pelo formulário padrão da equipe não foi localizada nos registros; por isso, nenhuma história é apresentada como tendo a DoR integralmente atendida. Para os próximos ciclos, o resultado deve ser registrado no momento da seleção da história.

| História | Critérios verificáveis | Protótipo validado | Regras de negócio | Estimativa | Resultado |
|-|-|-|-|-|-|
| [US02](../../planejamento/rastreabilidade.md#mapa-interativo) — Visualizar catálogo de ecoturismo | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US03](../../planejamento/rastreabilidade.md#mapa-interativo) — Visualizar detalhes de pacote de ecoturismo | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US11](../../planejamento/rastreabilidade.md#mapa-interativo) — Cadastrar pacote de ecoturismo | Sim | [Ata de 08/11](../../atas-reuniao/unidade-3/08-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US12](../../planejamento/rastreabilidade.md#mapa-interativo) — Controlar disponibilidade de pacotes | Sim | [Ata de 08/11](../../atas-reuniao/unidade-3/08-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US13](../../planejamento/rastreabilidade.md#mapa-interativo) — Cadastrar oportunidade de voluntariado | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US28](../../planejamento/rastreabilidade.md#mapa-interativo) — Controlar disponibilidade de oportunidades | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US16](../../planejamento/rastreabilidade.md#mapa-interativo) — Candidatar-se a uma oportunidade | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US18](../../planejamento/rastreabilidade.md#mapa-interativo) — Visualizar candidatos em funil | Sim | [Ata de 08/11](../../atas-reuniao/unidade-3/08-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US24](../../planejamento/rastreabilidade.md#mapa-interativo) — Compartilhar pacote de ecoturismo | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |

# Definition of Done

Cada linha registra o resultado dos critérios do DoD para uma história. O objeto avaliado segue o vocabulário da [seção 9.3](../../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas). A coluna de RNFs indica os requisitos aplicáveis; a condição de verificação de cada um é tratada no catálogo de requisitos.

| História | Objeto avaliado | Aceite (ata) | Revisão e integração (PR) | Testes automatizados | RNFs aplicáveis | Status | Pendências |
|-|-|-|-|-|-|-|-|
| [US02](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/79), [#87](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/87) | `experiencias` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF03](../../documento-visao/8_requisitos.md#rnf03), [RNF07](../../documento-visao/8_requisitos.md#rnf07) | **Aceita pelo cliente** | Em 15/11 só com dados estáticos; validada com dados integrados em 29/11. Checklist completo na [issue #59](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/59). |
| [US03](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/79), [#87](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/87) | `experiencias` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF03](../../documento-visao/8_requisitos.md#rnf03), [RNF07](../../documento-visao/8_requisitos.md#rnf07) | **Aceita pelo cliente** | Em 15/11 só com dados estáticos; validada em 29/11. Checklist completo na [issue #60](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/60). |
| [US11](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada c/ ressalva — [22/11](../../atas-reuniao/unidade-3/22-11.md) | [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/79) | `experiencias` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04) | **Não concluída** | Na [issue #64](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/64) só falta o critério da mensagem de sucesso ao salvar (14/15). |
| [US12](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/79) | `experiencias` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04) | **Aceita pelo cliente** | Validada em 22/11 e 29/11; na [issue #65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/65) falta marcar a caixa de aceite do DoD (13/14). |
| [US13](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#82](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/82), [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/94) | `oportunidades` (unitários), `voluntariado` (e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Não concluída** | Validada em 29/11, mas na [issue #66](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/66) o critério da mensagem de sucesso ao salvar segue desmarcado (14/15). Confirmar se foi atendido. |
| [US16](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/94) | `oportunidades` (unitários), `voluntariado` (e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Validada em 22/11; caixas do DoD conferidas em 29/11. Checklist completo na [issue #67](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/67). |
| [US18](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/94) | `funil` (unitários) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Validada em 22/11; caixas do DoD conferidas em 29/11. Melhoria de rolagem anotada. Checklist completo na [issue #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/68). |
| [US24](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Pendente em 29/11; checklist completo na issue — [29/11](../../atas-reuniao/unidade-3/29-11.md) | Não identificado pelo título (candidato: [#120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/120)) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF03](../../documento-visao/8_requisitos.md#rnf03), [RNF07](../../documento-visao/8_requisitos.md#rnf07) | **Aceita pelo cliente** | Descrição resumida incluída; critérios e DoD marcados na [issue #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/69) (14/14). |

## Exceções ao DoD

!!! warning "Proposta — confirmar com a equipe"
    As exceções abaixo foram identificadas na revisão de 30/11/2026. A justificativa e o encaminhamento precisam ser confirmados pela equipe e registrados nas issues das histórias, conforme exige a seção 9.2.

| Exceção | Histórias afetadas | Justificativa | Risco | Encaminhamento |
|-|-|-|-|-|
| Ausência de testes automatizados de interface | Todas deste incremento | O projeto não tem suíte de testes de front-end; a verificação das telas foi feita por demonstração ao cliente. | Regressões visuais ou de fluxo só são percebidas em nova demonstração. | Registrar como débito técnico; priorizar testes de interface dos fluxos de reserva e cadastro. |
| Demonstração fora do ambiente de homologação | Todas deste incremento | Não havia ambiente de homologação publicado; as demonstrações ocorreram em ambiente de desenvolvimento ou local. | O comportamento pode diferir no ambiente publicado. | Repetir a verificação das jornadas principais após a publicação do MVP ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md)). |
| Resultado da execução dos testes não registrado | Histórias com suíte de back-end | As suítes existem no repositório, mas o resultado da execução não foi anexado aos PRs ou às issues. | Não é possível comprovar que os testes passavam no momento do aceite. | Anexar a saída da execução (ou da integração contínua) ao PR de fechamento do incremento. |

## Documentação

O [Catálogo](../../planejamento/rastreabilidade.md#mapa-interativo) é atualizado conforme as caixas de seleção dos critérios de aceitação das issues. O status acima prevalece sobre a marcação das caixas quando houver divergência.
