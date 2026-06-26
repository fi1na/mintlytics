import { AlertTriangle } from "lucide-react";
import type { Severity } from "../../constants/severity";
import {
  SEVERITY_GRAD,
  GLOW_STRONG,
  DOT_COLORS,
} from "../../constants/severity";

interface Props {
  label: Severity;
  count: number;
  isActive: boolean;
}

const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

export default function SummaryCard({ label, count, isActive }: Props) {
  const glowColor = count > 0 ? GLOW_STRONG[label] : "transparent";

  return (
    <div
      className="rounded-2xl border transition-all duration-300"
      style={{
        ...GLASS_BG,
        boxShadow: `0 0 20px ${glowColor}`,
        borderColor: isActive ? DOT_COLORS[label] : "rgba(255,255,255,0.2)",
        transform: isActive ? "scale(1.03)" : "scale(1)",
      }}
    >
      <div className="p-4 flex items-center gap-3">
        <div
          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${SEVERITY_GRAD[label]} flex items-center justify-center shadow-lg`}
        >
          <AlertTriangle size={17} className="text-white" />
        </div>
        <div>
          <p className="text-xl font-bold text-white">{count}</p>
          <p className="text-xs text-white/50 capitalize">{label}</p>
        </div>
        {isActive && (
          <span className="ml-auto text-[10px] text-white/50 border border-white/20 px-2 py-0.5 rounded-full">
            active
          </span>
        )}
      </div>
    </div>
  );
}
