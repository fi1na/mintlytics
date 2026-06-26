import type { Anomaly } from "../../data/mockData";
import type { Severity } from "../../constants/severity";
import type { UserRole } from "../../store/authSlice";
import { SEVERITY_STYLES, DOT_COLORS } from "../../constants/severity";
import { useExpandable } from "../../hooks/useExpandable";
import AlertRow from "./AlertRow";

interface Props {
  label: string;
  items: Anomaly[];
  severity: Severity;
  userRole: UserRole;
  userName: string;
}

const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

export default function AlertGroup({
  label,
  items,
  severity,
  userRole,
  userName,
}: Props) {
  const { toggle, isExpanded } = useExpandable();

  if (items.length === 0) return null;

  return (
    <div
      className="rounded-2xl border border-white/20 overflow-hidden"
      style={GLASS_BG}
    >
      {/* Group header */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10">
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: DOT_COLORS[severity] }}
        />
        <p className="text-sm font-medium text-white">{label}</p>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-md font-medium ml-1 ${SEVERITY_STYLES[severity]}`}
        >
          {items.length}
        </span>
      </div>

      {/* Alert rows */}
      {items.map((anomaly) => (
        <AlertRow
          key={anomaly.id}
          anomaly={anomaly}
          isExpanded={isExpanded(anomaly.id)}
          onToggle={() => toggle(anomaly.id)}
          userRole={userRole}
          userName={userName}
        />
      ))}
    </div>
  );
}
