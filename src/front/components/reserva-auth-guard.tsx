"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { resolverDestinoPosLogin } from "@/lib/reservas-helpers";

function ReservaAuthGuardInner({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      const qs = searchParams.toString();
      const atual = qs ? `${pathname}?${qs}` : pathname;
      const destinoSeguro = resolverDestinoPosLogin(atual);
      router.replace(
        `/login?next=${encodeURIComponent(destinoSeguro)}&motivo=reserva`,
      );
    }
  }, [ready, user, pathname, searchParams, router]);

  if (!ready || !user) {
    return (
      <div
        role="status"
        className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-muted-foreground"
      >
        Verificando autenticação...
      </div>
    );
  }

  return <>{children}</>;
}

/**
 * Protege todas as rotas do fluxo de reserva (formulário, revisão, pagamento,
 * comprovante e erro), redirecionando visitantes não autenticados ao login.
 */
export function ReservaAuthGuard({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-muted-foreground"
        >
          Carregando...
        </div>
      }
    >
      <ReservaAuthGuardInner>{children}</ReservaAuthGuardInner>
    </Suspense>
  );
}
