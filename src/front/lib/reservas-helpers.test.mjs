import test from "node:test";
import assert from "node:assert/strict";
import {
  AVISO_RETENCAO_VAGA,
  RESERVA_EXPIRACAO_MINUTOS,
  RESERVA_EXPIRACAO_MS,
  calcularSegundosRestantesReserva,
  construirCondicoesReserva,
  deveExibirAvisoReserva,
  estaReservaExpirada,
  formatarContagemRegressiva,
  resolverDestinoPosLogin,
  validarQuantidadeVagas,
} from "./reservas-helpers.ts";

test("resolverDestinoPosLogin bloqueia redirecionamentos externos e aceita caminhos internos", () => {
  assert.equal(resolverDestinoPosLogin(null), "/");
  assert.equal(resolverDestinoPosLogin("https://evil.com"), "/");
  assert.equal(resolverDestinoPosLogin("//evil.com/path"), "/");
  assert.equal(
    resolverDestinoPosLogin("/ecoturismo/trilha-das-nascentes/reserva?vagas=2"),
    "/ecoturismo/trilha-das-nascentes/reserva?vagas=2",
  );
});

test("deveExibirAvisoReserva exige motivo=reserva e destino interno válido", () => {
  assert.equal(deveExibirAvisoReserva("reserva", "/ecoturismo/vivencia/reserva"), true);
  assert.equal(deveExibirAvisoReserva(null, "/voluntariado/preservacao-reserva"), false);
  assert.equal(deveExibirAvisoReserva("reserva", "//evil.com"), false);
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
  assert.equal(estaReservaExpirada("PENDING", expira, inicio + 30 * 60 * 1000), true);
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

test("construirCondicoesReserva reflete a política de 7 dias e retenção de 10%", () => {
  const condicoes = construirCondicoesReserva(["Permaneça na trilha sinalizada"]);
  assert.equal(condicoes.retencao, AVISO_RETENCAO_VAGA);
  assert.deepEqual(condicoes.conservacao, ["Permaneça na trilha sinalizada"]);
  assert.equal(condicoes.cancelamento.includes("7 dias"), true);
  assert.equal(condicoes.cancelamento.includes("10%"), true);
});