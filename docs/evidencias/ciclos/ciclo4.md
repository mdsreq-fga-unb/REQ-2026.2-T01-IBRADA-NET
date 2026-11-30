# Resumo do Incremento 4

**Ciclo 7 · 19/11 – 24/11** · Planejamento no [cronograma](../../documento-visao/6_cronograma.md#ic4)

| Item | Registro |
|-|-|
| Escopo assumido | US01, US08, US09, US10 (CP2 e CP3). |
| Versão demonstrada | Ambiente local, em [29/11](../../atas-reuniao/unidade-3/29-11.md). |
| Jornadas executadas de ponta a ponta | Triagem com encaminhamento ao WhatsApp (US01) e início da reserva com login, transação ACID e retenção de 30 minutos (US08). |
| Componentes isolados ou parciais | Revisão da reserva (US09) falhou ao avançar; pagamento (US10) implementado com PagBank no [PR #130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/130), mas não demonstrado. |
| Itens transportados | US09 e US10 para validação assíncrona por vídeo; US24 (critério 2) do Incremento 3. |

O Incremento 4 não produziu novos protótipos nesta página: os fluxos de reserva, pagamento e triagem foram prototipados e validados na sessão de [01/11](../../atas-reuniao/unidade-3/01-11.md) (ver [Incremento 1](ciclo1.md)).

# Definition of Ready

!!! note "Registro retroativo"
    Este registro foi feito em 30/11/2026 a partir das atas e das issues, depois da construção. A estimativa pelo formulário padrão da equipe não foi localizada nos registros; por isso, nenhuma história é apresentada como tendo a DoR integralmente atendida. Para os próximos ciclos, o resultado deve ser registrado no momento da seleção da história.

| História | Critérios verificáveis | Protótipo validado | Regras de negócio | Estimativa | Resultado |
|-|-|-|-|-|-|
| [US01](../../user-stories/us01.md) — Realizar triagem | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Definidas nos critérios da história | Registro não localizado | Atendida com exceção (estimativa) |
| [US08](../../user-stories/us08.md) — Reservar pacote de ecoturismo | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Exceção: estados da reserva e da transação, cancelamento e reembolso continuavam pendentes na [análise de domínio](../analise-dominio.md). A construção seguiu com as regras técnicas definidas nos critérios (transação ACID, retenção de 30 minutos, gateway externo). Encaminhamento: validar essas regras com o cliente. | Registro não localizado | Atendida com exceções |
| [US09](../../user-stories/us09.md) — Revisar e confirmar reserva | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Exceção: estados da reserva e da transação, cancelamento e reembolso continuavam pendentes na [análise de domínio](../analise-dominio.md). A construção seguiu com as regras técnicas definidas nos critérios (transação ACID, retenção de 30 minutos, gateway externo). Encaminhamento: validar essas regras com o cliente. | Registro não localizado | Atendida com exceções |
| [US10](../../user-stories/us10.md) — Pagar reserva | Sim | [Ata de 01/11](../../atas-reuniao/unidade-3/01-11.md) | Exceção: estados da reserva e da transação, cancelamento e reembolso continuavam pendentes na [análise de domínio](../analise-dominio.md). A construção seguiu com as regras técnicas definidas nos critérios (transação ACID, retenção de 30 minutos, gateway externo). Encaminhamento: validar essas regras com o cliente. | Registro não localizado | Atendida com exceções |

# Definition of Done

Cada linha registra o resultado dos critérios do DoD para uma história. O objeto avaliado segue o vocabulário da [seção 9.3](../../documento-visao/9_dor_dod.md#93-registro-da-situacao-das-entregas). A coluna de RNFs indica os requisitos aplicáveis; a condição de verificação de cada um é tratada no catálogo de requisitos.

| História | Objeto avaliado | Aceite (ata) | Revisão e integração (PR) | Testes automatizados | RNFs aplicáveis | Status | Pendências |
|-|-|-|-|-|-|-|-|
| [US01](../../user-stories/us01.md) | Integrado ponta a ponta | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md) | [#121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/121) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF07](../../documento-visao/8_requisitos.md#rnf07), [RNF09](../../documento-visao/8_requisitos.md#rnf09) | **Aceita pelo cliente** | — |
| [US08](../../user-stories/us08.md) | Integrado ponta a ponta (ambiente local) | Validada — [29/11](../../atas-reuniao/unidade-3/29-11.md) | [#95](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/95) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF02](../../documento-visao/8_requisitos.md#rnf02), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF05](../../documento-visao/8_requisitos.md#rnf05), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Aceita pelo cliente** | Verificar a regra do limite de 6 participantes por compra. |
| [US09](../../user-stories/us09.md) | Integrado parcial | Não validada (erro) — [29/11](../../atas-reuniao/unidade-3/29-11.md) | [#122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/122) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF02](../../documento-visao/8_requisitos.md#rnf02), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF05](../../documento-visao/8_requisitos.md#rnf05), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Não concluída** | Erro ao avançar para a revisão da reserva; validação assíncrona por vídeo prevista. |
| [US10](../../user-stories/us10.md) | Não demonstrada | Não validada (bloqueada pela US09) — [29/11](../../atas-reuniao/unidade-3/29-11.md) | [#130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-IBRADA-NET/pull/130) | Nenhuma suíte automatizada localizada | [RNF01](../../documento-visao/8_requisitos.md#rnf01), [RNF02](../../documento-visao/8_requisitos.md#rnf02), [RNF04](../../documento-visao/8_requisitos.md#rnf04), [RNF05](../../documento-visao/8_requisitos.md#rnf05), [RNF08](../../documento-visao/8_requisitos.md#rnf08) | **Não concluída** | Integração com PagSeguro/PagBank implementada, mas não demonstrada; validação assíncrona por vídeo prevista. |


## Documentação

O [Catálogo](../../planejamento/rastreabilidade.md#mapa-interativo) é atualizado conforme as caixas de seleção dos critérios de aceitação das issues. O status acima prevalece sobre a marcação das caixas quando houver divergência.
