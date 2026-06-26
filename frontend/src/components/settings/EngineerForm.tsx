import { useEngineerForm } from "../../hooks/useEngineerForm";
import { ROLE_OPTIONS } from "../../constants/roles";

interface Props {
  onClose: () => void;
}

const INPUT_BASE =
  "bg-white/10 border rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 outline-none transition-all w-full";
const INPUT_OK = "border-white/20 focus:border-violet-400/50";
const INPUT_ERR = "border-red-400/50 focus:border-red-400/70";

export default function EngineerForm({ onClose }: Props) {
  const { form, errors, update, submit, reset } = useEngineerForm(onClose);

  const handleCancel = () => {
    reset();
    onClose();
  };

  return (
    <div
      className="px-5 py-4 border-b border-white/10 grid grid-cols-2 gap-3"
      style={{ background: "rgba(0,0,0,0.15)" }}
    >
      {/* Name */}
      <div className="flex flex-col gap-1">
        <input
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className={`${INPUT_BASE} ${errors.name ? INPUT_ERR : INPUT_OK}`}
        />
        {errors.name && (
          <p className="text-[10px] text-red-400 px-1">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <input
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className={`${INPUT_BASE} ${errors.email ? INPUT_ERR : INPUT_OK}`}
        />
        {errors.email && (
          <p className="text-[10px] text-red-400 px-1">{errors.email}</p>
        )}
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1">
        <input
          type="tel"
          placeholder="Phone (+91-XXXXXXXXXX)"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={`${INPUT_BASE} ${errors.phone ? INPUT_ERR : INPUT_OK}`}
        />
        {errors.phone && (
          <p className="text-[10px] text-red-400 px-1">{errors.phone}</p>
        )}
      </div>

      {/* Role */}
      <select
        value={form.role}
        onChange={(e) => update("role", e.target.value as typeof form.role)}
        className={`${INPUT_BASE} ${INPUT_OK} cursor-pointer`}
      >
        {ROLE_OPTIONS.map((r) => (
          <option key={r} value={r} className="bg-[#2d1b69] capitalize">
            {r.charAt(0).toUpperCase() + r.slice(1)}
          </option>
        ))}
      </select>

      {/* Actions */}
      <div className="col-span-2 flex gap-2 pt-1">
        <button
          onClick={submit}
          className="flex-1 text-xs px-3 py-2 rounded-xl bg-violet-500/30 text-violet-300 border border-violet-400/30 hover:bg-violet-500/40 transition-all font-medium"
        >
          Save Engineer
        </button>
        <button
          onClick={handleCancel}
          className="text-xs px-4 py-2 rounded-xl bg-white/5 text-white/40 border border-white/10 hover:bg-white/10 transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
