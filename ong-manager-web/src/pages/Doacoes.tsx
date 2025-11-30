import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Navbar from "../components/Navbar";
import { api } from "../services/api";

interface Doador {
  id: number;
  nome: string;
}

export default function Doacoes() {
  const [doadores, setDoadores] = useState<Doador[]>([]);
  const [tipo, setTipo] = useState<"FINANCEIRA" | "ITEM">("FINANCEIRA");
  const [doadorId, setDoadorId] = useState<number | "">("");
  const [valor, setValor] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataDoacao, setDataDoacao] = useState("");
  const [mensagem, setMensagem] = useState("");

  // Buscar doadores ao carregar a página
  useEffect(() => {
    async function carregarDoadores() {
      try {
        const res = await api.get<Doador[]>("/doadores");
        setDoadores(res.data);
      } catch (err) {
        console.error(err);
      }
    }

    carregarDoadores();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMensagem("");

    if (!doadorId) {
      setMensagem("Selecione um doador.");
      return;
    }

    try {
      await api.post("/doacoes", {
        tipo,
        doadorId,
        valor: tipo === "FINANCEIRA" ? Number(valor) || 0 : null,
        descricaoItens: tipo === "ITEM" ? descricao : null,
        dataDoacao: dataDoacao || new Date().toISOString(),
      });

      setMensagem("Doação registrada com sucesso!");
      setValor("");
      setDescricao("");
      setDataDoacao("");
    } catch (err) {
      console.error(err);
      setMensagem("Erro ao registrar doação.");
    }
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: 24 }}>
        <h1>Doações</h1>

        <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
          <div style={{ marginBottom: 12 }}>
            <label>Tipo</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value as "FINANCEIRA" | "ITEM")}
            >
              <option value="FINANCEIRA">Financeira</option>
              <option value="ITEM">Itens</option>
            </select>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Doador</label>
            <select
              value={doadorId}
              onChange={(e) =>
                setDoadorId(e.target.value ? Number(e.target.value) : "")
              }
            >
              <option value="">Selecione...</option>
              {doadores.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nome}
                </option>
              ))}
            </select>
          </div>

          {tipo === "FINANCEIRA" && (
            <div style={{ marginBottom: 12 }}>
              <label>Valor</label>
              <input
                type="number"
                step="0.01"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
              />
            </div>
          )}

          {tipo === "ITEM" && (
            <div style={{ marginBottom: 12 }}>
              <label>Descrição dos itens</label>
              <textarea
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <label>Data da doação</label>
            <input
              type="date"
              value={dataDoacao}
              onChange={(e) => setDataDoacao(e.target.value)}
            />
          </div>

          <button type="submit">Salvar doação</button>
        </form>

        {mensagem && <p style={{ marginTop: 12 }}>{mensagem}</p>}
      </div>
    </>
  );
}
