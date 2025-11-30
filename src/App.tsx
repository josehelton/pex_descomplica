import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import { ReactNode } from "react"; 

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Doadores from "./pages/Doadores";
import Doacoes from "./pages/Doacoes";

// Rota protegida
function PrivateRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ROTA PÚBLICA */}
        <Route path="/login" element={<Login />} />

        {/* ROTAS PROTEGIDAS */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/doadores"
          element={
            <PrivateRoute>
              <Doadores />
            </PrivateRoute>
          }
        />
        <Route
          path="/doacoes"
          element={
            <PrivateRoute>
              <Doacoes />
            </PrivateRoute>
          }
        />

        {/* Se a rota não existir, manda pra /dashboard se logado, senão /login */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
