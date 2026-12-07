import { useMemo, useState } from "react";
import Filtros from "./components/Filtros";
import TicketForm from "./components/TicketForm";
import TicketItem from "./components/TicketItem";
import { STATUS, STORAGE_KEY, chamadosIniciais } from "./constants";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { codigo } from "./utils";

export default function App() {
  const [chamados, setChamados] = useLocalStorage(STORAGE_KEY, chamadosIniciais);
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [filtroPrioridade, setFiltroPrioridade] = useState("todas");
  const [busca, setBusca] = useState("");
  const [abertoId, setAbertoId] = useState(null);

  function adicionar(dados) {
    const numero = chamados.reduce((m, c) => Math.max(m, c.numero), 0) + 1;
    const novo = { ...dados, numero, status: "aberto", criadoEm: Date.now() };
    setChamados([novo, ...chamados]);
    setAbertoId(numero);
    return numero;
  }

  function mudarStatus(numero, status) {
    setChamados(chamados.map((c) => (c.numero === numero ? { ...c, status } : c)));
  }

  function excluir(numero) {
    setChamados(chamados.filter((c) => c.numero !== numero));
    setAbertoId(null);
  }

  // Quantos chamados existem em cada status (recalcula só quando a lista muda)
  const contagem = useMemo(() => {
    const total = { todos: chamados.length };
    STATUS.forEach(([chave]) => {
      total[chave] = chamados.filter((c) => c.status === chave).length;
    });
    return total;
  }, [chamados]);

  // Lista final, depois de aplicar filtros e busca
  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return chamados
      .filter((c) => filtroStatus === "todos" || c.status === filtroStatus)
      .filter((c) => filtroPrioridade === "todas" || c.prioridade === filtroPrioridade)
      .filter((c) => {
        if (!termo) return true;
        const texto = `${c.titulo} ${c.descricao} ${c.solicitante} ${codigo(c.numero)}`;
        return texto.toLowerCase().includes(termo);
      })
      .sort((a, b) => b.criadoEm - a.criadoEm);
  }, [chamados, filtroStatus, filtroPrioridade, busca]);

  return (
    <div className="wrap">
      <header>
        <h1>Central de chamados</h1>
        <p>Abra um pedido de suporte e acompanhe o andamento.</p>
      </header>

      <div className="layout">
        <TicketForm onAdicionar={adicionar} />

        <section aria-label="Lista de chamados">
          <Filtros
            contagem={contagem}
            filtroStatus={filtroStatus}
            onStatus={setFiltroStatus}
            filtroPrioridade={filtroPrioridade}
            onPrioridade={setFiltroPrioridade}
            busca={busca}
            onBusca={setBusca}
          />

          {visiveis.length === 0 ? (
            <div className="empty">
              {chamados.length
                ? "Nenhum chamado com esses filtros."
                : "Nenhum chamado ainda. Use o formulário para abrir o primeiro."}
            </div>
          ) : (
            visiveis.map((c) => (
              <TicketItem
                key={c.numero}
                chamado={c}
                aberto={abertoId === c.numero}
                onAlternar={() =>
                  setAbertoId(abertoId === c.numero ? null : c.numero)
                }
                onMudarStatus={mudarStatus}
                onExcluir={excluir}
              />
            ))
          )}
        </section>
      </div>
    </div>
  );
}