export const STORAGE_KEY = "chamados:v2";

export const STATUS = [
  ["aberto", "Aberto"],
  ["andamento", "Em andamento"],
  ["resolvido", "Resolvido"],
];

export const PRIORIDADES = [
  ["baixa", "Baixa"],
  ["media", "Média"],
  ["alta", "Alta"],
  ["urgente", "Urgente"],
];

export const CATEGORIAS = [
  "Hardware",
  "Software",
  "Rede e internet",
  "Acessos e senhas",
  "Outros",
];

// Chamados de exemplo, usados só na primeira vez que o sistema abre
export function chamadosIniciais() {
  const agora = Date.now();
  return [
    {
      numero: 3,
      titulo: "Impressora do 2º andar sem toner",
      descricao: "A impressora do financeiro parou de imprimir desde a manhã.",
      solicitante: "Marina Alves",
      categoria: "Hardware",
      prioridade: "media",
      status: "andamento",
      criadoEm: agora - 86400000,
    },
    {
      numero: 2,
      titulo: "Não consigo acessar o sistema de vendas",
      descricao: "Aparece “senha expirada” mesmo depois de redefinir.",
      solicitante: "Carlos Souza",
      categoria: "Acessos e senhas",
      prioridade: "urgente",
      status: "aberto",
      criadoEm: agora - 7200000,
    },
    {
      numero: 1,
      titulo: "Wi-Fi instável na sala de reuniões",
      descricao: "A conexão cai a cada poucos minutos durante videochamadas.",
      solicitante: "Paula Lima",
      categoria: "Rede e internet",
      prioridade: "alta",
      status: "resolvido",
      criadoEm: agora - 259200000,
    },
  ];
}