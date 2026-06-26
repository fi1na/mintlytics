import { useMemo, useState } from "react";
import { useAppSelector } from "../store/hooks";
import { useAuth } from "../hooks/useAuth";
import type { Severity } from "../constants/severity";
import SummaryCard from "../components/alerts/SummaryCard";
import AlertGroup from "../components/alerts/AlertGroup";

const GROUPS: { label: string; severity: Severity }[] = [
  { label: "Critical Alerts", severity: "critical" },
  { label: "Warnings", severity: "warning" },
  { label: "Info", severity: "info" },
];

const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

export default function Alerts() {
  const anomalies = useAppSelector((s) => s.anomalies.items);
  const { user, isAdmin } = useAuth();
  const [activeFilter, setActiveFilter] = useState<Severity | null>(null);

  const grouped = useMemo(
    () => ({
      critical: anomalies.filter((a) => a.severity === "critical"),
      warning: anomalies.filter((a) => a.severity === "warning"),
      info: anomalies.filter((a) => a.severity === "info"),
    }),
    [anomalies],
  );

  const visibleGroups = useMemo(
    () =>
      activeFilter ? GROUPS.filter((g) => g.severity === activeFilter) : GROUPS,
    [activeFilter],
  );

  const toggleFilter = (severity: Severity) =>
    setActiveFilter((prev) => (prev === severity ? null : severity));

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Alerts</h1>
          <p className="text-sm text-white/50 mt-0.5">
            All active alerts grouped by severity
          </p>
        </div>
        {!isAdmin && (
          <span className="text-[10px] bg-white/10 text-white/40 border border-white/20 px-3 py-1 rounded-full">
            View only
          </span>
        )}
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4">
        {GROUPS.map(({ severity }) => (
          <div
            key={severity}
            onClick={() => toggleFilter(severity)}
            className="cursor-pointer"
          >
            <SummaryCard
              label={severity}
              count={grouped[severity].length}
              isActive={activeFilter === severity}
            />
          </div>
        ))}
      </div>

      {/* Active filter label */}
      {activeFilter && (
        <div className="flex items-center gap-2 -mt-2">
          <p className="text-xs text-white/40">
            Filtering by{" "}
            <span className="text-violet-300 font-medium capitalize">
              {activeFilter}
            </span>
          </p>
          <button
            onClick={() => setActiveFilter(null)}
            className="text-[10px] text-white/30 hover:text-white/60 underline transition-all"
          >
            clear
          </button>
        </div>
      )}

      {/* Alert groups */}
      {visibleGroups.map(({ label, severity }) => (
        <AlertGroup
          key={severity}
          label={label}
          items={grouped[severity]}
          severity={severity}
          userRole={user?.role ?? "viewer"}
          userName={user?.fullName ?? ""}
        />
      ))}

      {/* Empty state */}
      {anomalies.length === 0 && (
        <div
          className="rounded-2xl border border-white/20 p-12 text-center"
          style={GLASS_BG}
        >
          <p className="text-white/30 text-sm">No active alerts</p>
        </div>
      )}
    </div>
  );
}
