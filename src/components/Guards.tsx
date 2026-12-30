import { Navigate, Outlet, useOutletContext } from "react-router-dom";
import type { User } from "../types/user";

type Ctx = { user: User | null; setUser: (user: User | null) => void };
export function RequireAuth() {
  const ctx = useOutletContext<Ctx>();
  return ctx.user ? (
    <Outlet context={ctx} />
  ) : (
    <Navigate to="/sign-in" replace />
  );
}

export function GuestOnly() {
  const ctx = useOutletContext<Ctx>();
  return ctx.user ? <Navigate to="/" replace /> : <Outlet context={ctx} />;
}
