// Transforma a chave ("andamento") no texto que aparece na tela ("Em andamento")
export function rotulo(lista, chave) {
  const item = lista.find(([k]) => k === chave);
  return item ? item[1] : chave;
}

// 4 -> "CH-0004"
export function codigo(numero) {
  return "CH-" + String(numero).padStart(4, "0");
}

export function formatarData(timestamp) {
  return new Date(timestamp).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}