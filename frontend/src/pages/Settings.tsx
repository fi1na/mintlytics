import { useState, useCallback } from "react";
import { Plus, Shield } from "lucide-react";
import { useAppSelector } from "../store/hooks";
import EngineerCard from "../components/settings/EngineerCard";
import EngineerForm from "../components/settings/EngineerForm";
import EscalationPolicy from "../components/settings/EscalationPolicy";
import NotificationPrefs from "../components/settings/NotificationPrefs";

const GLASS = "rounded-2xl border border-white/20";
const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

export default function Settings() {
  const engineers = useAppSelector((s) => s.settings.engineers);
  const [showForm, setShowForm] = useState(false);

  const handleClose = useCallback(() => setShowForm(false), []);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Settings</h1>
        <p className="text-sm text-white/50 mt-0.5">
          Configure on-call roster, escalation policy and notifications
        </p>
      </div>

      {/* ── On-call Roster ── */}
      <div className={`${GLASS} overflow-hidden`} style={GLASS_BG}>
        {/* Section header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-violet-400" />
            <p className="text-sm font-medium text-white">On-Call Roster</p>
            <span className="text-[10px] bg-white/10 text-white/40 px-2 py-0.5 rounded-full">
              {engineers.length} engineers
            </span>
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-violet-500/20 text-violet-300 border border-violet-400/30 hover:bg-violet-500/30 transition-all"
          >
            <Plus size={13} />
            {showForm ? "Cancel" : "Add Engineer"}
          </button>
        </div>

        {/* Add form */}
        {showForm && <EngineerForm onClose={handleClose} />}

        {/* Engineer list */}
        {engineers.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm text-white/30">No engineers added yet</p>
            <p className="text-xs text-white/20 mt-1">
              Add an engineer to set up on-call rotation
            </p>
          </div>
        ) : (
          engineers.map((engineer, i) => (
            <EngineerCard key={engineer.id} engineer={engineer} index={i} />
          ))
        )}
      </div>

      {/* ── Escalation Policy ── */}
      <EscalationPolicy />

      {/* ── Notification Preferences ── */}
      <NotificationPrefs />
    </div>
  );
}
