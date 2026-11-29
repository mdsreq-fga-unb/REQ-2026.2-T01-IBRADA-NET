import test from "node:test";
import assert from "node:assert/strict";
import {
  AVISO_RETENCAO_VAGA,
  RESERVA_EXPIRACAO_MINUTOS,
  RESERVA_EXPIRACAO_MS,
  calcularSegundosRestantesReserva,
  construirCondicoesReserva,
  construirPayloadCriacaoReserva,
  deveExibirAvisoReserva,
  estaReservaExpirada,
  formatarContagemRegressiva,
  normalizarReservaCriadaApi,
  normalizarReservaResumoApi,
  obterAcaoPagamentoPendente,
  obterEtapaReservaPendente,
  podeEditarReservaNaExperiencia,
  resolverDestinoPosLogin,
  validarQuantidadeVagas,
} from "./reservas-helpers.ts";

test("resolverDestinoPosLogin bloqueia redirecionamentos abertos externos", () => {
  assert.equal(resolverDestinoPosLogin(null), "/");
  assert.equal(resolverDestinoPosLogin(""), "/");
  assert.equal(resolverDestinoPosLogin("https://evil.com/phishing"), "/");
  assert.equal(resolverDestinoPosLogin("http://localhost:3000/login"), "/");
  assert.equal(resolverDestinoPosLogin("//evil.com/path"), "/");
  assert.equal(resolverDestinoPosLogin("/\\evil.com"), "/");
  assert.equal(resolverDestinoPosLogin("javascript:alert(1)"), "/");
  assert.equal(resolverDestinoPosLogin(" /ecoturismo"), "/");
});

test("resolverDestinoPosLogin aceita caminhos internos válidos", () => {
  assert.equal(
    resolverDestinoPosLogin("/ecoturismo/trilha-das-nascentes/reserva?vagas=2"),
    "/ecoturismo/trilha-das-nascentes/reserva?vagas=2",
  );
  assert.equal(resolverDestinoPosLogin("/minha-conta"), "/minha-conta");
});

test("deveExibirAvisoReserva exige motivo=reserva e destino interno válido", () => {
  assert.equal(
    deveExibirAvisoReserva("reserva", "/ecoturismo/vivencia/reserva"),
    true,
  );
  // Evita falso positivo que ocorria ao verificar substring "reserva" na URL
  assert.equal(
    deveExibirAvisoReserva(null, "/voluntariado/preservacao-reserva"),
    false,
  );
  assert.equal(deveExibirAvisoReserva("reserva", "//evil.com"), false);
  assert.equal(deveExibirAvisoReserva("outro", "/ecoturismo/x/reserva"), false);
});

test("controle de expiração de 30 minutos calcula tempo restante e expiração", () => {
  assert.equal(RESERVA_EXPIRACAO_MINUTOS, 30);
  const inicio = Date.UTC(2026, 10, 26, 12, 0, 0);
  const expira = new Date(inicio + RESERVA_EXPIRACAO_MS).toISOString();

  assert.equal(estaReservaExpirada("PENDING", expira, inicio + 10 * 60 * 1000), false);
  assert.equal(
    calcularSegundosRestantesReserva("PENDING", expira, inicio + 29 * 60 * 1000 + 15 * 1000),
    45,
  );
  assert.equal(formatarContagemRegressiva(45), "00:45");
  assert.equal(formatarContagemRegressiva(1800), "30:00");

  // No instante exato ou após 30 minutos
  assert.equal(estaReservaExpirada("PENDING", expira, inicio + 30 * 60 * 1000), true);
  assert.equal(calcularSegundosRestantesReserva("PENDING", expira, inicio + 31 * 60 * 1000), 0);

  // Reservas confirmadas não expiram
  assert.equal(estaReservaExpirada("CONFIRMED", expira, inicio + 60 * 60 * 1000), false);
});

