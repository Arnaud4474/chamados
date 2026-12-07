import { PRIORIDADES, STATUS } from "../constants";

export default function Filtros({
  contagem,
  filtroStatus,
  onStatus,
  filtroPrioridade,
  onPrioridade,
  busca,
  onBusca,
}) {
  const abas = [["todos", "Todos"], ...STATUS];

  return (
    <>
      <div className="tabs">
        {abas.map(([chave, texto]) => (
          <button
            key={chave}
            className="tab"
            aria-pressed={filtroStatus === chave}
            onClick={() => onStatus(chave)}
          >
            {texto}
            <b>{contagem[chave]}</b>
          </button>
        ))}
      </div>

      <div className="tools">
        <input
          aria-label="Buscar chamados"
          placeholder="Buscar por título, nome ou código"
          value={busca}
          onChange={(e) => onBusca(e.target.value)}
        />
        <select
          aria-label="Filtrar por prioridade"
          value={filtroPrioridade}
          onChange={(e) => onPrioridade(e.target.value)}
        >
          <option value="todas">Todas as prioridades</option>
          {PRIORIDADES.map(([chave, texto]) => (
            <option key={chave} value={chave}>
              {texto}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}