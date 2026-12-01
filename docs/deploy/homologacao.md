# Deploy e Ambiente de Homologação

Esta página descreve o ambiente **gratuito de homologação** do IBRADA-NET, usado na apresentação da disciplina de Engenharia de Requisitos. Endereço publicado: **<https://req-2026-2-t01-ibrada-net.vercel.app/>**.

Ele **não é o ambiente de produção** do cliente (ver [Restrição RES01](#res01)).

## Arquitetura

```mermaid
flowchart LR
    U[Usuário<br/>navegador] -- HTTPS --> V[Vercel<br/>Front Next.js<br/>src/front]
    V -- HTTPS / fetch<br/>NEXT_PUBLIC_API_URL --> R[Render<br/>Web Service free<br/>Back NestJS + Prisma<br/>src/back]
    R -- MySQL + TLS<br/>DATABASE_URL --> D[(TiDB Cloud Serverless<br/>MySQL free)]
    C[Cron externo<br/>ex.: cron-job.org] -. GET /health a cada 10 min .-> R
```

| Camada | Serviço (plano free) | Diretório | Observação |
| --- | --- | --- | --- |
| Front-end | Vercel (Hobby) | `src/front` | Build `next build`, HTTPS automático |
| Back-end | Render (Web Service Free) | `src/back` | Build Node nativo, `/health` como health check |
| Banco | TiDB Cloud Serverless (MySQL); alternativa: Aiven MySQL Free | — | Exige TLS (`DATABASE_SSL=true`) |

!!! note "Por que MySQL e não PostgreSQL (Neon)?"
    O projeto foi modelado e implementado em **MySQL** (`provider = "mysql"`, 12 migrations e consultas SQL de bloqueio de vagas que garantem o [RNF02](../documento-visao/8_requisitos.md#rnf02)). Migrar para Postgres exigiria recriar as migrations e reescrever essas consultas às vésperas da apresentação. Por isso a homologação usa um MySQL gerenciado gratuito, mantendo a coerência entre código e documentação.

!!! note "Por que build Node nativo e não o Dockerfile no Render?"
    O `Dockerfile` de `src/back` foi feito para desenvolvimento: executa `start:dev` (modo *watch*) e ignora falhas do `prisma generate`. Reaproveitá-lo em produção exigiria alterá-lo e quebraria o `docker-compose` local. O build nativo usa scripts dedicados (`build:prod` e `start:render`) sem impactar o ambiente de desenvolvimento.

## Passo a passo

A ordem importa: **banco → back → front → ajustar CORS do back → cron**.

### 1. Banco (TiDB Cloud Serverless)

1. Criar um cluster **Serverless** (free) e um banco, por exemplo `ibradanet`.
2. Em *Connect*, copiar os dados de conexão (host, porta `4000`, usuário e senha) e montar a URL:
   `mysql://USUARIO:SENHA@HOST:4000/ibradanet?sslaccept=strict`
3. Não é preciso criar tabelas: o back aplica as migrations ao subir.

### 2. Back-end (Render)

1. *New → Web Service*, conectar o repositório e definir:
    - **Root Directory:** `src/back`
    - **Runtime:** Node
    - **Build Command:** `npm ci --include=dev && npm run build:prod`
    - **Start Command:** `npm run start:render` (executa `prisma migrate deploy` e depois `node dist/main`)
    - **Health Check Path:** `/health`
    - **Instance Type:** Free
2. Preencher as variáveis de ambiente (tabela abaixo).
3. Após o deploy, testar `https://SEU-SERVICO.onrender.com/health`, que deve responder `{"status":"ok"}`.
4. (Opcional) Popular dados de demonstração: localmente, com `DATABASE_URL` e `DATABASE_SSL=true` apontando para o banco de homologação, executar `npm run db:seed` em `src/back`.

### 3. Front-end (Vercel)

1. *Add New → Project*, importar o repositório e definir **Root Directory:** `src/front` (o framework Next.js é detectado automaticamente).
2. Definir `NEXT_PUBLIC_API_URL` com a URL do Render (sem barra final). Como é uma variável `NEXT_PUBLIC_`, ela é embutida no build: sempre que alterá-la, faça **Redeploy**.

### 4. Ajustar CORS e cron

1. No Render, atualizar `FRONTEND_URL` com a URL definitiva da Vercel (domínios `*.vercel.app` já são aceitos automaticamente).
2. Cadastrar em um cron externo gratuito (ex.: cron-job.org ou UptimeRobot) um `GET https://SEU-SERVICO.onrender.com/health` a cada 10 minutos.

## Variáveis de ambiente

Modelos sem valores reais: `src/back/.env.example` e `src/front/.env.example`. **Nunca** versione arquivos `.env` nem reutilize as senhas de desenvolvimento do `docker-compose.yml`.

### Render (back)

| Variável | Obrigatória | Exemplo / valor |
| --- | --- | --- |
| `NODE_ENV` | sim | `production` |
| `DATABASE_URL` | sim | `mysql://USUARIO:SENHA@HOST:4000/ibradanet?sslaccept=strict` |
| `DATABASE_SSL` | sim (banco gerenciado) | `true` |
| `JWT_SECRET` | sim | gerar com `openssl rand -hex 32` |
| `FRONTEND_URL` | sim | `https://SEU-PROJETO.vercel.app` (várias, separadas por vírgula) |
| `BACKEND_PUBLIC_URL` | sim | `https://SEU-SERVICO.onrender.com` |
| `PAGBANK_MOCK_MODE` | sim | `true` (pagamento simulado na homologação) |
| `PAGBANK_API_URL` | sim | `https://sandbox.api.pagseguro.com` |
| `PAGBANK_WEBHOOK_VERIFY` | sim | `false` |
| `PAYMENT_FAKE_WEBHOOK_SECRET` | sim (checkout simulado) | segredo aleatório |
| `PAGBANK_TOKEN` | não (modo mock) | token sandbox, se usar o PagBank real |
| `GESTOR_EMAIL` / `GESTOR_PASSWORD` / `GESTOR_NAME` | opcional | gestor inicial criado na subida |
| `OBSERVE_APP_KEY` / `OBSERVE_APP_SECRET` | opcional | NestJS Observe |
| `PORT` | não | definida pelo próprio Render |

### Vercel (front)

| Variável | Obrigatória | Exemplo |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | sim | `https://SEU-SERVICO.onrender.com` |
| `NEXT_PUBLIC_TRIAGEM_WHATSAPP` | opcional | `5561999999999` |

## Limitações do plano gratuito e mitigação

| Limitação | Impacto | Mitigação |
| --- | --- | --- |
| O Render free "dorme" após cerca de 15 min sem requisições | A primeira requisição leva de 30 a 60 s (*cold start*) | Cron externo em `/health` a cada 10 min; abrir o sistema alguns minutos antes da apresentação |
| Render free: 750 h de instância por mês, CPU e RAM reduzidas | Desempenho inferior ao de produção | Um único serviço ligado consome no máximo 744 h/mês; não usar para teste de carga |
| Banco serverless free: limites de armazenamento e de processamento; pode suspender por inatividade | Primeira consulta mais lenta; bloqueio ao estourar a cota | O cron em `/health` mantém o back ativo; acessar o catálogo antes da apresentação para "aquecer" o banco; usar apenas dados de demonstração |
| Vercel Hobby: uso não comercial e cotas de banda e execução | Inadequado para a operação real do cliente | Uso restrito à homologação acadêmica |
| Sem backup gerenciado nem SLA | Possível perda dos dados de demonstração | Dados fictícios, recriáveis com `npm run db:seed` |

<span id="res01"></span>

## Restrição RES01: ambiente gratuito apenas para homologação

O ambiente descrito nesta página é **exclusivamente de homologação acadêmica**. A implantação em produção para o IBRADA exigirá infraestrutura **paga e mais segura** (sem *cold start*, com SLA, backups, monitoramento e isolamento de rede). A definição e a migração dessa infraestrutura estão **fora do escopo** atual do projeto.

Relação com os requisitos não funcionais existentes ([seção 8](../documento-visao/8_requisitos.md)):

| RNF | Situação na homologação gratuita |
| --- | --- |
| [RNF02](../documento-visao/8_requisitos.md#rnf02) Integridade transacional | **Atendido**: o banco continua MySQL, com as mesmas transações e bloqueios de vaga |
| [RNF03](../documento-visao/8_requisitos.md#rnf03) Desempenho do catálogo | **Não garantido**: o *cold start* pode passar de 3 s na primeira requisição |
| [RNF06](../documento-visao/8_requisitos.md#rnf06) Capacidade sob carga | **Não verificável de forma representativa**: os recursos do plano free não equivalem aos de produção |
| [RNF07](../documento-visao/8_requisitos.md#rnf07) Disponibilidade de 98% | **Não garantido**: o serviço hiberna e não há SLA; o cron em `/health` apenas mitiga |
| [RNF08](../documento-visao/8_requisitos.md#rnf08) Proteção de dados (HTTPS/TLS, hash) | **Atendido**: Vercel e Render servem HTTPS, a conexão com o banco usa TLS e as senhas seguem com bcrypt |

Esses RNFs deverão ser validados novamente no ambiente de produção pago.
