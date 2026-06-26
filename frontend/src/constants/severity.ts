import { AlertTriangle, Zap, Info } from "lucide-react";

export type Severity = "critical" | "warning" | "info";

export const SEVERITY_STYLES: Record<Severity, string> = {
  critical: "bg-red-500/20 text-red-300 border border-red-400/30",
  warning: "bg-amber-500/20 text-amber-300 border border-amber-400/30",
  info: "bg-blue-500/20 text-blue-300 border border-blue-400/30",
};

export const SEVERITY_GRAD: Record<Severity, string> = {
  critical: "from-red-400 to-rose-600",
  warning: "from-amber-400 to-orange-500",
  info: "from-blue-400 to-indigo-500",
};

export const DOT_COLORS: Record<Severity, string> = {
  critical: "#f87171",
  warning: "#fbbf24",
  info: "#60a5fa",
};

export const GLOW: Record<Severity, string> = {
  critical: "0 0 12px #f8717140",
  warning: "0 0 12px #fbbf2440",
  info: "0 0 12px #60a5fa40",
};

export const GLOW_STRONG: Record<Severity, string> = {
  critical: "#f8717160",
  warning: "#fbbf2460",
  info: "#60a5fa60",
};

export const SEVERITY_ICONS: Record<Severity, any> = {
  critical: AlertTriangle,
  warning: Zap,
  info: Info,
};

export const DOT_STYLES: Record<Severity, string> = {
  critical: "bg-red-400",
  warning: "bg-amber-400",
  info: "bg-blue-400",
};
