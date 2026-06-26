export type Role = "primary" | "secondary" | "manager";

export const ROLE_STYLES: Record<Role, string> = {
  primary: "bg-violet-500/20 text-violet-300 border border-violet-400/30",
  secondary: "bg-blue-500/20 text-blue-300 border border-blue-400/30",
  manager: "bg-amber-500/20 text-amber-300 border border-amber-400/30",
};

export const ROLE_GRAD: Record<Role, string> = {
  primary: "from-violet-500 to-purple-600",
  secondary: "from-blue-400 to-indigo-500",
  manager: "from-amber-400 to-orange-500",
};

export const ROLE_OPTIONS: Role[] = ["primary", "secondary", "manager"];