test("validarQuantidadeVagas trata vagas insuficientes, esgotadas e limites", () => {
  assert.deepEqual(validarQuantidadeVagas(1, 0), {
    ok: false,
    message: "Não há vagas disponíveis para esta experiência.",
  });
  assert.deepEqual(validarQuantidadeVagas(5, 3), {
    ok: false,
    message: "Vagas insuficientes! Restam apenas 3 vagas disponíveis para este pacote.",
  });
  assert.deepEqual(validarQuantidadeVagas(7, 10, 6), {
    ok: false,
    message: "O limite máximo por reserva é de 6 participantes.",
  });
  assert.deepEqual(validarQuantidadeVagas(2, 5, 6), { ok: true });
});

test("construirCondicoesReserva usa regras documentadas sem inventar prazos de reembolso", () => {
  const condicoes = construirCondicoesReserva([
    "Permaneça sempre na trilha sinalizada",
  ]);
  assert.equal(condicoes.retencao, AVISO_RETENCAO_VAGA);
  assert.deepEqual(condicoes.conservacao, ["Permaneça sempre na trilha sinalizada"]);
  assert.equal(condicoes.pagamento.includes("provedor"), true);
  assert.equal(condicoes.pagamento.includes("RN03"), false);
  assert.equal(condicoes.cancelamento.includes("7 dias"), false);
  assert.equal(condicoes.cancelamento.includes("seguro"), false);
});

test("reserva pendente oferece a ação de pagamento adequada ao estado", () => {
  assert.equal(
    obterAcaoPagamentoPendente({ status: "PENDING" }),
    "iniciar",
  );
  assert.equal(
    obterAcaoPagamentoPendente({
      status: "PENDING",
      paymentId: "pay-1",
      paymentStatus: "FAILED",
    }),
    "tentar-novamente",
  );
  assert.equal(
    obterAcaoPagamentoPendente({
      status: "PENDING",
      paymentId: "pay-1",
      paymentStatus: "PENDING",
    }),
    "recuperar-link",
  );
  assert.equal(
    obterAcaoPagamentoPendente({
      status: "PENDING",
      paymentId: "pay-1",
      paymentStatus: "PENDING",
      checkoutUrl: "https://pagamento.example.test/pay-1",
    }),
    null,
  );
  assert.equal(
    obterAcaoPagamentoPendente({
      status: "CANCELED",
      paymentStatus: "FAILED",
    }),
    null,
  );
});

test("reserva pendente continua na confirmação ou segue para pagamento conforme já confirmada", () => {
  assert.equal(obterEtapaReservaPendente({ isConfirmedByCustomer: false }), "confirmacao");
  assert.equal(obterEtapaReservaPendente({ isConfirmedByCustomer: true }), "pagamento");
});

test("edição só é permitida para a mesma experiência e reserva ainda editável", () => {
  assert.equal(
    podeEditarReservaNaExperiencia(
      { experienceId: "exp-1", canEdit: true },
      "exp-1",
    ),
    true,
  );
  assert.equal(
    podeEditarReservaNaExperiencia(
      { experienceId: "exp-1", canEdit: true },
      "exp-2",
    ),
    false,
  );
  assert.equal(
    podeEditarReservaNaExperiencia(
      { experienceId: "exp-1", canEdit: false },
      "exp-1",
    ),
    false,
  );
});

test("construirPayloadCriacaoReserva envia apenas experienceId e seats (alinhado ao CreateReservaDto)", () => {
  const payload = construirPayloadCriacaoReserva("exp-123", 2);
  assert.deepEqual(Object.keys(payload), ["experienceId", "seats"]);
  assert.deepEqual(payload, { experienceId: "exp-123", seats: 2 });
});

