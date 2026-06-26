import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Radio,
  Server,
  Bell,
  Settings as SettingsIcon,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { fetchAnomalies } from "./store/anomalySlice";
import { fetchServices } from "./store/servicesSlice";
import { fetchStats } from "./store/statsSlice";
import { useAnomalySocket } from "./hooks/useAnomalySocket";
import { useAuth } from "./hooks/useAuth";
import Dashboard from "./pages/Dashboard";
import AnomalyFeed from "./pages/AnomalyFeed";
import Services from "./pages/Services";
import Alerts from "./pages/Alerts";
import SettingsPage from "./pages/Settings";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import logo from "./assets/logo.png";
import { useSocketStatus } from "./hooks/useSocketStatus";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "feed", label: "Anomaly Feed", icon: Radio },
  { id: "services", label: "Services", icon: Server },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isAdmin, handleLogout } = useAuth();
  const socketStatus = useSocketStatus();

  const criticalCount = useAppSelector(
    (s) => s.anomalies.items.filter((a) => a.severity === "critical").length,
  );

  useAnomalySocket();

  useEffect(() => {
    if (!isAuthenticated) return;
    dispatch(fetchAnomalies());
    dispatch(fetchServices());
    dispatch(fetchStats());
  }, [dispatch, isAuthenticated]);

  // redirect to dashboard if viewer tries to access settings
  useEffect(() => {
    if (page === "settings" && !isAdmin) setPage("dashboard");
  }, [page, isAdmin]);

  // show login if not authenticated
  if (!isAuthenticated) return <Login />;

  const renderPage = () => {
    if (page === "dashboard")
      return (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      );
    if (page === "feed")
      return (
        <ProtectedRoute>
          <AnomalyFeed />
        </ProtectedRoute>
      );
    if (page === "services")
      return (
        <ProtectedRoute>
          <Services />
        </ProtectedRoute>
      );
    if (page === "alerts")
      return (
        <ProtectedRoute>
          <Alerts />
        </ProtectedRoute>
      );
    if (page === "settings")
      return (
        <ProtectedRoute
          requiredRole="admin"
          fallback={
            <div className="flex items-center justify-center h-full">
              <p className="text-white/30 text-sm">
                Access denied — admin only
              </p>
            </div>
          }
        >
          <SettingsPage />
        </ProtectedRoute>
      );
  };

  return (
    <div className="flex h-screen overflow-hidden p-3 gap-3">
      {/* ── Sidebar ── */}
      <aside
        className="w-56 shrink-0 flex flex-col py-5 px-3 gap-1 rounded-2xl border border-white/20"
        style={{
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Logo */}
        <div className="pl-4 pr-4 mt-1 mb-2 pb-1">
          <img
            src={logo}
            alt="mintlytics"
            className="w-3/4 object-contain"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <p
            className="text-[10px] mt-1 font-medium tracking-wide whitespace-nowrap"
            style={{
              color: "#a78bfa",
              textShadow: "0 0 8px #a78bfa, 0 0 16px #7c3aed",
            }}
          >
            Turning Logs into Intelligence
          </p>
        </div>

        {/* Nav links */}
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left border
              ${
                page === id
                  ? "bg-white/25 text-white border-white/30"
                  : "text-white/60 hover:bg-white/10 hover:text-white border-transparent"
              }`}
          >
            <Icon size={17} />
            {label}
            {page === id && <ChevronRight size={14} className="ml-auto" />}
          </button>
        ))}

        {/* Bottom links */}
        <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-white/10">
          {/* Alerts with live critical badge */}
          <button
            onClick={() => setPage("alerts")}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left border
              ${
                page === "alerts"
                  ? "bg-white/25 text-white border-white/30"
                  : "text-white/60 hover:bg-white/10 hover:text-white border-transparent"
              }`}
          >
            <Bell size={17} />
            Alerts
            {criticalCount > 0 && (
              <span
                className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-500 text-white min-w-[18px] text-center"
                style={{ boxShadow: "0 0 8px #f87171" }}
              >
                {criticalCount}
              </span>
            )}
            {page === "alerts" && criticalCount === 0 && (
              <ChevronRight size={14} className="ml-auto" />
            )}
          </button>

          {/* Settings — admin only */}
          {isAdmin && (
            <button
              onClick={() => setPage("settings")}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left border
                ${
                  page === "settings"
                    ? "bg-white/25 text-white border-white/30"
                    : "text-white/60 hover:bg-white/10 hover:text-white border-transparent"
                }`}
            >
              <SettingsIcon size={17} />
              Settings
              {page === "settings" && (
                <ChevronRight size={14} className="ml-auto" />
              )}
            </button>
          )}

          {/* User avatar + logout */}
          <div className="mt-2 pt-3 border-t border-white/10 flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user?.avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">
                {user?.fullName}
              </p>
              <p className="text-[10px] text-white/40 capitalize">
                {user?.role}
              </p>
            </div>
            <button
              onClick={handleLogout}
              aria-label="Logout"
              className="text-white/30 hover:text-red-400 transition-all"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main
        className="flex-1 overflow-y-auto rounded-2xl border border-white/20 p-6"
        style={{
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Top bar */}
        <div className="flex justify-end mb-5">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                socketStatus === "connected"
                  ? "bg-emerald-400"
                  : socketStatus === "connecting"
                    ? "bg-amber-400 animate-pulse"
                    : "bg-red-400"
              }`}
            />
            <p className="text-[10px] text-white/40">
              {socketStatus === "connected"
                ? "Pipeline connected"
                : socketStatus === "connecting"
                  ? "Connecting..."
                  : "Pipeline disconnected"}
            </p>
          </div>
        </div>

        {renderPage()}
      </main>
      {/* ── Toast notifications ── */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(30, 10, 80, 0.95)",
            backdropFilter: "blur(12px)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "12px",
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
}
