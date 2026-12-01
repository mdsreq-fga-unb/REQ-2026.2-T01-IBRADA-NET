# Resumo do Incremento 2

**Ciclo 5 · 02/11 – 08/11** · Planejamento no [cronograma](../../documento-visao/6_cronograma.md#ic2)

| Item | Registro |
|-|-|
| Escopo assumido | US04, US05, US06, US07, US14, US15, US17, US19, US20, US21, US22, US23 (CP4, CP6 e conta do cliente). |
| Versão demonstrada | Versão apresentada em [15/11](../../atas-reuniao/unidade-3/15-11.md), em ambiente de desenvolvimento. Integração à `main` pelo [PR #93](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/93). |
| Jornadas executadas de ponta a ponta | Cadastro, login e logout do cliente (US04, US06, US07) e consentimento LGPD (US23) em 15/11; detalhes de oportunidade pelo caminho real (US14) em 22/11. |
| Componentes isolados ou parciais | Em 15/11, US14 só por rota direta e US15 sem o fluxo completo. |
| Entrega da Unidade 3 | Versão de 17/11 detalhada em [Situação do MVP](../../planejamento/rastreabilidade.md#situacao-do-mvp). |
| Itens transportados | US05, US17 e US22 (não demonstradas em 15/11 e concluídas depois: US05 validada em 29/11; US17 e US22 com checklist completo nas issues); US19 e US20 (validadas em 29/11); US15 (concluída em 01/12). |

# Protótipos de Média/Alta Fidelidade

> Os protótipos foram desenvolvidos para auxiliar na representação do fluxo e do aspecto visual do produto. Pequenos ajustes não relacionados aos requisitos, como alterações de texto e cores, não foram atualizados aqui, sendo aplicados diretamente durante a implementação. Caso algum protótipo seja rejeitado, sua versão atual será arquivada e substituída pela nova.

=== "EP03 & EP05"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us04.png" alt="Protótipo da US04 e US23">
          <p class="slide-caption">US04 e US23</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us05.png" alt="Protótipo da US05">
          <p class="slide-caption">US05</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us06.png" alt="Protótipo da US06 e US17">
          <p class="slide-caption">US06 e US17</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us07.png" alt="Protótipo da US07">
          <p class="slide-caption">US07 e US22</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us15.png" alt="Protótipo da US15">
          <p class="slide-caption">US15</p>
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
          <img src="../../../assets/prototipos/us14.png" alt="Protótipo da US14">
          <p class="slide-caption">US14</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us21.png" alt="Protótipo da US21">
          <p class="slide-caption">US21</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP09"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/prototipos/us19.png" alt="Protótipo da US19">
          <p class="slide-caption">US19</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

# Diagramas de Atividade

> Alguns diagramas representam mais de uma história de usuário. Nestes casos, as histórias complementam ou representam o mesmo fluxo de atividades.

=== "EP03 & EP05"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us04_23.png" alt="Diagrama de Atividades da US04 e US23">
          <p class="slide-caption">US04 e US23</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us05.png" alt="Diagrama de Atividades da US05">
          <p class="slide-caption">US05</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us06_17.png" alt="Diagrama de Atividades da US06 e US17">
          <p class="slide-caption">US06 e US17</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us07_22.png" alt="Diagrama de Atividades da US07 e US22">
          <p class="slide-caption">US07 e US22</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us15.png" alt="Diagrama de Atividades da US15">
          <p class="slide-caption">US15</p>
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
          <img src="../../../assets/diagramas/atividades/us14_21.png" alt="Diagrama de Atividades da US14 e US21">
          <p class="slide-caption">US14 e US21</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "EP09"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us19.png" alt="Diagrama de Atividades da US19">
          <p class="slide-caption">US19</p>
        </div>
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/atividades/us20.png" alt="Diagrama de Atividades da US20">
          <p class="slide-caption">US20</p>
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
| [US04](../../planejamento/rastreabilidade.md#mapa-interativo) — Cadastrar-se como cliente | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US05](../../planejamento/rastreabilidade.md#mapa-interativo) — Visualizar e editar dados pessoais | Sim | [Ata de 08/11](../../atas-reuniao/unidade-3/08-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US06](../../planejamento/rastreabilidade.md#mapa-interativo) — Autenticar-se como cliente | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US07](../../planejamento/rastreabilidade.md#mapa-interativo) — Encerrar sessão de cliente | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US14](../../planejamento/rastreabilidade.md#mapa-interativo) — Visualizar detalhes da oportunidade | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US15](../../planejamento/rastreabilidade.md#mapa-interativo) — Criar perfil de voluntário | Sim | [Ata de 08/11](../../atas-reuniao/unidade-3/08-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US17](../../planejamento/rastreabilidade.md#mapa-interativo) — Autenticar-se como voluntário | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US19](../../planejamento/rastreabilidade.md#mapa-interativo) — Enviar solicitação de parceria | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US20](../../planejamento/rastreabilidade.md#mapa-interativo) — Visualizar solicitações de parceria | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US21](../../planejamento/rastreabilidade.md#mapa-interativo) — Consultar oportunidades abertas | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US22](../../planejamento/rastreabilidade.md#mapa-interativo) — Encerrar sessão de voluntário | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US23](../../planejamento/rastreabilidade.md#mapa-interativo) — Registrar consentimento de uso de dados | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |

# Definition of Done

Cada linha registra o resultado dos critérios do DoD para uma história. O objeto avaliado segue o vocabulário da [seção 9.3](../../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas). A coluna de RNFs indica os requisitos aplicáveis; o estado e a evidência de verificação de cada um constam na seção [Estado dos RNFs no Incremento](#estado-dos-rnfs-no-incremento), e a definição geral no catálogo de requisitos.

| História | Objeto avaliado | Aceite (ata) | Revisão e integração (PR) | Testes automatizados | RNFs aplicáveis | Status | Pendências |
|-|-|-|-|-|-|-|-|
| [US04](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada c/ ressalva (15/11); checklist completo na issue — [15/11](../../atas-reuniao/unidade-3/15-11.md) | [#57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/57), [#72](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/72), [#92](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/92) (por título — conferir) | `user`, `auth` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Critérios e DoD marcados na [issue #37](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/37) (16/16). |
| [US05](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/81) | `user` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Em 15/11 foi postergada; validada com o cliente em 29/11. Checklist completo na [issue #38](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/38). |
| [US06](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [15/11](../../atas-reuniao/unidade-3/15-11.md) | Não identificado pelo título (candidatos: [#72](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/72), [#75](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/75)) | `auth` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | — |
| [US07](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [15/11](../../atas-reuniao/unidade-3/15-11.md) | Não identificado pelo título (candidatos: [#72](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/72), [#75](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/75)) | `auth` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | — |
| [US14](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [22/11](../../atas-reuniao/unidade-3/22-11.md) | [#76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/76), [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/94) | `oportunidades` (unitários), `voluntariado` (e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Em 15/11 foi validada só por rota direta; em 22/11 o caminho real foi verificado. Critério de vaga pausada ajustado na US. Checklist completo na [issue #41](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/41). |
| [US15](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada c/ ressalvas — [22/11](../../atas-reuniao/unidade-3/22-11.md) | [#81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/81), [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/94) | `categoria`, `user` (unitários) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Na [issue #42](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/42) todos os critérios marcados em 01/12, incluindo a mensagem de sucesso no cadastro apontada em 22/11. |
| [US17](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Sem ata; checklist completo na issue — [15/11](../../atas-reuniao/unidade-3/15-11.md) | Não identificado pelo título | `auth` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Critérios e DoD marcados na [issue #43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/43) (14/14). Não há ata que registre a demonstração. |
| [US19](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/80) | `parcerias` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Validada com o cliente em 29/11; na [issue #44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/44) falta marcar a caixa de aceite do DoD (15/16). |
| [US20](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md#7-complemento-a-ata) | [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/80) | `parcerias` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Validada com o cliente em 29/11; na [issue #45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/45) falta marcar a caixa de documentação do DoD (14/15). |
| [US21](../../planejamento/rastreabilidade.md#mapa-interativo) | Tela funcional (integração não explicitada na ata) | Validada — [15/11](../../atas-reuniao/unidade-3/15-11.md) | [#70](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/70) | `oportunidades` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Confirmar se a listagem já consumia o back-end em 15/11. |
| [US22](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Sem ata; checklist completo na issue — [15/11](../../atas-reuniao/unidade-3/15-11.md) | Não identificado pelo título | `auth` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Critérios e DoD marcados na [issue #47](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/47) (14/14). Não há ata que registre a demonstração. |
| [US23](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [15/11](../../atas-reuniao/unidade-3/15-11.md) | Não identificado pelo título (candidatos: [#57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/57), [#72](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/72)) | `user` (unitários e e2e) | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | — |

## Estado dos RNFs no Incremento

Cada RNF aplicável às histórias deste incremento é classificado conforme a evidência verificada (`previsto`, `implementado`, `verificado`, `parcialmente verificado` ou `pendente`):

| RNF | Histórias vinculadas | Estado | Evidência e lacunas registradas |
|-|-|-|-|
| [RNF01](../../documento-visao/8_requisitos.md#rnf01) — Responsividade da interface | Todas do incremento (`US04`–`US07`, `US14`, `US15`, `US17`, `US19`–`US23`) | **parcialmente verificado** | Telas demonstradas ao vivo em navegador desktop nas atas de [15/11](../../atas-reuniao/unidade-3/15-11.md), [22/11](../../atas-reuniao/unidade-3/22-11.md) e [29/11](../../atas-reuniao/unidade-3/29-11.md). Sem evidência registrada de verificação em múltiplos *breakpoints* (laptop, tablet e smartphone) nem testes automatizados de interface. |
| [RNF04](../../documento-visao/8_requisitos.md#rnf04) — Autenticação e autorização | Todas do incremento (`US04`–`US07`, `US14`, `US15`, `US17`, `US19`–`US23`) | **parcialmente verificado** | Bloqueio de rotas protegidas sem login (`US07` em [15/11](../../atas-reuniao/unidade-3/15-11.md#42-autenticacao-cadastro-geral-e-lgpd-us04-us06-us07-us23); rota administrativa em [22/11](../../atas-reuniao/unidade-3/22-11.md)) e suítes `auth`, `user`, `oportunidades` e `parcerias`. Falta anexar a saída dos testes e comprovar o registro em log de tentativas não autorizadas (data/hora e rota). |
| [RNF07](../../documento-visao/8_requisitos.md#rnf07) — Disponibilidade do sistema | `US14`, `US19`, `US20`, `US21` | **pendente** | Demonstrações ocorreram em ambiente local ([15/11](../../atas-reuniao/unidade-3/15-11.md), [22/11](../../atas-reuniao/unidade-3/22-11.md), [29/11](../../atas-reuniao/unidade-3/29-11.md)). A disponibilidade mínima de 98% com monitoramento externo a cada 5 min depende da publicação acordada na [ata de 29/11](../../atas-reuniao/unidade-3/29-11.md#41-deploy-em-producao-paginas-estaticas-e-correcoes-visuais). |
| [RNF08](../../documento-visao/8_requisitos.md#rnf08) — Proteção de dados pessoais e credenciais (LGPD) | Todas do incremento (`US04`–`US07`, `US14`, `US15`, `US17`, `US19`–`US23`) | **parcialmente verificado** | Política de senha segura e consentimento LGPD (`US23`) demonstrados em [15/11](../../atas-reuniao/unidade-3/15-11.md#42-autenticacao-cadastro-geral-e-lgpd-us04-us06-us07-us23) e [22/11](../../atas-reuniao/unidade-3/22-11.md), com suítes `user` e `auth`. Falta anexar resultado da execução dos testes e validar a transmissão exclusiva via HTTPS/TLS após o deploy em ambiente publicado. |

## Exceções ao DoD

!!! warning "Proposta — confirmar com a equipe"
    As exceções abaixo foram identificadas na revisão de 30/11/2026. A justificativa e o encaminhamento precisam ser confirmados pela equipe e registrados nas issues das histórias, conforme exige a seção 9.2.

| Exceção | Histórias afetadas | Justificativa | Risco | Encaminhamento |
|-|-|-|-|-|
| Ausência de testes automatizados de interface | Todas deste incremento | O projeto não tem suíte de testes de front-end; a verificação das telas foi feita por demonstração ao cliente. | Regressões visuais ou de fluxo só são percebidas em nova demonstração. | Registrar como débito técnico; priorizar testes de interface dos fluxos de reserva e cadastro. |
| Demonstração fora do ambiente de homologação | Todas deste incremento | Não havia ambiente de homologação publicado; as demonstrações ocorreram em ambiente de desenvolvimento ou local. | O comportamento pode diferir no ambiente publicado. | Repetir a verificação das jornadas principais após a publicação do MVP ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md)). |
| Resultado da execução dos testes não registrado | Histórias com suíte de back-end | As suítes existem no repositório, mas o resultado da execução não foi anexado aos PRs ou às issues. | Não é possível comprovar que os testes passavam no momento do aceite. | Anexar a saída da execução (ou da integração contínua) ao PR de fechamento do incremento. |
| Verificação do RNF07 (disponibilidade de 98%) não comprovada | US14, US19, US20, US21 | Demonstração pontual e testes locais não comprovam disponibilidade contínua em produção com monitoramento externo a cada 5 minutos. | Indisponibilidade ou instabilidade do ambiente publicado permanecerem sem detecção nem comprovação do compromisso de 98%. | Não considerar o RNF07 atendido genericamente; após publicar no ambiente acordado ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md)), configurar monitoramento externo a cada 5 minutos, registrar as medições por um período e documentar esta exceção nas issues correspondentes. |

## Documentação

O [Catálogo](../../planejamento/rastreabilidade.md#mapa-interativo) é atualizado conforme as caixas de seleção dos critérios de aceitação das issues. O status acima prevalece sobre a marcação das caixas quando houver divergência.
