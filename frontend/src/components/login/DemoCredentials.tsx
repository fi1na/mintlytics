interface Credential {
  role: string;
  user: string;
  pass: string;
}

interface Props {
  onSelect: (user: string, pass: string) => void;
}

const CREDENTIALS: Credential[] = [
  { role: "Admin", user: "admin", pass: "mintlytics@123" },
  { role: "Viewer", user: "viewer", pass: "viewer@123" },
];

export default function DemoCredentials({ onSelect }: Props) {
  return (
    <div
      className="rounded-xl border border-white/10 p-3 flex flex-col gap-1.5"
      style={{ background: "rgba(0,0,0,0.2)" }}
    >
      <p className="text-[10px] text-white/30 font-medium uppercase tracking-wide mb-0.5">
        Demo Credentials
      </p>
      {CREDENTIALS.map(({ role, user, pass }) => (
        <button
          key={role}
          onClick={() => onSelect(user, pass)}
          className="flex items-center justify-between text-[11px] hover:bg-white/5 px-2 py-1 rounded-lg transition-all text-left"
        >
          <span className="text-white/50">{role}</span>
          <span className="text-white/30 font-mono">
            {user} / {pass}
          </span>
        </button>
      ))}
    </div>
  );
}