test("normalizarReservaCriadaApi mapeia resposta de POST /reservas sem expor dados sensíveis", () => {
  const reserva = normalizarReservaCriadaApi(
    {
      aviso: AVISO_RETENCAO_VAGA,
      data: {
        id: "bk-1",
        userId: "usr-1",
        experienceId: "exp-1",
        seats: 2,
        totalAmount: 301,
        totalAmountFormatted: "R$ 301,00",
        status: "PENDING",
        expiresAt: "2026-12-01T12:30:00.000Z",
        createdAt: "2026-12-01T12:00:00.000Z",
        experience: {
          id: "exp-1",
          slug: "trilha-cerrado",
          title: "Trilha do Cerrado",
          startsAt: "2026-12-10T08:00:00.000Z",
          endsAt: "2026-12-10T16:00:00.000Z",
          price: 150.5,
        },
      },
    },
    (p) => `R$ ${Number(p).toFixed(2)}`,
  );

  assert.equal(reserva.id, "bk-1");
  assert.equal(reserva.userId, "usr-1");
  assert.equal(reserva.status, "PENDING");
  assert.equal(reserva.revision, 1);
  assert.equal("participantes" in reserva, false);
});

test("normalizarReservaResumoApi adapta o contrato autenticado do PR #122", () => {
  const reserva = normalizarReservaResumoApi(
    {
      id: "bk-2",
      experience: {
        id: "exp-2",
        title: "Vivência do Cerrado",
        startsAt: "2026-12-10T08:00:00.000Z",
      },
      seats: 2,
      unitAmount: "150.50",
      totalAmount: "301.00",
      status: "PENDING",
      expiresAt: "2026-12-01T12:30:00.000Z",
      isExpired: false,
      canEdit: false,
      conditions: ["Pague dentro do prazo para garantir as vagas."],
      revision: 3,
      checkoutConfirmedAt: "2026-12-01T12:01:00.000Z",
      payment: {
        id: "pay-1",
        status: "PENDING",
        method: "FAKE",
        externalId: "fake_pay-1",
        paidAt: null,
      },
    },
    "usr-2",
    (price) => `R$ ${Number(price).toFixed(2)}`,
    {
      experienceSlug: "vivencia-cerrado",
      experienceEndsAt: "2026-12-10T16:00:00.000Z",
    },
  );

  assert.equal(reserva.userId, "usr-2");
  assert.equal(reserva.experienceSlug, "vivencia-cerrado");
  assert.equal(reserva.experienceEndsAt, "2026-12-10T16:00:00.000Z");
  assert.equal(reserva.seats, 2);
  assert.equal(reserva.totalAmount, 301);
  assert.equal(reserva.totalAmountFormatted, "R$ 301.00");
  assert.equal(reserva.revision, 3);
  assert.equal(reserva.isConfirmedByCustomer, true);
  assert.equal(reserva.canEdit, false);
  assert.deepEqual(reserva.conditions, ["Pague dentro do prazo para garantir as vagas."]);
  assert.equal(reserva.isExpired, false);
  assert.equal(reserva.paymentStatus, "PENDING");
  assert.equal(reserva.transactionId, "fake_pay-1");
});

test("normalizarReservaResumoApi rejeita revisões e totais inválidos", () => {
  const base = {
    id: "bk-3",
    experience: {
      id: "exp-3",
      title: "Trilha",
      startsAt: "2026-12-10T08:00:00.000Z",
    },
    seats: 1,
    unitAmount: "90.00",
    totalAmount: "90.00",
    status: "PENDING",
    expiresAt: "2026-12-01T12:30:00.000Z",
    isExpired: false,
    canEdit: true,
    conditions: [],
    revision: 1,
    checkoutConfirmedAt: null,
    payment: null,
  };

  assert.throws(
    () =>
      normalizarReservaResumoApi(
        { ...base, revision: 0 },
        "usr-3",
        (price) => String(price),
      ),
    /revisão válida/,
  );
  assert.throws(
    () =>
      normalizarReservaResumoApi(
        { ...base, totalAmount: "inválido" },
        "usr-3",
        (price) => String(price),
      ),
    /valores inválidos/,
  );

  const expirada = normalizarReservaResumoApi(
    { ...base, isExpired: true },
    "usr-3",
    (price) => String(price),
  );
  assert.equal(expirada.status, "PENDING");
  assert.equal(expirada.isExpired, true);
});
