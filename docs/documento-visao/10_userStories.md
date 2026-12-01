# User Stories do Produto

Este documento apresenta as histórias de usuário do produto, distinguindo as histórias selecionadas para o MVP daquelas planejadas para entregas posteriores. Cada história possui identificação própria, requisito funcional de origem, nome, tema e épico relacionados, além de espaços destinados aos critérios de aceitação e à verificação da Definition of Ready (DoR).

As histórias são declaradas preferencialmente no formato:

> Como `<usuário>`, quero `<objetivo>`, para `<benefício ou valor>`.

## Checklist de Definition of Ready (DoR)

Uma história estará preparada para entrar no desenvolvimento do Design de Usuário ou na construção rápida quando atender integralmente à [Definition of Ready definida para o projeto](9_dor_dod.md#91-definition-of-ready-dor). Para cada história, a equipe deve verificar os itens da checklist presente no DoR.

Uma história que não cumpra algum item aplicável deve permanecer em refinamento e não deve ser considerada pronta para implementação. Itens não aplicáveis, como prototipação para histórias sem interface visual, devem ser registrados como `N/A` com uma justificativa breve.

## Critérios de aceitação das histórias

Os critérios de cada história estão na seção da própria história, abaixo, e na respectiva página em [Planejamento e Escopo](../user-stories/us01.md), junto com os vínculos de rastreabilidade. Os critérios vêm das issues do GitHub quando elas existem; nas demais histórias foram escritos no mesmo formato. Regras de negócio e requisitos não funcionais relacionados continuam aplicáveis, conforme o catálogo.

---

## User Stories do MVP

## US01 — Realizar triagem

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF05 |
| Tema | T01 — Atendimento e Triagem |
| Épico | EP01 — Triagem e direcionamento |

**História de usuário**

> Como visitante da plataforma, quero responder a um formulário de triagem guiado, para ser encaminhado ao setor ou fluxo de comunicação adequado à minha necessidade.

### Critérios de aceitação

- [ ] Sem exigir cadastro, a primeira etapa deve apresentar a pergunta “Quem é você?” e as opções do protótipo: participar de trilhas/ecoturismo comunitário, ser voluntário, propor parceria ou apoio como organização, buscar apoio técnico/regularização fundiária como agricultor ou comunidade, e outras dúvidas institucionais.
- [ ] O visitante deve conseguir avançar pelo formulário respondendo às perguntas obrigatórias; ao concluir, o sistema deve armazenar as respostas enviadas.
- [ ] Após o envio, o sistema deve encaminhar a solicitação conforme [RN01](8_requisitos.md#rn01) e [RN02](8_requisitos.md#rn02): abrir o WhatsApp do IBRADA com mensagem pré-configurada ou encaminhar a solicitação ao departamento pertinente.
- [ ] Se uma resposta obrigatória estiver ausente, o sistema deve impedir o envio e identificar a pergunta pendente; se o armazenamento ou encaminhamento falhar, deve informar que a triagem não foi concluída.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US02 — Visualizar catálogo de ecoturismo

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF06 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP02 — Descoberta de experiências e pacotes |

**História de usuário**

> Como visitante, quero visualizar o catálogo de pacotes de ecoturismo, para conhecer as opções disponíveis e escolher a mais adequada ao meu interesse e planejamento.

### Critérios de aceitação

- [ ] O sistema deve exibir uma lista das experiências de ecoturismo com nome, descrição, data, vagas disponíveis e valor.
- [ ] Experiências sem vagas ou indisponíveis devem ser sinalizadas na listagem.
- [ ] Ao selecionar uma experiência, o visitante deve ser direcionado à página de detalhes da mesma experiência (US03).
- [ ] Se não houver experiências cadastradas, o catálogo deve exibir um estado vazio e não apresentar itens selecionáveis.
- [ ] O catálogo deve atender aos limites de carregamento definidos em [RNF03](8_requisitos.md#rnf03).

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US03 — Visualizar detalhes de pacote de ecoturismo

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF07 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP02 — Descoberta de experiências e pacotes |

**História de usuário**

> Como visitante, quero visualizar as informações detalhadas de um pacote de ecoturismo selecionado, para planejar minha participação com precisão.

### Critérios de aceitação

- [ ] A página da experiência selecionada deve exibir sua descrição, roteiro, data, vagas disponíveis e valor.
- [ ] Se a experiência estiver indisponível ou sem vagas, a página deve indicar essa situação e desabilitar a opção de reserva.
- [ ] Se houver vagas e a experiência estiver disponível, a opção de reserva deve iniciar o fluxo da US08 para essa experiência.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US04 — Cadastrar-se como cliente

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF08 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP03 — Conta do cliente |

**História de usuário**

> Como visitante da plataforma, quero me cadastrar como cliente de ecoturismo, para criar uma conta pessoal e acessar as funcionalidades de compra de pacotes de ecoturismo.

### Critérios de aceitação

- [ ] O sistema deve verificar o preenchimento dos campos obrigatórios.
- [ ] A senha do cadastro deve ter no mínimo 8 caracteres, contendo um caractere maiúsculo, um número e um caractere especial.
- [ ] O sistema deve verificar se o email já foi registrado.
- [ ] O sistema deve retornar uma mensagem de erro caso o cadastro não seja realizado com sucesso.
- [ ] O sistema deve direcionar o usuário para a página de login após o cadastro.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US05 — Visualizar e editar dados pessoais

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF09 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP03 — Conta do cliente |

**História de usuário**

> Como cliente, quero visualizar e editar meus dados pessoais registrados, para manter minhas informações corretas e atualizadas durante o uso dos serviços da plataforma.

### Critérios de aceitação

- [ ] O sistema deve verificar se os dados preenchidos obedecem às regras de seu campo antes do salvamento.
- [ ] O sistema deve retornar uma mensagem de erro caso a edição não seja concluída e uma mensagem de sucesso caso os dados sejam salvos.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US06 — Autenticar-se como cliente

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF10 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP03 — Conta do cliente |

**História de usuário**

> Como cliente, quero autenticar-me no sistema informando minhas credenciais, para acessar minha conta de forma segura e utilizar as funcionalidades de compra de pacotes de ecoturismo.

### Critérios de aceitação

- [ ] O sistema deve verificar se as credenciais correspondem aos dados registrados da conta.
- [ ] Caso a autenticação falhe, o sistema deve bloquear o acesso e retornar uma mensagem de erro.
- [ ] Caso as credenciais sejam válidas, o sistema deve autenticar o usuário e direcioná-lo à página inicial.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US07 — Encerrar sessão de cliente

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF11 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP03 — Conta do cliente |

**História de usuário**

> Como cliente, quero encerrar minha sessão ativa no sistema, para proteger minha conta e impedir acessos não autorizados no dispositivo utilizado.

### Critérios de aceitação

- [ ] O sistema deve solicitar confirmação antes de encerrar a sessão do usuário.
- [ ] Se o usuário cancelar a confirmação, a sessão deve permanecer ativa.
- [ ] Após a confirmação, o sistema deve invalidar a sessão ativa e retornar para a página inicial ou página de login.
- [ ] Após o encerramento, o sistema deve impedir acesso a regiões protegidas sem uma nova autenticação.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US08 — Reservar pacote de ecoturismo

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF12 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP04 — Reserva e pagamento |

**História de usuário**

> Como cliente, quero realizar a reserva de um pacote de ecoturismo selecionado, para garantir minha vaga na experiência desejada.

### Critérios de aceitação

- [ ] O cliente autenticado deve conseguir selecionar uma experiência disponível, informar a quantidade de vagas desejada e concluir a criação da reserva; em seguida, deve ser direcionado à revisão da reserva (US09).
- [ ] Se o usuário não estiver autenticado, o sistema deve direcioná-lo ao login e, após autenticação bem-sucedida, retomar a reserva da experiência selecionada.
- [ ] Se não houver vagas suficientes no momento da confirmação, o sistema não deve criar a reserva e deve informar que a disponibilidade mudou.
- [ ] Em tentativas concorrentes pela última vaga, no máximo uma reserva pode ser criada, conforme [RNF02](8_requisitos.md#rnf02).

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US09 — Revisar e confirmar reserva

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF13 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP04 — Reserva e pagamento |

**História de usuário**

> Como cliente, quero visualizar um resumo completo da minha reserva e confirmar os dados antes do pagamento, para validar as informações do passeio e os valores, evitando erros ou cobranças indevidas.

### Critérios de aceitação

- [ ] Antes do pagamento, o sistema deve exibir a experiência, a data, a quantidade de vagas, o valor unitário e o valor total da reserva.
- [ ] Se o cliente voltar para alterar a experiência ou a quantidade, o resumo deve refletir os dados e valores atualizados.
- [ ] Se a experiência deixar de ter vagas suficientes antes da confirmação, o sistema deve impedir o avanço ao pagamento e informar o cliente.
- [ ] O sistema só deve iniciar o pagamento da US10 após a confirmação explícita do resumo pelo cliente.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US10 — Pagar reserva

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF14 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP04 — Reserva e pagamento |

**História de usuário**

> Como cliente, quero realizar o pagamento dos pacotes de ecoturismo que reservei, para confirmar minha vaga e receber o comprovante da transação.

### Critérios de aceitação

- [ ] O sistema deve encaminhar o cliente ao gateway de pagamento externo para realizar o pagamento da reserva.
- [ ] O sistema deve exibir o status do pagamento retornado pelo gateway (aprovado, pendente ou recusado).
- [ ] Caso o pagamento seja aprovado, o sistema deve confirmar a reserva e disponibilizar o comprovante da transação.
- [ ] Caso o pagamento esteja pendente, o sistema deve exibir esse status e não apresentar a reserva como confirmada até receber a confirmação do provedor.
- [ ] Caso o pagamento seja recusado ou ocorra uma falha, o sistema não deve confirmar a reserva e deve informar que o pagamento não foi concluído.
- [ ] Notificações repetidas do provedor não devem duplicar a atualização do pagamento ou da reserva, conforme [RNF05](8_requisitos.md#rnf05).

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US11 — Cadastrar experiência de ecoturismo

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF15 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP05 — Gestão de experiências e pacotes |

**História de usuário**

> Como gestor do IBRADA, quero cadastrar novas experiências de ecoturismo, informando seus roteiros, datas, valores e disponibilidade, para oferecê-las aos clientes interessados.

### Critérios de aceitação

- [ ] O sistema deve verificar o preenchimento dos campos obrigatórios da experiência (roteiro, datas, valores e disponibilidade).
- [ ] O cadastro de experiências deve ser permitido apenas ao gestor autenticado.
- [ ] O sistema deve retornar uma mensagem de erro caso o cadastro não seja concluído e uma mensagem de sucesso caso a experiência seja salva.
- [ ] A experiência cadastrada deve aparecer no catálogo conforme sua disponibilidade.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US12 — Controlar disponibilidade de pacotes

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF17 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP05 — Gestão de experiências e pacotes |

**História de usuário**

> Como gestor, quero habilitar ou desabilitar a disponibilidade de pacotes de ecoturismo, para controlar a oferta dos pacotes.

### Critérios de aceitação

- [ ] O sistema deve permitir que o gestor autenticado marque uma experiência como disponível ou indisponível.
- [ ] Experiências indisponíveis devem ser sinalizadas no catálogo e não devem aceitar novas reservas.
- [ ] O sistema deve retornar uma mensagem de sucesso caso a alteração seja salva e uma mensagem de erro caso contrário.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US13 — Cadastrar oportunidade de voluntariado

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF18 |
| Tema | T03 — Voluntariado |
| Épico | EP08 — Gestão de oportunidades e candidatos |

**História de usuário**

> Como gestor, quero cadastrar oportunidades de voluntariado, definindo habilidades requeridas, duração, disponibilidade e projeto associado, para divulgar as vagas disponíveis e atrair voluntários com o perfil adequado às necessidades de cada ação.

### Critérios de aceitação

- [ ] O sistema deve verificar o preenchimento dos campos obrigatórios da oportunidade (habilidades requeridas, duração, disponibilidade e projeto associado).
- [ ] O sistema deve permitir que o gestor selecione, no cadastro, os critérios usados para filtrar os candidatos no funil.
- [ ] O cadastro de oportunidades deve ser permitido apenas ao gestor autenticado.
- [ ] O sistema deve retornar uma mensagem de erro caso o cadastro não seja concluído e uma mensagem de sucesso caso a oportunidade seja salva.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US14 — Visualizar detalhes da oportunidade

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF22 |
| Tema | T03 — Voluntariado |
| Épico | EP07 — Descoberta e candidatura |

**História de usuário**

> Como visitante da plataforma, quero visualizar as informações detalhadas de uma oportunidade de voluntariado selecionada, para conhecer o projeto associado, a duração, a disponibilidade e as habilidades requeridas.

### Critérios de aceitação

- [ ] A página da oportunidade selecionada deve exibir o projeto associado, as atividades planejadas, a duração, a disponibilidade e as habilidades requeridas, conforme [RF22](8_requisitos.md#rf22).
- [ ] Se a oportunidade estiver aberta, a página deve oferecer acesso ao fluxo de candidatura da US16.
- [ ] Se a oportunidade estiver indisponível ou encerrada, a página deve indicar essa situação e desabilitar a candidatura.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US15 — Criar perfil de voluntário

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF23 |
| Tema | T03 — Voluntariado |
| Épico | EP06 — Conta e perfil do voluntário |

**História de usuário**

> Como interessado em atuar como voluntário, quero criar um perfil informando minhas habilidades, experiências, áreas de interesse e disponibilidade, para apresentar ao IBRADA como posso contribuir com seus projetos.

### Critérios de aceitação

- [ ] O sistema deve verificar o preenchimento dos campos obrigatórios.
- [ ] A senha do cadastro deve ter no mínimo 8 caracteres, contendo um caractere maiúsculo, um número e um caractere especial.
- [ ] O sistema deve verificar se o email já foi registrado.
- [ ] O sistema deve retornar uma mensagem de erro caso o cadastro não seja realizado com sucesso.
- [ ] Durante o cadastro, o sistema deve permitir se cadastrar como voluntário e registrar habilidades e interesses do usuário.
- [ ] Caso o usuário já possua um login salvo de um acesso anterior, o sistema deve autenticá-lo automaticamente ao concluir o perfil de voluntário e direcioná-lo à página principal; caso contrário, deve direcioná-lo à página de login, como no cadastro de cliente (US04).

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US16 — Candidatar-se a uma oportunidade

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF25 |
| Tema | T03 — Voluntariado |
| Épico | EP07 — Descoberta e candidatura |

**História de usuário**

> Como voluntário, quero me candidatar a oportunidades de voluntariado que se encaixem no meu perfil, para que o gestor visualize meu interesse em participar do projeto.

### Critérios de aceitação

- [ ] O sistema deve permitir a candidatura apenas a voluntários autenticados, direcionando os demais à página de login.
- [ ] O sistema deve permitir que o voluntário se candidate a uma oportunidade aberta e registrar a candidatura.
- [ ] O sistema deve impedir candidatura duplicada ou para oportunidade encerrada, retornando uma mensagem de erro.
- [ ] O sistema deve exibir uma mensagem de sucesso após o envio da candidatura.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US17 — Autenticar-se como voluntário

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF26 |
| Tema | T03 — Voluntariado |
| Épico | EP06 — Conta e perfil do voluntário |

**História de usuário**

> Como voluntário cadastrado, quero autenticar-me com minhas credenciais, para acessar com segurança meu perfil e as funcionalidades destinadas aos voluntários.

### Critérios de aceitação

- [ ] O sistema deve verificar se as credenciais correspondem aos dados registrados da conta.
- [ ] Caso a autenticação falhe, o sistema deve bloquear o acesso e retornar uma mensagem de erro.
- [ ] Caso as credenciais sejam válidas, o sistema deve autenticar o usuário e direcioná-lo à página inicial.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US18 — Visualizar candidatos em funil

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF28 |
| Tema | T03 — Voluntariado |
| Épico | EP08 — Gestão de oportunidades e candidatos |

**História de usuário**

> Como gestor membro da equipe do IBRADA, quero visualizar os candidatos voluntários de uma oportunidade em formato de funil, para acompanhar com clareza o processo de triagem e seleção.

### Critérios de aceitação

- [ ] O sistema deve exibir ao gestor os candidatos de uma oportunidade agrupados por etapa do funil.
- [ ] O sistema deve filtrar os candidatos aptos de acordo com os critérios definidos no cadastro da oportunidade, conforme [RN05](8_requisitos.md#rn05).
- [ ] Cada candidato deve exibir as habilidades, experiências e disponibilidade informadas em seu perfil.
- [ ] O acesso ao funil de candidatos deve ser permitido apenas ao gestor autenticado.
- [ ] Se ainda não houver candidaturas para a oportunidade, o sistema deve exibir uma lista vazia com essa informação.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US19 — Enviar solicitação de parceria

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF33 |
| Tema | T04 — Parcerias Institucionais |
| Épico | EP09 — Solicitação e análise de parcerias |

**História de usuário**

> Como representante de uma organização interessada, quero enviar uma solicitação contendo meus dados de contato e as informações da proposta, para iniciar uma possível parceria com o IBRADA.

### Critérios de aceitação

- [ ] O formulário deve coletar identificação e contato da organização e do representante, além da data, do tipo e da área da parceria, conforme [RF33](8_requisitos.md#rf33).
- [ ] O formulário deve disponibilizar um campo de texto para descrever a proposta de parceria.
- [ ] O envio deve ser bloqueado enquanto algum campo obrigatório de identificação ou contato estiver vazio.
- [ ] Após o envio válido, o sistema deve confirmar o recebimento da solicitação e disponibilizá-la na lista da US20; se o envio falhar, deve informar que a solicitação não foi registrada.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US20 — Visualizar solicitações de parceria

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF34 |
| Tema | T04 — Parcerias Institucionais |
| Épico | EP09 — Solicitação e análise de parcerias |

**História de usuário**

> Como gestor do IBRADA, quero visualizar as solicitações de parceria recebidas e suas informações, para organizar sua análise e entrar em contato com os potenciais parceiros.

### Critérios de aceitação

- [ ] O gestor autenticado deve visualizar a lista de solicitações recebidas; se não houver solicitações, o sistema deve exibir um estado vazio.
- [ ] Ao selecionar uma solicitação, o sistema deve exibir, para o mesmo registro, a identificação e o contato da organização e do representante, a data, o tipo, a área e o texto da proposta.
- [ ] O acesso à lista e aos detalhes deve ser restrito a gestores autenticados, conforme [RNF04](8_requisitos.md#rnf04).

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US21 — Consultar oportunidades abertas

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF21 |
| Tema | T03 — Voluntariado |
| Épico | EP07 — Descoberta e candidatura |

**História de usuário**

> Como interessado em voluntariado, quero consultar as oportunidades abertas, para encontrar formas de contribuir compatíveis com meus interesses e disponibilidade.

### Critérios de aceitação

- [ ] O sistema deve listar somente oportunidades abertas para candidatura.
- [ ] Cada item deve exibir o nome da oportunidade, sua duração e sua disponibilidade.
- [ ] Ao selecionar uma oportunidade, o usuário deve ser direcionado aos detalhes da mesma oportunidade (US14).
- [ ] Se não houver oportunidades abertas, o sistema deve exibir “Não há oportunidades abertas no momento” e um botão “Criar perfil de voluntário” que direcione ao cadastro da US15.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US22 — Encerrar sessão de voluntário

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF27 |
| Tema | T03 — Voluntariado |
| Épico | EP06 — Conta e perfil do voluntário |

**História de usuário**

> Como voluntário autenticado, quero encerrar minha sessão, para proteger minha conta contra acessos não autorizados no dispositivo utilizado.

### Critérios de aceitação

- [ ] O sistema deve solicitar confirmação antes de encerrar a sessão do usuário.
- [ ] Se o usuário cancelar a confirmação, a sessão deve permanecer ativa.
- [ ] Após a confirmação, o sistema deve invalidar a sessão ativa e retornar para a página inicial ou página de login.
- [ ] Após o encerramento, o sistema deve impedir acesso a regiões protegidas sem uma nova autenticação.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US23 — Registrar consentimento de uso de dados

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF29 |
| Temas | T02 — Ecoturismo e Reservas; T03 — Voluntariado |
| Épicos | EP03 — Conta do cliente; EP06 — Conta e perfil do voluntário |

**História de usuário**

> Como usuário em processo de cadastro, quero consultar e aceitar explicitamente o termo de uso de dados pessoais, para decidir de forma consciente sobre o tratamento das minhas informações.

### Critérios de aceitação

- [ ] Durante o cadastro, o sistema deve exibir uma opção para ver os termos de uso de dados pessoais.
- [ ] O usuário deve aceitar explicitamente o termo durante o cadastro; o sistema deve registrar a data, a hora e a versão aceita, conforme [RF29](8_requisitos.md#rf29).
- [ ] Se o usuário não aceitar o termo, o sistema deve bloquear o cadastro e não registrar um consentimento.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---

## US24 — Compartilhar experiência de ecoturismo

| Campo | Relação |
| --- | --- |
| Requisito de origem | RF36 |
| Tema | T02 — Ecoturismo e Reservas |
| Épico | EP02 — Descoberta de experiências e pacotes |

**História de usuário**

> Como visitante, quero compartilhar uma experiência de ecoturismo, para apresentá-la a outras pessoas interessadas.

### Critérios de aceitação

- [ ] O sistema deve disponibilizar, na página de cada experiência, uma opção para compartilhar seu conteúdo.
- [ ] O conteúdo compartilhado deve identificar a experiência (nome e descrição resumida).
- [ ] O link compartilhado deve direcionar para a página de detalhes da experiência identificada.

### DoR da história

- [ ] Atende integralmente à DoR da Seção 9.1 e ao checklist definido no início deste documento.

---
