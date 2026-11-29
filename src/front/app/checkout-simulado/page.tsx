"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, CreditCard, Loader2, ShieldCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

function CheckoutSimuladoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const bookingId = searchParams.get("bookingId") ?? "";
  const checkoutId = searchParams.get("checkoutId") ?? "CHEC_DEMO";
  const title = searchParams.get("title") ?? "Pacote de Ecoturismo";
  const seats = Number(searchParams.get("seats") ?? "1");
  const totalCents = Number(searchParams.get("totalCents") ?? "0");

  const [metodo, setMetodo] = useState<"PIX" | "CREDIT_CARD" | "DEBIT_CARD">("CREDIT_CARD");
  const [parcelas, setParcelas] = useState<number>(1);
  const [enviando, setEnviando] = useState(false);

  const valorFormatado = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(totalCents / 100);

  const simularRetornoGateway = async (aprovado: boolean) => {
    setEnviando(true);
    const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").replace(/\/$/, "");
    const statusGateway = aprovado ? "PAID" : "DECLINED";
    const chargeId = `CHAR_DEMO_${Date.now()}`;

    await fetch(`${apiUrl}/pagamentos/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: `ORDE_DEMO_${Date.now()}`,
        reference_id: bookingId,
        status: statusGateway,
        charges: [
          {
            id: chargeId,
            reference_id: bookingId,
            status: statusGateway,
            payment_method: {
              type: metodo,
              installments: metodo === "CREDIT_CARD" ? parcelas : 1,
            },
            ...(!aprovado && {
              payment_response: {
                code: "20001",
                message: "Transação não autorizada pela operadora (simulação).",
              },
            }),
          },
        ],
      }),
    });

    router.push(`/reservas/${encodeURIComponent(bookingId)}/pagamento?retorno=gateway`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-100 px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-stone-300 bg-white p-6 shadow-md">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div>
            <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
              AMBIENTE DE DEMONSTRAÇÃO — GATEWAY PAGBANK
            </span>
            <h1 className="mt-2 text-xl font-bold text-stone-900">Finalizar Pagamento</h1>
          </div>
          <ShieldCheck className="size-7 text-emerald-700" />
        </div>

        <div className="mt-4 rounded-xl bg-stone-50 p-4 text-sm">
          <p className="font-semibold text-stone-900">{title}</p>
          <p className="mt-1 text-stone-600">
            {seats} {seats === 1 ? "vaga" : "vagas"} · Checkout <span className="font-mono text-xs">{checkoutId}</span>
          </p>
          <p className="mt-2 text-lg font-bold text-emerald-800">{valorFormatado}</p>
        </div>

        <div className="mt-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Escolha a forma de pagamento
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "PIX", label: "PIX" },
              { id: "CREDIT_CARD", label: "Crédito (até 3x)" },
              { id: "DEBIT_CARD", label: "Débito" },
            ].map((op) => (
              <button
                key={op.id}
                type="button"
                onClick={() => setMetodo(op.id as typeof metodo)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                  metodo === op.id
                    ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                    : "border-stone-200 text-stone-700"
                }`}
              >
                {op.label}
              </button>
            ))}
          </div>

          {metodo === "CREDIT_CARD" && (
            <label className="block pt-1 text-xs font-medium text-stone-700">
              Parcelamento sem juros
              <select
                value={parcelas}
                onChange={(e) => setParcelas(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
              >
                <option value={1}>1x de {valorFormatado} sem juros</option>
                <option value={2}>2x sem juros</option>
                <option value={3}>3x sem juros</option>
              </select>
            </label>
          )}
        </div>

        <div className="mt-6 space-y-2.5 border-t border-stone-200 pt-5">
          <Button
            type="button"
            disabled={enviando || !bookingId}
            onClick={() => void simularRetornoGateway(true)}
            className="w-full gap-2 bg-emerald-700 text-white hover:bg-emerald-800"
          >
            {enviando ? <Loader2 className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}
            Simular Pagamento Aprovado
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={enviando || !bookingId}
            onClick={() => void simularRetornoGateway(false)}
            className="w-full gap-2 border-red-300 text-red-700 hover:bg-red-50"
          >
            <CreditCard className="size-4" />
            <XCircle className="size-4" />
            Simular Pagamento Recusado
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSimuladoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-stone-100 text-stone-600">
          Carregando checkout simulado...
        </div>
      }
    >
      <CheckoutSimuladoContent />
    </Suspense>
  );
}