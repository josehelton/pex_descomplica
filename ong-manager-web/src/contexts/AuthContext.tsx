/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useState,
  useEffect,
} from "react";
import type { ReactNode } from "react";
import { api } from "../services/api";

interface User {
  id: number;
  nome: string;
  email: string;
  papel: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Quando o app liga, ele olha se há usuário/ token guardado
  useEffect(() => {
  function carregarUsuario() {
    const token = localStorage.getItem("token");
    const userJson = localStorage.getItem("user");

    if (token && userJson) {
      try {
        const usuario = JSON.parse(userJson) as User;
        setUser(usuario);
      } catch {
        localStorage.removeItem("user");
      }
    }

    setLoading(false);
  }

  carregarUsuario();
}, []);

  async function login(email: string, senha: string) {
    const res = await api.post("/auth/login", { email, senha });

    const { token, usuario } = res.data;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(usuario));

    setUser(usuario);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

