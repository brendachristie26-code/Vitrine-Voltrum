// Fragmentos da copy institucional, quebrados em frases curtas — uma por pedra/runa
// no mundo 3D (RuneStone.jsx). Christie rejeitou o texto em blocos HTML flutuantes
// por cima da cena ("tinha que ser mágico... escritura na pedra"); aqui a mesma
// informação que estava em Overlay.jsx é fatiada em runas espalhadas pelo percurso
// de cada zona, em vez de um painel único por seção.
//
// offset: deslocamento em Z relativo ao z da seção (data/sections.js), negativo =
// mais adiante no percurso. side: -1 esquerda, 1 direita, 0 centro (no eixo da
// trilha, mais perto do caminho do avatar).
//
// IMPORTANTE (suporte a PT/EN/ES): os campos kicker/lines abaixo NÃO são mais usados
// pra renderizar — ficam só como referência/histórico de qual era o texto original.
// O texto real vem de i18n/translations.js (RUNE_TEXT), indexado pela MESMA posição
// neste array. Editou o texto de uma runa? Edite lá, nos 3 idiomas, não aqui.
export const RUNES = [
  // entrada (z=0) — link no critter CSS da nav já diz "WASD pra andar"; aqui só o
  // essencial do hero, fatiado
  { zone: 'entrada', offset: -4, side: -1, kicker: 'VOLTRUM', lines: ['UMA PESSOA,', 'VÁRIOS SISTEMAS'] },
  { zone: 'entrada', offset: -12, side: 1, kicker: null, lines: ['A MAIORIA PROMETE', 'TECNOLOGIA.'] },
  { zone: 'entrada', offset: -20, side: -1, kicker: null, lines: ['EU ENTREGO', 'O CÓDIGO RODANDO.'] },

  // prova (z=-26)
  { zone: 'prova', offset: 2, side: 1, kicker: 'PROVA, NÃO PROMESSA', lines: ['ISSO NÃO É', 'UM MOCKUP.'] },
  { zone: 'prova', offset: -8, side: -1, kicker: null, lines: ['32 SISTEMAS', 'DE VERDADE, NO AR.'] },
  { zone: 'prova', offset: -16, side: 1, kicker: null, lines: ['CADA NÚMERO AQUI', 'É UM SISTEMA REAL.'] },

  // entregues (z=-58)
  { zone: 'entregues', offset: 4, side: -1, kicker: 'PROJETOS ENTREGUES', lines: ['NEGÓCIO LOCAL', 'VIRANDO PRESENÇA DIGITAL.'] },
  { zone: 'entregues', offset: -6, side: 1, kicker: null, lines: ['SITE QUE O CLIENTE', 'MOSTRA PRO AMIGO.'] },
  { zone: 'entregues', offset: -16, side: -1, kicker: null, lines: ['08 ENTREGUES.', '03 NO AR AGORA.'] },

  // produtos (z=-100)
  { zone: 'produtos', offset: 6, side: 1, kicker: 'ECOSSISTEMA VOLTRUM', lines: ['PRODUTO PRÓPRIO.', 'NINGUÉM PEDIU.'] },
  { zone: 'produtos', offset: -6, side: -1, kicker: null, lines: ['23 SISTEMAS', 'DE USO DIÁRIO.'] },
  { zone: 'produtos', offset: -18, side: 1, kicker: null, lines: ['NASCIDOS DE', 'PROBLEMA REAL.'] },

  // experimentos (z=-138)
  { zone: 'experimentos', offset: 2, side: -1, kicker: 'CONCEITOS & EXPERIMENTOS', lines: ['O QUE AINDA', 'TÁ EM TESTE.'] },
  { zone: 'experimentos', offset: -10, side: 1, kicker: null, lines: ['PROTÓTIPO E', 'MATERIAL DE PROSPECÇÃO.'] },

  // sobre (z=-162)
  { zone: 'sobre', offset: 4, side: 0, kicker: 'QUEM FAZ ISSO', lines: ['NÃO TEM AGÊNCIA', 'ATRÁS DISSO.'] },
  { zone: 'sobre', offset: -6, side: -1, kicker: null, lines: ['SOU EU, ESCREVENDO', 'O CÓDIGO, DE SÃO PAULO.'] },
  { zone: 'sobre', offset: -14, side: 1, kicker: null, lines: ['VIM DO MONITORAMENTO —', '5 ANOS VENDO SISTEMA QUEBRAR.'] },
  { zone: 'sobre', offset: -22, side: 0, kicker: null, lines: ['CHRISTIE', 'VOLTRUM · SÃO PAULO'] },

  // contato (z=-186) — antecâmara do portal
  { zone: 'contato', offset: 2, side: -1, kicker: 'FALA COMIGO', lines: ['VOCÊ NÃO SABE AINDA', 'O QUE DÁ PRA AUTOMATIZAR.'] },
  { zone: 'contato', offset: -8, side: 1, kicker: null, lines: ['A CONVERSA', 'COMEÇA NO WHATSAPP.'] },
]
