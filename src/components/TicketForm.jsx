import { useState } from "react";
import { CATEGORIAS, PRIORIDADES } from "../constants";
import { codigo } from "../utils";

const FORM_VAZIO = {
  solicitante: "",
  titulo: "",
  descricao: "",
  categoria: CATEGORIAS[0],
  prioridade: "media",
};

export default function TicketForm({ onAdicionar }) {
  const [form, setForm] = useState(FORM_VAZIO);
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");

  // Retorna uma função que atualiza só o campo indicado
  const atualizar = (campo) => (e) =>
    setForm({ ...form, [campo]: e.target.value });

  function enviar(e) {
    e.preventDefault();

    const novosErros = {};
    if (!form.solicitante.trim()) novosErros.solicitante = "Informe seu nome.";
    if (form.titulo.trim().length < 5)
      novosErros.titulo = "Descreva o problema em pelo menos 5 caracteres.";
    if (form.descricao.trim().length < 10)
      novosErros.descricao = "Conte mais detalhes, com pelo menos 10 caracteres.";

    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      setMensagem("");
      return;
    }

    const numero = onAdicionar({
      ...form,
      solicitante: form.solicitante.trim(),
      titulo: form.titulo.trim(),
      descricao: form.descricao.trim(),
    });

    setMensagem(`Chamado ${codigo(numero)} aberto.`);
    setForm(FORM_VAZIO);
  }

  return (
    <form className="panel" onSubmit={enviar}>
      <h2>Abrir chamado</h2>

      <div className="f">
        <label htmlFor="solicitante">Seu nome</label>
        <input
          id="solicitante"
          value={form.solicitante}
          onChange={atualizar("solicitante")}
        />
        {erros.solicitante && <div className="err">{erros.solicitante}</div>}
      </div>

      <div className="f">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={form.titulo}
          onChange={atualizar("titulo")}
          placeholder="Ex.: Computador não liga"
        />
        {erros.titulo && <div className="err">{erros.titulo}</div>}
      </div>

      <div className="f">
        <label htmlFor="descricao">Descrição</label>
        <textarea
          id="descricao"
          value={form.descricao}
          onChange={atualizar("descricao")}
        />
        {erros.descricao && <div className="err">{erros.descricao}</div>}
      </div>

      <div className="row2 f">
        <div>
          <label htmlFor="categoria">Categoria</label>
          <select
            id="categoria"
            value={form.categoria}
            onChange={atualizar("categoria")}
          >
            {CATEGORIAS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="prioridade">Prioridade</label>
          <select
            id="prioridade"
            value={form.prioridade}
            onChange={atualizar("prioridade")}
          >
            {PRIORIDADES.map(([chave, texto]) => (
              <option key={chave} value={chave}>
                {texto}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn primary">
        Abrir chamado
      </button>

      {mensagem && (
        <div className="ok" role="status">
          {mensagem}
        </div>
      )}
    </form>
  );
}