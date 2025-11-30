import Navbar from "../components/Navbar";
import { useAuth } from "../contexts/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <div style={{ padding: 24 }}>
        <h1>Dashboard</h1>
        <p>Bem-vindo, {user?.nome}!</p>
      </div>
    </>
  );
}
