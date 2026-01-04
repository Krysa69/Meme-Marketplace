import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const usernameError = useMemo(() => {
    if (username.length === 0) return "";
    if (username.length < 3) return "Username musí mít aspoň 3 znaky.";
    return "";
  }, [username]);

  const passwordError = useMemo(() => {
    if (password.length === 0) return "";
    if (password.length < 5) return "Password musí mít aspoň 5 znaků.";
    return "";
  }, [password]);

  const canSubmit = username.length >= 3 && password.length >= 5;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    login(username.trim());
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white grid place-items-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-gray-900 border border-gray-800 p-6">
        <h1 className="text-2xl font-bold">Login</h1>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-gray-300">Username</label>
            <input
              className="mt-1 w-full rounded-xl bg-gray-950 border border-gray-800 px-3 py-2 outline-none focus:border-gray-600"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {usernameError && <p className="text-sm text-red-300 mt-1">{usernameError}</p>}
          </div>

          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              className="mt-1 w-full rounded-xl bg-gray-950 border border-gray-800 px-3 py-2 outline-none focus:border-gray-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
            {passwordError && <p className="text-sm text-red-300 mt-1">{passwordError}</p>}
          </div>

          <button
            disabled={!canSubmit}
            className="w-full rounded-xl bg-white text-gray-950 font-semibold py-2 disabled:opacity-40"
          >
            Přihlásit
          </button>
        </form>
      </div>
    </div>
  );
}
