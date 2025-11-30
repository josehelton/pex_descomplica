import { Link } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav
      style={{
        display: "flex",
        gap: 16,
        padding: "12px 24px",
        borderBottom: "1px solid #ddd",
        alignItems: "center",
      }}
    >
      <strong>ONG Manager</strong>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/doadores">Doadores</Link>
      <Link to="/doacoes">Doações</Link>

      <div style={{ marginLeft: "auto" }}>
        {user && (
          <>
            <span style={{ marginRight: 12 }}>{user.nome}</span>
            <button onClick={logout}>Sair</button>
          </>
        )}
      </div>
    </nav>
  );
}
