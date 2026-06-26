import { Clock } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { updateEscalationPolicy } from "../../store/settingsSlice";
import Toggle from "./Toggle";

const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};
const INNER_BG = { background: "rgba(0,0,0,0.15)" };
const INPUT_CLS =
  "w-16 bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-sm text-white outline-none text-center focus:border-violet-400/50 transition-all";

interface DelayCardProps {
  label: string;
  sub: string;
  value: number;
  onChange: (val: number) => void;
}

function DelayCard({ label, sub, value, onChange }: DelayCardProps) {
  return (
    <div className="rounded-2xl border border-white/20 p-4" style={INNER_BG}>
      <p className="text-xs text-white/40 mb-2">{label}</p>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={5}
          max={60}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={INPUT_CLS}
        />
        <span className="text-xs text-white/40">minutes</span>
      </div>
      <p className="text-[10px] text-white/30 mt-2">{sub}</p>
    </div>
  );
}

const TOGGLES = [
  {
    key: "autoCallEnabled" as const,
    label: "Auto phone call",
    sub: "Trigger call if email unanswered",
  },
  {
    key: "autoEscalate" as const,
    label: "Auto escalate",
    sub: "Escalate to manager if call unanswered",
  },
];

export default function EscalationPolicy() {
  const dispatch = useAppDispatch();
  const policy = useAppSelector((s) => s.settings.escalationPolicy);

  return (
    <div
      className="rounded-2xl border border-white/20 overflow-hidden"
      style={GLASS_BG}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-4 border-b border-white/10">
        <Clock size={16} className="text-amber-400" />
        <p className="text-sm font-medium text-white">Escalation Policy</p>
      </div>

      <div className="px-5 py-4 flex flex-col gap-4">
        {/* Delay cards */}
        <div className="grid grid-cols-2 gap-4">
          <DelayCard
            label="Email → Call delay"
            sub="If no response to email, call is triggered"
            value={policy.firstResponseMins}
            onChange={(val) =>
              dispatch(updateEscalationPolicy({ firstResponseMins: val }))
            }
          />
          <DelayCard
            label="Call → Escalate delay"
            sub="If no answer on call, escalate to manager"
            value={policy.secondResponseMins}
            onChange={(val) =>
              dispatch(updateEscalationPolicy({ secondResponseMins: val }))
            }
          />
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
          {TOGGLES.map(({ key, label, sub }) => (
            <Toggle
              key={key}
              label={label}
              sub={sub}
              value={policy[key]}
              onChange={() =>
                dispatch(updateEscalationPolicy({ [key]: !policy[key] }))
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
