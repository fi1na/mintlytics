import { useMemo } from "react";
import { useAppSelector } from "../store/hooks";
import { AlertTriangle, CheckCircle, Clock, Activity } from "lucide-react";

const GLASS = "rounded-2xl border border-white/20";
const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

const SUMMARY_CONFIG = [
  {
    key: "total",
    label: "Total Services",
    icon: Activity,
    grad: "from-violet-500 to-purple-600",
  },
  {
    key: "healthy",
    label: "Healthy",
    icon: CheckCircle,
    grad: "from-emerald-400 to-teal-500",
  },
  {
    key: "critical",
    label: "Need Attention",
    icon: AlertTriangle,
    grad: "from-red-400 to-rose-600",
  },
];

function HealthBar({ value }: { value: number }) {
  const color =
    value >= 95
      ? "bg-emerald-400"
      : value >= 80
        ? "bg-amber-400"
        : "bg-red-400";

  return (
    <div className="w-full bg-white/10 rounded-full h-1.5 mt-1">
      <div
        className={`h-1.5 rounded-full transition-all ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function HealthValue({ value }: { value: number }) {
  const color =
    value >= 95
      ? "text-emerald-400"
      : value >= 80
        ? "text-amber-400"
        : "text-red-400";
  return <span className={color}>{value}%</span>;
}

export default function Services() {
  const services = useAppSelector((s) => s.services.items);
  const loading = useAppSelector((s) => s.services.loading);

  const summary = useMemo(
    () => ({
      total: services.length,
      healthy: services.filter((s) => s.health >= 95).length,
      critical: services.filter((s) => s.isCritical).length,
    }),
    [services],
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-white/40 text-sm">Loading services...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Services</h1>
        <p className="text-sm text-white/50 mt-0.5">
          Health status of all monitored microservices
        </p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4">
        {SUMMARY_CONFIG.map(({ key, label, icon: Icon, grad }) => (
          <div
            key={key}
            className={`${GLASS} p-4 flex items-center gap-3`}
            style={GLASS_BG}
          >
            <div
              className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-lg`}
            >
              <Icon size={17} className="text-white" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">
                {summary[key as keyof typeof summary]}
              </p>
              <p className="text-xs text-white/50">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-3 gap-4">
        {services.map((s) => (
          <div
            key={s.name}
            className={`${GLASS} p-5 transition-all hover:bg-white/15
              ${s.isCritical ? "border-red-400/30" : "border-white/20"}`}
            style={GLASS_BG}
          >
            {/* Top row */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <p className="text-sm font-medium text-white">{s.name}</p>
                  <p className="text-xs text-white/40">{s.env}</p>
                </div>
              </div>
              {s.isCritical && (
                <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-400/30 px-2 py-0.5 rounded-lg font-medium">
                  Critical
                </span>
              )}
            </div>

            {/* Health bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-0.5">
                <span className="text-white/40">Health</span>
                <HealthValue value={s.health} />
              </div>
              <HealthBar value={s.health} />
            </div>

            {/* Stats row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Clock size={12} />
                {s.latency}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <AlertTriangle
                  size={12}
                  className={s.anomalies > 2 ? "text-red-400" : "text-white/20"}
                />
                {s.anomalies} anomalies
              </div>
              <div
                className="w-2.5 h-2.5 rounded-full shadow-md"
                style={{ backgroundColor: s.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
