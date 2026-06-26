import { useMemo } from "react";
import { Search, Filter } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setSeverityFilter, setSearchQuery } from "../store/anomalySlice";
import type { Severity } from "../constants/severity";
import type { IncidentStatus } from "../data/mockData";
import { SEVERITY_STYLES, DOT_STYLES } from "../constants/severity";
import { STATUS_STYLES, STATUS_LABEL } from "../constants/status";

const SEVERITY_FILTERS: ("all" | Severity)[] = [
  "all",
  "critical",
  "warning",
  "info",
];

const GLASS = "rounded-2xl border border-white/20";
const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

export default function AnomalyFeed() {
  const dispatch = useAppDispatch();
  const filteredItems = useAppSelector((s) => s.anomalies.filteredItems);
  const severityFilter = useAppSelector((s) => s.anomalies.severityFilter);
  const searchQuery = useAppSelector((s) => s.anomalies.searchQuery);
  const loading = useAppSelector((s) => s.anomalies.loading);

  const resultCount = useMemo(() => filteredItems.length, [filteredItems]);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Anomaly Feed</h1>
        <p className="text-sm text-white/50 mt-0.5">
          All detected anomalies across your services
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div
          className={`flex items-center gap-2 px-3 py-2.5 ${GLASS} flex-1 max-w-sm`}
          style={GLASS_BG}
        >
          <Search size={15} className="text-white/30 shrink-0" />
          <input
            type="text"
            placeholder="Search service or message..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="text-sm text-white outline-none bg-transparent w-full placeholder-white/30"
          />
        </div>

        {/* Severity filter */}
        <div
          className={`flex items-center gap-2 px-3 py-2 ${GLASS}`}
          style={GLASS_BG}
        >
          <Filter size={14} className="text-white/30" />
          {SEVERITY_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => dispatch(setSeverityFilter(s))}
              className={`text-xs px-3 py-1.5 rounded-lg capitalize transition-all font-medium
                ${
                  severityFilter === s
                    ? "bg-white/25 text-white border border-white/30"
                    : "text-white/40 hover:bg-white/10 hover:text-white"
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-white/40 -mt-2">
        Showing{" "}
        <span className="text-violet-300 font-medium">{resultCount}</span>{" "}
        anomalies
      </p>

      {/* Table */}
      <div className={`${GLASS} overflow-hidden`} style={GLASS_BG}>
        {/* Table header */}
        <div className="grid grid-cols-[20px_80px_130px_1fr_110px_110px] gap-4 px-5 py-3 border-b border-white/10 text-xs font-medium text-white/30 uppercase tracking-wide">
          <span />
          <span>Time</span>
          <span>Service</span>
          <span>Message</span>
          <span>Status</span>
          <span>Tags</span>
        </div>

        {/* States */}
        {loading ? (
          <div className="px-5 py-12 text-center text-sm text-white/30">
            Loading anomalies...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-white/30">
            No anomalies match your filter
          </div>
        ) : (
          filteredItems.map((a) => {
            const severity = a.severity as Severity;
            const status = a.status as IncidentStatus;
            return (
              <div
                key={a.id}
                className="grid grid-cols-[20px_80px_130px_1fr_110px_110px] gap-4 px-5 py-3.5 border-b border-white/10 hover:bg-white/10 transition-all items-center last:border-0"
              >
                {/* Dot */}
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${DOT_STYLES[severity]}`}
                />

                {/* Time */}
                <span className="text-xs text-white/40 font-mono">
                  {a.time}
                </span>

                {/* Service */}
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-white">
                    {a.service}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md w-fit capitalize font-medium ${SEVERITY_STYLES[severity]}`}
                  >
                    {a.severity}
                  </span>
                </div>

                {/* Message */}
                <span className="text-xs text-white/60 truncate">
                  {a.message}
                </span>

                {/* Status */}
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-md w-fit font-medium flex items-center gap-1 ${STATUS_STYLES[status]}`}
                >
                  {STATUS_LABEL[status]}
                </span>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {a.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] bg-violet-500/20 text-violet-300 border border-violet-400/20 px-2 py-0.5 rounded-md font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
