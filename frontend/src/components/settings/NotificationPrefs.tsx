import { Bell } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { updateNotificationPrefs } from "../../store/settingsSlice";
import type { NotificationPrefs } from "../../store/settingsSlice";
import Toggle from "./Toggle";

const GLASS_BG = {
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(12px)",
};

interface TogglesConfig {
  key: keyof NotificationPrefs;
  label: string;
  sub: string;
}

const TOGGLES: TogglesConfig[] = [
  {
    key: "toastCritical",
    label: "Toast — Critical",
    sub: "Show toast notification for critical anomalies",
  },
  {
    key: "toastWarning",
    label: "Toast — Warning",
    sub: "Show toast notification for warning anomalies",
  },
  {
    key: "toastInfo",
    label: "Toast — Info",
    sub: "Show toast notification for info anomalies",
  },
  {
    key: "emailOnCritical",
    label: "Email on Critical",
    sub: "Send escalation email when critical anomaly detected",
  },
];

export default function NotificationPrefs() {
  const dispatch = useAppDispatch();
  const prefs = useAppSelector((s) => s.settings.notificationPrefs);

  return (
    <div
      className="rounded-2xl border border-white/20 overflow-hidden"
      style={GLASS_BG}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-4 border-b border-white/10">
        <Bell size={16} className="text-blue-400" />
        <p className="text-sm font-medium text-white">
          Notification Preferences
        </p>
      </div>

      {/* Toggles */}
      <div className="px-5 py-4 flex flex-col gap-3">
        {TOGGLES.map(({ key, label, sub }) => (
          <Toggle
            key={key}
            label={label}
            sub={sub}
            value={prefs[key]}
            onChange={() =>
              dispatch(updateNotificationPrefs({ [key]: !prefs[key] }))
            }
          />
        ))}
      </div>
    </div>
  );
}
