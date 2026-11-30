import type { ReactNode } from "react";
import { ReservaAuthGuard } from "@/components/reserva-auth-guard";

export const instant = false;

export default function ReservasLayout({ children }: { children: ReactNode }) {
  return <ReservaAuthGuard>{children}</ReservaAuthGuard>;
}
