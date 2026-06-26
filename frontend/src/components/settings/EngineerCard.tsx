import { Mail, Phone, Trash2 } from "lucide-react";
import { useAppDispatch } from "../../store/hooks";
import { removeEngineer } from "../../store/settingsSlice";
import type { OnCallEngineer } from "../../store/settingsSlice";
import { ROLE_STYLES, ROLE_GRAD } from "../../constants/roles";

interface Props {
  engineer: OnCallEngineer;
  index: number;
}

export default function EngineerCard({ engineer, index }: Props) {
  const dispatch = useAppDispatch();

  return (
    <div
      className="flex items-center gap-4 px-5 py-4 border-b border-white/10 last:border-0 transition-all"
      style={{ background: "transparent" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
        const btn = e.currentTarget.querySelector("button");
        if (btn) btn.style.opacity = "1";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        const btn = e.currentTarget.querySelector("button");
        if (btn) btn.style.opacity = "0";
      }}
    >
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full bg-gradient-to-br ${ROLE_GRAD[engineer.role]} flex items-center justify-center text-white text-xs font-bold shrink-0`}
      >
        {index + 1}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-xs font-medium text-white">{engineer.name}</p>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium capitalize ${ROLE_STYLES[engineer.role]}`}
          >
            {engineer.role}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[11px] text-white/40">
            <Mail size={10} /> {engineer.email}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-white/40">
            <Phone size={10} /> {engineer.phone}
          </span>
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          dispatch(removeEngineer(engineer.id));
        }}
        aria-label={`Remove ${engineer.name}`}
        className="text-white/20 hover:text-red-400 transition-all"
        style={{ opacity: 0 }}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
