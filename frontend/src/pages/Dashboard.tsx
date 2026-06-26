import { useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { AlertTriangle, Activity, Clock, Server } from "lucide-react";
import { useAppSelector } from "../store/hooks";

const GLASS = "rounded-2xl border border-white/20";
const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

const METRIC_CONFIG = [
  {
    key: "totalLogs",
    label: "Total Logs Processed",
    icon: Activity,
    grad: "from-violet-500 to-purple-600",
  },
  {
    key: "anomalies",
    label: "Anomalies Detected",
    icon: AlertTriangle,
    grad: "from-red-400 to-rose-600",
  },
  {
    key: "latency",
    label: "Avg Classification",
    icon: Clock,
    grad: "from-amber-400 to-orange-500",
  },
  {
    key: "services",
    label: "Services Monitored",
    icon: Server,
    grad: "from-emerald-400 to-teal-500",
  },
];

const INCIDENT_STATUS = [
  { key: "OPEN", label: "Open", color: "text-red-400" },
  { key: "ACKNOWLEDGED", label: "Acknowledged", color: "text-amber-400" },
  { key: "ESCALATED", label: "Escalated", color: "text-purple-400" },
  { key: "RESOLVED", label: "Resolved", color: "text-emerald-400" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl border border-white/20 px-3 py-2 text-xs text-white"
      style={{
        background: "rgba(60,20,120,0.85)",
        backdropFilter: "blur(8px)",
      }}
    >
      <p className="font-medium mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const anomalies = useAppSelector((s) => s.anomalies.items);
  const services = useAppSelector((s) => s.services.items);
  const totalLogs = useAppSelector((s) => s.stats.totalLogs);
  const avgLatency = useAppSelector((s) => s.stats.avgLatency);
  const p99Latency = useAppSelector((s) => s.stats.p99Latency);
  const logsDelta = useAppSelector((s) => s.stats.logsDelta);
  const chartData = useAppSelector((s) => s.stats.chartData);
  const typeData = useAppSelector((s) => s.stats.typeData);

  const criticalCount = useMemo(
    () => anomalies.filter((a) => a.severity === "critical").length,
    [anomalies],
  );

  const needAttention = useMemo(
    () => services.filter((s) => s.isCritical).length,
    [services],
  );

  const incidentCounts = useMemo(
    () =>
      INCIDENT_STATUS.map(({ key, label, color }) => ({
        label,
        color,
        count: anomalies.filter((a) => a.status === key).length,
      })),
    [anomalies],
  );

  const metrics = useMemo(
    () => [
      {
        key: "totalLogs",
        value: totalLogs.toLocaleString("en-US"),
        sub: logsDelta,
      },
      {
        key: "anomalies",
        value: String(anomalies.length),
        sub: `${criticalCount} critical`,
      },
      { key: "latency", value: avgLatency, sub: `p99 → ${p99Latency}` },
      {
        key: "services",
        value: String(services.length),
        sub: `${needAttention} need attention`,
      },
    ],
    [
      totalLogs,
      logsDelta,
      anomalies,
      criticalCount,
      avgLatency,
      p99Latency,
      services,
      needAttention,
    ],
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Dashboard</h1>
        <p className="text-sm text-white/50 mt-0.5">
          Live overview of your log anomaly pipeline
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-4">
        {METRIC_CONFIG.map(({ key, label, icon: Icon, grad }, i) => (
          <div key={key} className={`${GLASS} p-5`} style={GLASS_BG}>
            <div
              className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-3 shadow-lg`}
            >
              <Icon size={17} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-white">{metrics[i].value}</p>
            <p className="text-xs text-white/50 mt-0.5">{label}</p>
            <p className="text-xs text-white/30 mt-1">{metrics[i].sub}</p>
          </div>
        ))}
      </div>

      {/* Incident Status Strip */}
      <div className={`${GLASS} p-4 flex items-center gap-6`} style={GLASS_BG}>
        <p className="text-xs font-medium text-white/40 shrink-0">
          Incident Status
        </p>
        <div className="w-px h-4 bg-white/10 shrink-0" />
        {incidentCounts.map(({ label, color, count }) => (
          <div key={label} className="flex items-center gap-2">
            <p className={`text-lg font-bold ${color}`}>{count}</p>
            <p className="text-xs text-white/40">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className={`${GLASS} p-5`} style={GLASS_BG}>
          <p className="text-sm font-medium text-white mb-4">
            Anomalies Over Time
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.08)"
              />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 11, fill: "rgba(255,255,255,0.4)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "rgba(255,255,255,0.4)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="critical"
                stroke="#f87171"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="warning"
                stroke="#fbbf24"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-white/40">
              <span className="w-3 h-0.5 bg-red-400 inline-block rounded" />{" "}
              Critical
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/40">
              <span className="w-3 h-0.5 bg-amber-400 inline-block rounded" />{" "}
              Warning
            </span>
          </div>
        </div>

        <div className={`${GLASS} p-5`} style={GLASS_BG}>
          <p className="text-sm font-medium text-white mb-4">
            Anomaly Types Breakdown
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={typeData} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.08)"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "rgba(255,255,255,0.4)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: "rgba(255,255,255,0.4)" }}
                width={80}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="val" radius={[0, 6, 6, 0]}>
                {typeData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Anomalies */}
      <div className={`${GLASS} p-5`} style={GLASS_BG}>
        <p className="text-sm font-medium text-white mb-4">Recent Anomalies</p>
        <div className="flex flex-col gap-1">
          {anomalies.slice(0, 5).map((a) => (
            <div
              key={a.id}
              className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-white/10 transition-all"
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  a.severity === "critical"
                    ? "bg-red-400"
                    : a.severity === "warning"
                      ? "bg-amber-400"
                      : "bg-blue-400"
                }`}
              />
              <span className="text-xs text-white/40 w-16 shrink-0 font-mono">
                {a.time}
              </span>
              <span className="text-xs font-medium text-violet-300 w-32 shrink-0">
                {a.service}
              </span>
              <span className="text-xs text-white/60 truncate">
                {a.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
