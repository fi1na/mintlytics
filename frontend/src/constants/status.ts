import type { IncidentStatus } from "../data/mockData";

export const STATUS_STYLES: Record<IncidentStatus, string> = {
  OPEN: "bg-red-500/20 text-red-300 border border-red-400/30",
  ACKNOWLEDGED: "bg-amber-500/20 text-amber-300 border border-amber-400/30",
  RESOLVED: "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30",
  ESCALATED: "bg-purple-500/20 text-purple-300 border border-purple-400/30",
};

export const STATUS_DOT: Record<IncidentStatus, string> = {
  OPEN: "bg-red-400 animate-pulse",
  ACKNOWLEDGED: "bg-amber-400",
  RESOLVED: "bg-emerald-400",
  ESCALATED: "bg-purple-400 animate-pulse",
};

export const STATUS_LABEL: Record<IncidentStatus, string> = {
  OPEN: "Open",
  ACKNOWLEDGED: "Acknowledged",
  RESOLVED: "Resolved",
  ESCALATED: "Escalated",
};
