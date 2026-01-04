import { createContext, useContext } from "react";
import type { AuthUser } from "../types/auth";
import { useLocalStorage } from "../hooks/useLocalStorage";

type AuthContextValue = {
  user: AuthUser | null;
  login: (username: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const KEY = "meme_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useLocalStorage<AuthUser | null>(KEY, null);

  const login = (username: string) => {
    setUser({ username, loggedIn: true });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
