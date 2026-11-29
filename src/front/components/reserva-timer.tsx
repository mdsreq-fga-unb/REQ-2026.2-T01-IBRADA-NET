"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, AlertTriangle, AlertCircle, RefreshCcw } from "lucide-react";
import {
  calcularSegundosRestantesReserva,
  formatarContagemRegressiva,
} from "@/lib/reservas-helpers";
import type { Reserva } from "@/lib/reservas";

interface ReservaTimerProps {
  reserva: Reserva;
}

export function ReservaTimer({ reserva }: ReservaTimerProps) {
  const [agoraMs, setAgoraMs] = useState(() => Date.now());
  const segundosRestantes = calcularSegundosRestantesReserva(
    reserva.status,
    reserva.expiresAt,
    agoraMs,
  );
  const expirou =
    reserva.status === "PENDING" &&
    (reserva.isExpired || segundosRestantes <= 0);

  useEffect(() => {
    if (reserva.status !== "PENDING" || reserva.isExpired) return;
    if (
      calcularSegundosRestantesReserva(
        reserva.status,
        reserva.expiresAt,
        Date.now(),
      ) <= 0
    ) {
      return;
    }

    const intervalo = setInterval(() => {
      const currentTime = Date.now();
      setAgoraMs(currentTime);
      if (
        calcularSegundosRestantesReserva(
          reserva.status,
          reserva.expiresAt,
          currentTime,
        ) <= 0
      ) {
        clearInterval(intervalo);
      }
    }, 1000);

    return () => clearInterval(intervalo);
  }, [reserva.id, reserva.status, reserva.expiresAt, reserva.isExpired]);

  if (reserva.status !== "PENDING" && !expirou) {
    return null;
  }

  const tempoFormatado = formatarContagemRegressiva(segundosRestantes);
  const avisoUrgencia = segundosRestantes > 0 && segundosRestantes < 300;
  const pacoteHref = reserva.experienceSlug
    ? `/ecoturismo/${encodeURIComponent(reserva.experienceSlug)}`
    : "/ecoturismo";

  return (
    <>
      <div
        className={`rounded-xl border p-4 transition-colors ${
          expirou
            ? "border-red-300 bg-red-50 text-red-900"
            : avisoUrgencia
              ? "border-amber-300 bg-amber-50 text-amber-900 animate-pulse"
              : "border-primary/20 bg-primary/5 text-foreground"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {expirou ? (
              <AlertCircle className="size-5 text-red-600 shrink-0" />
            ) : (
              <Clock
                className={`size-5 shrink-0 ${
                  avisoUrgencia ? "text-amber-600" : "text-primary"
                }`}
              />
            )}
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold block text-muted-foreground">
                Reserva Temporária (30 min)
              </span>
              <p className="text-sm font-medium">
                {expirou
                  ? "O tempo limite de 30 minutos desta reserva expirou."
                  : avisoUrgencia
                    ? "Atenção: restam poucos minutos para concluir o pagamento!"
                    : reserva.aviso ??
                      "Suas vagas ficam reservadas por 30 minutos enquanto você conclui o pagamento."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!expirou ? (
              <div className="flex items-baseline gap-1 rounded-lg bg-background px-3 py-1.5 border shadow-2xs">
                <span className="text-xs text-muted-foreground">Expira em:</span>
                <span
                  className={`font-mono text-lg font-bold ${
                    avisoUrgencia ? "text-red-600" : "text-primary"
                  }`}
                >
                  {tempoFormatado}
                </span>
              </div>
            ) : (
              <Link
                href={pacoteHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-800"
              >
                <RefreshCcw className="size-3.5" />
                Nova Reserva
              </Link>
            )}
          </div>
        </div>
      </div>

      {expirou && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl border text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertTriangle className="size-8" />
            </div>

            <h3 className="text-xl font-bold font-serif text-foreground">
              Tempo Limite Expirado
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              O prazo de <strong>30 minutos</strong> para concluir o pagamento encerrou.
              Consulte a disponibilidade atualizada antes de iniciar outra reserva.
            </p>

            <div className="mt-6 flex flex-col gap-2">
              <Link
                href={pacoteHref}
                className="w-full rounded-xl bg-primary py-3 px-4 text-center text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                Voltar ao Pacote de Ecoturismo
              </Link>
              <Link
                href="/minha-conta#minhas-reservas"
                className="w-full rounded-xl border py-2.5 px-4 text-center text-sm font-medium text-foreground hover:bg-secondary"
              >
                Ir para Minha Conta
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
