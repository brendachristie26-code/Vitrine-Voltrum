// Define as "zonas" da arquitetura 3D ao longo do eixo Z (profundidade).
// A câmera avança por este eixo conforme o scroll — cada zona é um espaço com identidade
// própria, não um corredor repetitivo.
//
// As zonas "entregues" e "produtos" não têm mais instalações de projeto individuais
// (removidas por ilegibilidade — ver StatsField.jsx) — só a arquitetura monumental e
// marcadores simples de número/estatística, por isso a profundidade volta a ser compacta.
export const SECTIONS = [
  { id: 'entrada', z: 0, label: 'ENTRADA' },
  { id: 'prova', z: -26, label: 'PROVA, NÃO PROMESSA' },
  { id: 'entregues', z: -58, label: 'PROJETOS ENTREGUES' },
  { id: 'produtos', z: -100, label: 'ECOSSISTEMA VOLTRUM' },
  { id: 'experimentos', z: -138, label: 'CONCEITOS & EXPERIMENTOS' },
  { id: 'sobre', z: -162, label: 'QUEM FAZ ISSO' },
  { id: 'contato', z: -186, label: 'FALA COMIGO' },
]

export const TOTAL_DEPTH = 200
