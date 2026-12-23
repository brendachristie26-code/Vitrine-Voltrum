// Define as "zonas" da arquitetura 3D ao longo do eixo Z (profundidade).
// A câmera avança por este eixo conforme o scroll — cada zona é um espaço com identidade
// própria, não um corredor repetitivo.
export const SECTIONS = [
  { id: 'entrada', z: 0, label: 'ENTRADA' },
  { id: 'prova', z: -26, label: 'PROVA, NÃO PROMESSA' },
  { id: 'entregues', z: -58, label: 'PROJETOS ENTREGUES' },
  { id: 'produtos', z: -112, label: 'ECOSSISTEMA VOLTRUM' },
  { id: 'experimentos', z: -150, label: 'CONCEITOS & EXPERIMENTOS' },
  { id: 'sobre', z: -174, label: 'QUEM FAZ ISSO' },
  { id: 'contato', z: -198, label: 'FALA COMIGO' },
]

export const TOTAL_DEPTH = 210
