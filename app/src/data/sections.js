// Define as "zonas" da arquitetura 3D ao longo do eixo Z (profundidade).
// A câmera avança por este eixo conforme o scroll — cada zona é um espaço com identidade
// própria, não um corredor repetitivo.
//
// Espaçamento entre instalações de projeto é generoso de propósito (ver ZONE_SPAN em
// ProjectField.jsx): com 23 projetos na mesma zona, pouco espaço = texto 3D de vários
// projetos se sobrepondo e ilegível. Cada zona aqui já reserva profundidade suficiente
// para no máximo 1 instalação ficar legível por vez (ver fog em Scene.jsx).
export const SECTIONS = [
  { id: 'entrada', z: 0, label: 'ENTRADA' },
  { id: 'prova', z: -26, label: 'PROVA, NÃO PROMESSA' },
  { id: 'entregues', z: -58, label: 'PROJETOS ENTREGUES' },
  { id: 'produtos', z: -146, label: 'ECOSSISTEMA VOLTRUM' },
  { id: 'experimentos', z: -368, label: 'CONCEITOS & EXPERIMENTOS' },
  { id: 'sobre', z: -400, label: 'QUEM FAZ ISSO' },
  { id: 'contato', z: -430, label: 'FALA COMIGO' },
]

export const TOTAL_DEPTH = 440
