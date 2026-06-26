import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle, XCircle } from "lucide-react";
import { useAppDispatch } from "../../store/hooks";
import {
  acknowledgeAnomaly,
  resolveAnomaly,
  addNoteToAnomaly,
} from "../../store/anomalySlice";
import type { Anomaly } from "../../data/mockData";
import type { Severity } from "../../constants/severity";
import type { UserRole } from "../../store/authSlice";
import {
  SEVERITY_STYLES,
  SEVERITY_ICONS,
  DOT_COLORS,
  GLOW,
} from "../../constants/severity";
import {
  STATUS_STYLES,
  STATUS_DOT,
  STATUS_LABEL,
} from "../../constants/status";

interface Props {
  anomaly: Anomaly;
  isExpanded: boolean;
  onToggle: () => void;
  userRole: UserRole;
  userName: string;
}

export default function AlertRow({
  anomaly,
  isExpanded,
  onToggle,
  userRole,
  userName,
}: Props) {
  const dispatch = useAppDispatch();
  const severity = anomaly.severity as Severity;
  const Icon = SEVERITY_ICONS[severity];
  const dotColor = DOT_COLORS[severity];

  const [note, setNote] = useState(anomaly.notes ?? "");

  const isAdmin = userRole === "admin";
  const isOpen = anomaly.status === "OPEN" || anomaly.status === "ESCALATED";
  const isAcked = anomaly.status === "ACKNOWLEDGED";
  const isResolved = anomaly.status === "RESOLVED";

  return (
    <div
      onClick={onToggle}
      className="border-b border-white/10 last:border-0 cursor-pointer transition-all duration-200 group"
      style={{ background: isExpanded ? `${dotColor}15` : "transparent" }}
    >
      {/* ── Row ── */}
      <div className="flex items-start gap-4 px-5 py-4 group-hover:bg-white/10 transition-all duration-200">
        {/* Icon */}
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200"
          style={{
            background: `${dotColor}20`,
            border: `1px solid ${dotColor}40`,
            boxShadow: isExpanded ? GLOW[severity] : "none",
          }}
        >
          <Icon size={14} style={{ color: dotColor }} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs font-medium text-white">
              {anomaly.service}
            </span>
            <span className="text-[10px] text-white/30 font-mono">
              {anomaly.time}
            </span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${SEVERITY_STYLES[severity]}`}
            >
              {anomaly.type}
            </span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ml-auto flex items-center gap-1 ${STATUS_STYLES[anomaly.status]}`}
            >
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full ${STATUS_DOT[anomaly.status]}`}
              />
              {STATUS_LABEL[anomaly.status]}
            </span>
          </div>
          <p className="text-xs text-white/60 group-hover:text-white/80 transition-all duration-200">
            {anomaly.message}
          </p>
        </div>

        {/* Chevron */}
        <div className="shrink-0 text-white/30 group-hover:text-white/60 transition-all duration-200 mt-1">
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </div>

      {/* ── Expanded details ── */}
      {isExpanded && (
        <div className="px-5 pb-4 ml-12" onClick={(e) => e.stopPropagation()}>
          <div
            className="rounded-xl p-3 border border-white/10 flex flex-col gap-3"
            style={{ background: "rgba(0,0,0,0.2)" }}
          >
            {/* Details grid */}
            <div>
              <p className="text-[11px] text-white/40 uppercase tracking-wide font-medium mb-2">
                Details
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[10px] text-white/30">Service</p>
                  <p className="text-xs text-white font-medium">
                    {anomaly.service}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-white/30">Type</p>
                  <p className="text-xs text-white font-medium">
                    {anomaly.type}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-white/30">Time</p>
                  <p className="text-xs text-white font-medium font-mono">
                    {anomaly.time}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-white/30">Status</p>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${STATUS_STYLES[anomaly.status]}`}
                  >
                    {STATUS_LABEL[anomaly.status]}
                  </span>
                </div>
                {anomaly.acknowledgedBy && (
                  <div className="col-span-2">
                    <p className="text-[10px] text-white/30">Acknowledged by</p>
                    <p className="text-xs text-amber-300 font-medium">
                      {anomaly.acknowledgedBy} at {anomaly.acknowledgedAt}
                    </p>
                  </div>
                )}
                {anomaly.resolvedBy && (
                  <div className="col-span-2">
                    <p className="text-[10px] text-white/30">Resolved by</p>
                    <p className="text-xs text-emerald-300 font-medium">
                      {anomaly.resolvedBy} at {anomaly.resolvedAt}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <p className="text-[10px] text-white/30 mb-1">Full Message</p>
              <p className="text-xs text-white/70">{anomaly.message}</p>
            </div>

            {/* Tags */}
            <div>
              <p className="text-[10px] text-white/30 mb-1">Tags</p>
              <div className="flex flex-wrap gap-1">
                {anomaly.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] bg-violet-500/20 text-violet-300 border border-violet-400/20 px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Notes — only when acknowledged */}
            {isAcked && isAdmin && (
              <div>
                <p className="text-[10px] text-white/30 mb-1">Engineer Notes</p>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onBlur={() =>
                    dispatch(addNoteToAnomaly({ id: anomaly.id, note }))
                  }
                  placeholder="Add notes about this incident..."
                  rows={2}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-violet-400/50 resize-none transition-all"
                />
              </div>
            )}

            {/* Admin action buttons */}
            {isAdmin && !isResolved && (
              <div className="flex gap-2 pt-1 border-t border-white/10">
                {isOpen && (
                  <button
                    onClick={() =>
                      dispatch(
                        acknowledgeAnomaly({ id: anomaly.id, by: userName }),
                      )
                    }
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/30 hover:bg-amber-500/30 transition-all font-medium"
                  >
                    <CheckCircle size={13} /> Acknowledge
                  </button>
                )}
                {isAcked && (
                  <button
                    onClick={() =>
                      dispatch(resolveAnomaly({ id: anomaly.id, by: userName }))
                    }
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-500/30 transition-all font-medium"
                  >
                    <XCircle size={13} /> Resolve
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
