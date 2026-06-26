import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { login, logout, clearError } from "../store/authSlice";
import type { UserRole } from "../store/authSlice";

export function useAuth() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const error = useAppSelector((s) => s.auth.error);

  const handleLogin = useCallback(
    (username: string, password: string) => {
      dispatch(login({ username, password }));
    },
    [dispatch],
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const isAdmin = user?.role === "admin";
  const isViewer = user?.role === "viewer";

  const hasAccess = useCallback(
    (requiredRole: UserRole) => {
      if (!user) return false;
      if (requiredRole === "viewer") return true;
      return user.role === "admin";
    },
    [user],
  );

  return {
    user,
    isAuthenticated,
    error,
    isAdmin,
    isViewer,
    hasAccess,
    handleLogin,
    handleLogout,
    handleClearError,
  };
}
