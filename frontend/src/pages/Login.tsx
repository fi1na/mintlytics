import { useState, useEffect } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import StarField from "../components/login/StarField";
import SparkleStars from "../components/login/SparkleStars";
import DemoCredentials from "../components/login/DemoCredentials";
import logo from "../assets/logo.png";

const INPUT_BASE =
  "w-full bg-white/10 border rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all";
const INPUT_OK = "border-white/20 focus:border-violet-400/50";
const INPUT_ERR = "border-red-400/50 focus:border-red-400/70";

export default function Login() {
  const { handleLogin, handleClearError, error } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [touched, setTouched] = useState({ username: false, password: false });

  useEffect(() => {
    if (error) handleClearError();
  }, [username, password]);

  const handleSubmit = () => {
    setTouched({ username: true, password: true });
    if (!username.trim() || !password.trim()) return;
    handleLogin(username.trim(), password.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleSelectCredential = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
  };

  const usernameError =
    touched.username && !username.trim() ? "Username is required" : "";
  const passwordError =
    touched.password && !password.trim() ? "Password is required" : "";

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #2d1b69 0%, #4c2896 40%, #7c3fc8 70%, #a855c8 100%)",
      }}
    >
      {/* ── Background animations ── */}
      <StarField />
      <SparkleStars />

      {/* ── Login Card ── */}
      <div
        className="w-full max-w-sm rounded-3xl border border-white/20 p-8 flex flex-col gap-6 relative z-10"
        style={{
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <img
            src={logo}
            alt="mintlytics"
            className="w-40 object-contain"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <p
            className="text-[11px] font-medium tracking-wide"
            style={{ color: "#a78bfa", textShadow: "0 0 8px #a78bfa" }}
          >
            Turning Logs into Intelligence
          </p>
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-lg font-semibold text-white">Welcome back</h1>
          <p className="text-xs text-white/40 mt-0.5">
            Sign in to your account
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          {/* Username */}
          <div className="flex flex-col gap-1">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, username: true }))}
              onKeyDown={handleKeyDown}
              className={`${INPUT_BASE} ${usernameError ? INPUT_ERR : INPUT_OK}`}
            />
            {usernameError && (
              <p className="text-[10px] text-red-400 px-1">{usernameError}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, password: true }))}
                onKeyDown={handleKeyDown}
                className={`${INPUT_BASE} pr-10 ${passwordError ? INPUT_ERR : INPUT_OK}`}
              />
              <button
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-all"
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {passwordError && (
              <p className="text-[10px] text-red-400 px-1">{passwordError}</p>
            )}
          </div>

          {/* Server error */}
          {error && (
            <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3">
              <p className="text-xs text-red-300">{error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm font-medium hover:opacity-90 transition-all mt-1"
            style={{ boxShadow: "0 0 20px #7c3aed60" }}
          >
            <LogIn size={16} />
            Sign In
          </button>
        </div>

        {/* Demo credentials */}
        <DemoCredentials onSelect={handleSelectCredential} />
      </div>
    </div>
  );
}
