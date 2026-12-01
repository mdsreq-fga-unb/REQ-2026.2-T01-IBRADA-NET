# Resumo do Incremento 4

**Ciclo 7 · 19/11 – 24/11** · Planejamento no [cronograma](../../documento-visao/6_cronograma.md#ic4)

| Item | Registro |
|-|-|
| Escopo assumido | US01, US08, US09, US10 (CP2 e CP3). |
| Versão demonstrada | Ambiente local, em [29/11](../../atas-reuniao/unidade-3/29-11.md); US09 e US10 por vídeo em [30/11](../../atas-reuniao/unidade-3/29-11.md#8-registro-de-validacao-assincrona-30112026). |
| Jornadas executadas de ponta a ponta | Triagem com encaminhamento ao WhatsApp (US01) e reserva (US08) em 29/11; revisão da reserva (US09) e pagamento em checkout simulado (US10) em 30/11. |
| Componentes isolados ou parciais | Em 29/11 a US09 falhou ao avançar e bloqueou a US10; o erro foi corrigido antes da validação de 30/11. O pagamento ([PR #130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/130)) foi validado em checkout simulado, sem o gateway real. |
| Itens transportados | Nenhum. US08, US09, US10 e o critério 2 da US24 (Incremento 3) foram concluídos até 30/11. Ficam para depois da disciplina apenas as verificações do RNF05 e do RNF07 (ver exceções abaixo). |

> O Incremento 4 não produziu novos protótipos nesta página: os fluxos de reserva, pagamento e triagem foram prototipados e validados na sessão de [01/11](../../atas-reuniao/unidade-3/01-11.md) (ver [Incremento 1](ciclo1.md)).

# Diagramas

=== "Sistema de Triagem"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/us01.png" alt="Diagrama de Fluxo da US01">
          <p class="slide-caption">Diagrama de fluxo da US01 - sistema de triagem  (feito com assistência de IA).</p>
        </div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>

=== "Sistema de Pagamento"

    <div class="swiper ibrada-carousel">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../../assets/diagramas/us08_09_10.png" alt="Diagrama de Fluxo da US08 US09 e US10">
          <p class="slide-caption">Diagrama de fluxo simplificado da US08, US09, US10 - sistema de pagamento.</p>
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
| [US01](../../planejamento/rastreabilidade.md#mapa-interativo) — Realizar triagem | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US08](../../planejamento/rastreabilidade.md#mapa-interativo) — Reservar pacote de ecoturismo | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Exceção: estados da reserva e da transação, cancelamento e reembolso continuavam pendentes na [análise de domínio](../analise-dominio.md). A construção seguiu com as regras técnicas definidas nos critérios (transação ACID, retenção de 30 minutos, gateway externo). Encaminhamento: validar essas regras com o cliente. | Registro não localizado | Atendida com exceções |
| [US09](../../planejamento/rastreabilidade.md#mapa-interativo) — Revisar e confirmar reserva | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Exceção: estados da reserva e da transação, cancelamento e reembolso continuavam pendentes na [análise de domínio](../analise-dominio.md). A construção seguiu com as regras técnicas definidas nos critérios (transação ACID, retenção de 30 minutos, gateway externo). Encaminhamento: validar essas regras com o cliente. | Registro não localizado | Atendida com exceções |
| [US10](../../planejamento/rastreabilidade.md#mapa-interativo) — Pagar reserva | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Exceção: estados da reserva e da transação, cancelamento e reembolso continuavam pendentes na [análise de domínio](../analise-dominio.md). A construção seguiu com as regras técnicas definidas nos critérios (transação ACID, retenção de 30 minutos, gateway externo). Encaminhamento: validar essas regras com o cliente. | Registro não localizado | Atendida com exceções |

# Definition of Done

Cada linha registra o resultado dos critérios do DoD para uma história. O objeto avaliado segue o vocabulário da [seção 9.3](../../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas). A coluna de RNFs indica os requisitos aplicáveis; o estado e a evidência de verificação de cada um constam na seção [Estado dos RNFs no Incremento](#estado-dos-rnfs-no-incremento), e a definição geral no catálogo de requisitos.

| História | Objeto avaliado | Aceite (ata) | Revisão e integração (PR) | Testes automatizados | RNFs aplicáveis | Status | Pendências |
|-|-|-|-|-|-|-|-|
| [US01](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md) | [#121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/121) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF09](../../documento-visao/8_requisitos.md#rnf09) | **Aceita pelo cliente** | Critérios e DoD marcados na [issue #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/58) (15/15). |
| [US08](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta (ambiente local) | Validada parcialmente em 29/11; checklist completo na issue — [29/11](../../atas-reuniao/unidade-3/29-11.md) | [#95](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/95) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF02](../../documento-visao/8_requisitos.md#rnf02), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF05](../../documento-visao/8_requisitos.md#rnf05), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Critérios e DoD marcados na [issue #61](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/61) (17/17). |
| [US09](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada assincronamente (30/11) — [29/11](../../atas-reuniao/unidade-3/29-11.md#8-registro-de-validacao-assincrona-30112026) | [#122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/122) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF02](../../documento-visao/8_requisitos.md#rnf02), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF05](../../documento-visao/8_requisitos.md#rnf05), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Validação assíncrona concluída em 30/11 (4/4 critérios no formulário); checkboxes marcados na [issue #62](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/62). |
| [US10](../../planejamento/rastreabilidade.md#mapa-interativo) | Integrado ponta a ponta | Validada assincronamente (30/11) — [29/11](../../atas-reuniao/unidade-3/29-11.md#8-registro-de-validacao-assincrona-30112026) | [#130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/130) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF02](../../documento-visao/8_requisitos.md#rnf02), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF05](../../documento-visao/8_requisitos.md#rnf05), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Validação assíncrona concluída em 30/11 (5/5 critérios no formulário); checkboxes marcados na [issue #63](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/63); falta verificar o RNF05 com o gateway real. |

## Estado dos RNFs no Incremento

Cada RNF aplicável às histórias deste incremento é classificado conforme a evidência verificada (`previsto`, `implementado`, `verificado`, `parcialmente verificado` ou `pendente`):

| RNF | Histórias vinculadas | Estado | Evidência e lacunas registradas |
|-|-|-|-|
| [RNF01](../../documento-visao/8_requisitos.md#rnf01) — Responsividade da interface | `US01`, `US08`, `US09`, `US10` | **parcialmente verificado** | Telas da `US01` e `US08` demonstradas em navegador desktop local na [ata de 29/11](../../atas-reuniao/unidade-3/29-11.md); `US09` falhou ao avançar e `US10` não foi demonstrada. Sem evidência de checagem em tablets/smartphones ou testes de interface. |
| [RNF02](../../documento-visao/8_requisitos.md#rnf02) — Integridade transacional | `US08`, `US09`, `US10` | **parcialmente verificado** | Na `US08`, foram confirmados ao vivo em ambiente local a retenção por 30 minutos em transação ACID e o bloqueio de quantidade superior ao saldo ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md#43-modulo-de-reservas-e-pagamento-us08-us09-us10)). Sem suíte automatizada localizada, sem teste de concorrência registrado e com `US09`/`US10` não validadas. |
| [RNF04](../../documento-visao/8_requisitos.md#rnf04) — Autenticação e autorização | `US08`, `US09`, `US10` | **parcialmente verificado** | Redirecionamento para login ao tentar reservar sem autenticação confirmado na `US08` ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md#43-modulo-de-reservas-e-pagamento-us08-us09-us10)). Sem suíte automatizada localizada neste incremento e sem evidência de log de tentativas não autorizadas. |
| [RNF05](../../documento-visao/8_requisitos.md#rnf05) — Integração Externa | `US08`, `US09`, `US10` (efetivo na `US10`) | **pendente** | Há implementação com PagBank no [PR #130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/130) (`implementado` em código), porém a `US10` não foi demonstrada na [ata de 29/11](../../atas-reuniao/unidade-3/29-11.md#43-modulo-de-reservas-e-pagamento-us08-us09-us10) e não há suíte automatizada localizada; código de back-end ou teste isolado não comprova o recebimento e a idempotência das notificações com o provedor. |
| [RNF07](../../documento-visao/8_requisitos.md#rnf07) — Disponibilidade do sistema | `US01` | **pendente** | `US01` demonstrada apenas em ambiente local ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md#41-deploy-em-producao-paginas-estaticas-e-correcoes-visuais)). Disponibilidade mínima de 98% com monitoramento externo a cada 5 min aguarda deploy em produção e medição contínua. |
| [RNF08](../../documento-visao/8_requisitos.md#rnf08) — Proteção de dados pessoais e credenciais (LGPD) | `US08`, `US09`, `US10` | **pendente** | Demonstração da `US08` ocorreu em ambiente local sem HTTPS/TLS publicado ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md)), `US09`/`US10` seguem não concluídas e não há suíte automatizada localizada neste incremento. |
| [RNF09](../../documento-visao/8_requisitos.md#rnf09) — Usabilidade do formulário de triagem | `US01` | **parcialmente verificado** | Protótipo validado em [01/11](../../atas-reuniao/unidade-3/01-11.md) e formulário guiado sem conta demonstrado ao cliente em [29/11](../../atas-reuniao/unidade-3/29-11.md#44-compartilhamento-e-triagem-de-atendimento-us24-us01); entretanto, não há registro de teste de usabilidade com usuários de baixa familiaridade digital para aferir a taxa ≥ 90%. |

## Exceções ao DoD

!!! warning "Proposta — confirmar com a equipe"
    As exceções abaixo foram identificadas na revisão de 30/11/2026. A justificativa e o encaminhamento precisam ser confirmados pela equipe e registrados nas issues das histórias, conforme exige a seção 9.2.

| Exceção | Histórias afetadas | Justificativa | Risco | Encaminhamento |
|-|-|-|-|-|
| Ausência de testes automatizados de interface | Todas deste incremento | O projeto não tem suíte de testes de front-end; a verificação das telas foi feita por demonstração ao cliente. | Regressões visuais ou de fluxo só são percebidas em nova demonstração. | Registrar como débito técnico; priorizar testes de interface dos fluxos de reserva e cadastro. |
| Demonstração fora do ambiente de homologação | Todas deste incremento | Não havia ambiente de homologação publicado; as demonstrações ocorreram em ambiente de desenvolvimento ou local. | O comportamento pode diferir no ambiente publicado. | Repetir a verificação das jornadas principais após a publicação do MVP ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md)). |
| Resultado da execução dos testes não registrado | Histórias com suíte de back-end | As suítes existem no repositório, mas o resultado da execução não foi anexado aos PRs ou às issues. | Não é possível comprovar que os testes passavam no momento do aceite. | Anexar a saída da execução (ou da integração contínua) ao PR de fechamento do incremento. |
| Verificação do RNF07 (disponibilidade de 98%) não comprovada | US01 | Demonstração pontual e testes locais não comprovam disponibilidade contínua em produção com monitoramento externo a cada 5 minutos. | Indisponibilidade ou instabilidade do ambiente publicado permanecerem sem detecção nem comprovação do compromisso de 98%. | Não considerar o RNF07 atendido genericamente; após publicar no ambiente acordado ([ata de 29/11](../../atas-reuniao/unidade-3/29-11.md)), configurar monitoramento externo a cada 5 minutos, registrar as medições por um período e documentar esta exceção nas issues correspondentes. |
| Verificação do RNF05 (notificações de pagamento) pendente de integração | US10 | A existência de implementação no back-end ([PR #130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/130)) ou de teste isolado não demonstra o recebimento nem o processamento idempotente das notificações com o provedor externo, e a US10 foi validada em [30/11](../../atas-reuniao/unidade-3/29-11.md#8-registro-de-validacao-assincrona-30112026) apenas no checkout simulado. | Falhas na atualização de status ou processamento duplicado de webhooks em transações reais com o gateway. | Verificar a US10 integrada ao provedor de pagamento (PagBank/PagSeguro) e registrar a evidência de validação na [issue #63](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/issues/63). |

## Documentação

O [Catálogo](../../planejamento/rastreabilidade.md#mapa-interativo) é atualizado conforme as caixas de seleção dos critérios de aceitação das issues. O status acima prevalece sobre a marcação das caixas quando houver divergência.
