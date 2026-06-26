import { ToggleLeft, ToggleRight } from "lucide-react";

interface Props {
  value: boolean;
  onChange: () => void;
  label: string;
  sub?: string;
}

export default function Toggle({ value, onChange, label, sub }: Props) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <p className="text-xs text-white font-medium">{label}</p>
        {sub && <p className="text-[10px] text-white/30 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={onChange}
        aria-label={`Toggle ${label}`}
        className="transition-all duration-200 hover:opacity-80 shrink-0 ml-4"
      >
        {value ? (
          <ToggleRight size={28} className="text-violet-400" />
        ) : (
          <ToggleLeft size={28} className="text-white/20" />
        )}
      </button>
    </div>
  );
}
