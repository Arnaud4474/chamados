import { useState } from "react";
import { PRIORIDADES, STATUS } from "../constants";
import { codigo, formatarData, rotulo } from "../utils";

export default function TicketItem({
  chamado,
  aberto,
  onAlternar,
  onMudarStatus,
  onExcluir,
}) {
  const [confirmando, setConfirmando] = useState(false);

  return (
    <article
      className="tk"
      style={{ "--p": `var(--${chamado.prioridade})` }}
    >
      <button
        className="tk-h"
        aria-expanded={aberto}
        onClick={onAlternar}
      >
        <span className="code">{codigo(chamado.numero)}</span>
        <span>
          <span className="tt">{chamado.titulo}</span>
          <br />
          <span className="meta">
            {chamado.solicitante} · {chamado.categoria} · prioridade{" "}
            {rotulo(PRIORIDADES, chamado.prioridade).toLowerCase()}
          </span>
        </span>
        <span
          className="badge"
          style={{ color: `var(--s-${chamado.status})` }}
        >
          {rotulo(STATUS, chamado.status)}
        </span>
      </button>

      {aberto && (
        <div className="tk-b">
          <p>{chamado.descricao}</p>
          <div className="meta" style={{ marginBottom: "12px" }}>
            Aberto em {formatarData(chamado.criadoEm)}
          </div>

          <div className="act">
            <label htmlFor={`status-${chamado.numero}`} style={{ margin: 0 }}>
              Status
            </label>
            <select
              id={`status-${chamado.numero}`}
              value={chamado.status}
              onChange={(e) => onMudarStatus(chamado.numero, e.target.value)}
            >
              {STATUS.map(([chave, texto]) => (
                <option key={chave} value={chave}>
                  {texto}
                </option>
              ))}
            </select>

            {confirmando ? (
              <>
                <button
                  className="btn danger"
                  onClick={() => onExcluir(chamado.numero)}
                >
                  Confirmar exclusão
                </button>
                <button className="btn" onClick={() => setConfirmando(false)}>
                  Cancelar
                </button>
              </>
            ) : (
              <button
                className="btn danger"
                onClick={() => setConfirmando(true)}
              >
                Excluir
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}