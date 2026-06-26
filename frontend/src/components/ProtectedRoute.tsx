import type { ReactNode } from "react";
import { useAuth } from "../hooks/useAuth";
import type { UserRole } from "../store/authSlice";

interface Props {
  children: ReactNode;
  requiredRole?: UserRole;
  fallback?: ReactNode;
}

export default function ProtectedRoute({
  children,
  requiredRole = "viewer",
  fallback = null,
}: Props) {
  const { isAuthenticated, hasAccess } = useAuth();

  if (!isAuthenticated) return <>{fallback}</>;
  if (!hasAccess(requiredRole)) return <>{fallback}</>;

  return <>{children}</>;
}
