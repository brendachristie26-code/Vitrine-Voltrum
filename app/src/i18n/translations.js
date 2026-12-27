// translations.js: dicionário central de toda a copy institucional traduzível —
// nav/overlay, runas 3D (mundo), StaticFallback (fallback sem WebGL) e trabalhos.html
// (via window.__VOLTRUM_I18N__, ver scripts/gen-trabalhos.py). Pedido da Christie:
// ela trabalha também em plataformas freelance internacionais (PeoplePerHour, Contra)
// e precisa que clientes de fora consigam ler e entender o site, não só decorar com
// um botão de bandeira que não muda nada.
//
// Estrutura: cada entrada é { pt, en, es }. pt é a fonte original (nunca editar o
// sentido dela sem consultar a Christie — é a voz dela). en/es são traduções fiéis,
// mantendo o tom direto/sem jargão do pt, não uma tradução literal palavra-por-palavra.

export const LANGS = ['pt', 'en', 'es']

export const LANG_LABELS = {
  pt: 'PT',
  en: 'EN',
  es: 'ES',
}

export const WHATSAPP_URL = 'https://wa.me/5511927390383?text=Quero%20conversar%20com%20a%20Voltrum'
export const EMAIL = 'brenda-mtb3@hotmail.com'
// Placeholder: trocar pelo link real assim que o perfil estiver no ar (PeoplePerHour
// e/ou Contra). Até lá, o botão de perfil nas versões EN/ES fica oculto — ver
// LanguageContext.jsx / Overlay.jsx (PROFILE_URL vazio = não renderiza o botão).
export const PROFILE_URL = ''

export const UI = {
  seeAllWork: {
    pt: 'Ver todos os trabalhos ↗',
    en: 'See all my work ↗',
    es: 'Ver todos los trabajos ↗',
  },
  callWhatsapp: {
    pt: 'Chama no WhatsApp',
    en: 'Chat on WhatsApp',
    es: 'Hablemos por WhatsApp',
  },
  callWhatsappLg: {
    pt: 'Chamar no WhatsApp ↗',
    en: 'Chat on WhatsApp ↗',
    es: 'Hablar por WhatsApp ↗',
  },
  emailMe: {
    pt: 'Mandar e-mail',
    en: 'Send me an email',
    es: 'Enviarme un correo',
  },
  hireOnPph: {
    pt: 'Me contrata no PeoplePerHour',
    en: 'Hire me on PeoplePerHour',
    es: 'Contrátame en PeoplePerHour',
  },
  backHome: {
    pt: '← voltar pra home',
    en: '← back to home',
    es: '← volver al inicio',
  },
  notFoundWhatYouNeeded: {
    pt: 'Não achou o que procurava, ou quer algo parecido pro seu negócio?',
    en: "Didn't find what you were looking for, or want something like this for your business?",
    es: '¿No encontraste lo que buscabas, o quieres algo parecido para tu negocio?',
  },
  seeFullList: {
    pt: 'ver a lista completa, com link de cada um →',
    en: 'see the full list, with a link to each one →',
    es: 'ver la lista completa, con enlace a cada uno →',
  },
  see8Delivered: {
    pt: 'ver os 8 entregues →',
    en: 'see all 8 delivered →',
    es: 'ver las 8 entregadas →',
  },
  see23InDetail: {
    pt: 'ver os 23 em detalhe →',
    en: 'see all 23 in detail →',
    es: 'ver las 23 en detalle →',
  },
  trabalhosTitle: {
    pt: 'Trabalhos — Voltrum',
    en: 'Work — Voltrum',
    es: 'Trabajos — Voltrum',
  },
  trabalhosDesc: {
    pt: 'Todos os sistemas e sites construídos pela Voltrum — lista completa, com link direto para cada demonstração.',
    en: 'Every system and website built by Voltrum — full list, with a direct link to each live demo.',
    es: 'Todos los sistemas y sitios construidos por Voltrum — lista completa, con enlace directo a cada demo.',
  },
  trabalhosKicker: {
    pt: 'TRABALHOS',
    en: 'WORK',
    es: 'TRABAJOS',
  },
  trabalhosH1Before: {
    pt: 'Todo sistema que eu ',
    en: 'Every system I ',
    es: 'Todo sistema que yo ',
  },
  trabalhosH1Em: {
    pt: 'construí',
    en: 'built',
    es: 'construí',
  },
  trabalhosH1After: {
    pt: ', numa lista só.',
    en: ', in one list.',
    es: ', en una sola lista.',
  },
  trabalhosLede: {
    pt: 'A home é a experiência — aqui é a prova direta: clica em qualquer linha e abre a demonstração real, sem enrolação.',
    en: 'The home page is the experience — this is the direct proof: click any row and it opens the real, live demo. No fluff.',
    es: 'El inicio es la experiencia — aquí está la prueba directa: haz clic en cualquier línea y se abre la demo real, sin vueltas.',
  },
  systemsCataloged: {
    pt: 'sistemas catalogados',
    en: 'systems cataloged',
    es: 'sistemas catalogados',
  },
  statusPlanning: {
    pt: 'Em planejamento',
    en: 'Planned',
    es: 'En planificación',
  },
  liveBadge: {
    pt: '● ao vivo',
    en: '● live',
    es: '● en vivo',
  },
  comingSoon: {
    pt: 'em breve',
    en: 'coming soon',
    es: 'próximamente',
  },
}

// Metadados das 3 categorias de projetos em trabalhos.html (CATEGORY_META no script
// Python) — label e descrição de cada seção.
export const CATEGORY_META = {
  entregue: {
    label: { pt: 'Projetos entregues', en: 'Delivered projects', es: 'Proyectos entregados' },
    desc: {
      pt: 'Negócio local que virou presença digital de verdade.',
      en: 'Local business turned into a real digital presence.',
      es: 'Negocio local convertido en presencia digital real.',
    },
  },
  produto: {
    label: { pt: 'Ecossistema Voltrum', en: 'Voltrum ecosystem', es: 'Ecosistema Voltrum' },
    desc: {
      pt: 'Produto próprio — ninguém pediu, eu quis construir.',
      en: "My own products — nobody asked, I just wanted to build them.",
      es: 'Producto propio — nadie lo pidió, yo quise construirlo.',
    },
  },
  experimento: {
    label: { pt: 'Conceitos & experimentos', en: 'Concepts & experiments', es: 'Conceptos y experimentos' },
    desc: {
      pt: 'Protótipo e material de prospecção — não é produto comercial fechado.',
      en: 'Prototypes and pitch material — not a finished commercial product.',
      es: 'Prototipos y material de prospección — no es un producto comercial cerrado.',
    },
  },
}

// Overlay (nav do mundo 3D) + StaticFallback (fallback sem WebGL) compartilham a
// mesma copy institucional de base — ela vivia toda num Overlay.jsx único antes de
// virar runas 3D (ver RuneStone.jsx/data/runes.js pro texto gravado no mundo).
export const FALLBACK = {
  eyebrow: {
    pt: 'VOLTRUM — UMA PESSOA, VÁRIOS SISTEMAS',
    en: 'VOLTRUM — ONE PERSON, MANY SYSTEMS',
    es: 'VOLTRUM — UNA PERSONA, VARIOS SISTEMAS',
  },
  heroH1Before: {
    pt: 'A maioria promete tecnologia. Eu ',
    en: 'Most people promise technology. I ',
    es: 'La mayoría promete tecnología. Yo ',
  },
  heroH1Em: {
    pt: 'entrego',
    en: 'deliver',
    es: 'entrego',
  },
  heroH1After: {
    pt: ' o código rodando.',
    en: ' working code.',
    es: ' el código funcionando.',
  },
  heroLede: {
    pt: 'Sem equipe comercial, sem proposta de 40 slides. **Christie** projeta, programa e sobe o sistema.',
    en: 'No sales team, no 40-slide proposal. **Christie** designs, codes, and ships the system.',
    es: 'Sin equipo comercial, sin propuesta de 40 diapositivas. **Christie** diseña, programa y sube el sistema.',
  },
  provaKicker: { pt: 'PROVA, NÃO PROMESSA', en: 'PROOF, NOT PROMISES', es: 'PRUEBA, NO PROMESA' },
  provaH2: {
    pt: 'Isso não é um mockup. São 32 sistemas de verdade, no ar.',
    en: "This isn't a mockup. It's 32 real systems, live right now.",
    es: 'Esto no es un mockup. Son 32 sistemas reales, en funcionamiento.',
  },
  provaP: {
    pt: 'Cada número que você vai ver daqui pra frente é um sistema real, rodando — não protótipo de slide.',
    en: 'Every number you see from here on is a real system, running — not a slide-deck prototype.',
    es: 'Cada número que verás de aquí en adelante es un sistema real, funcionando — no un prototipo de diapositiva.',
  },
  entreguesKicker: { pt: 'PROJETOS ENTREGUES', en: 'DELIVERED PROJECTS', es: 'PROYECTOS ENTREGADOS' },
  entreguesH2: {
    pt: 'Negócio local que virou presença digital de verdade.',
    en: 'Local businesses turned into a real digital presence.',
    es: 'Negocios locales convertidos en presencia digital real.',
  },
  entreguesP: {
    pt: 'Site que o cliente abre no celular e mostra pro amigo.',
    en: "A site the client opens on their phone and shows their friends.",
    es: 'Un sitio que el cliente abre en el celular y le muestra a un amigo.',
  },
  produtoKicker: { pt: 'ECOSSISTEMA VOLTRUM', en: 'VOLTRUM ECOSYSTEM', es: 'ECOSISTEMA VOLTRUM' },
  produtoH2: {
    pt: 'Produto próprio. Ninguém pediu, eu quis construir.',
    en: "My own products. Nobody asked, I just wanted to build them.",
    es: 'Producto propio. Nadie lo pidió, yo quise construirlo.',
  },
  produtoP: {
    pt: '23 sistemas de uso diário, nascidos de problema real — meu ou de quem eu atendo.',
    en: '23 everyday-use systems, born out of real problems — mine or my clients\'.',
    es: '23 sistemas de uso diario, nacidos de problemas reales — míos o de mis clientes.',
  },
  experimentosKicker: { pt: 'CONCEITOS & EXPERIMENTOS', en: 'CONCEPTS & EXPERIMENTS', es: 'CONCEPTOS Y EXPERIMENTOS' },
  experimentosH2: {
    pt: 'O que ainda tá em teste.',
    en: "What's still being tested.",
    es: 'Lo que todavía está en prueba.',
  },
  experimentosP: {
    pt: 'Protótipo e material de prospecção — não é produto comercial fechado.',
    en: 'Prototypes and pitch material — not a finished commercial product.',
    es: 'Prototipos y material de prospección — no es un producto comercial cerrado.',
  },
  sobreKicker: { pt: 'QUEM FAZ ISSO', en: 'WHO BUILDS THIS', es: 'QUIÉN HACE ESTO' },
  sobreH2: {
    pt: 'Não tem agência atrás disso. Sou eu, escrevendo o código, de São Paulo.',
    en: "There's no agency behind this. It's just me, writing the code, from São Paulo, Brazil.",
    es: 'No hay una agencia detrás de esto. Soy yo, escribiendo el código, desde São Paulo, Brasil.',
  },
  sobreP: {
    pt: 'Vim do monitoramento — 5 anos olhando Zabbix, Datadog, Grafana, vendo sistema quebrar e tendo que descobrir por quê, em tempo real, sem desculpa. Hoje escrevo o backend, desenho a tela, subo no servidor e ainda respondo no WhatsApp quando dá problema.',
    en: 'I came from monitoring — 5 years watching Zabbix, Datadog, Grafana, watching systems break and having to figure out why, in real time, no excuses. Today I write the backend, design the screen, deploy to the server, and still answer messages myself when something breaks.',
    es: 'Vengo del monitoreo — 5 años mirando Zabbix, Datadog, Grafana, viendo sistemas fallar y teniendo que descubrir por qué, en tiempo real, sin excusas. Hoy escribo el backend, diseño la pantalla, subo al servidor y todavía respondo yo misma cuando algo falla.',
  },
  sigName: { pt: 'Christie', en: 'Christie', es: 'Christie' },
  sigRole: {
    pt: 'Voltrum · Mogi das Cruzes / São Paulo',
    en: 'Voltrum · Mogi das Cruzes / São Paulo, Brazil',
    es: 'Voltrum · Mogi das Cruzes / São Paulo, Brasil',
  },
  contatoKicker: { pt: 'FALA COMIGO', en: 'GET IN TOUCH', es: 'HABLEMOS' },
  contatoH2: {
    pt: 'Você provavelmente não sabe ainda o que dá pra automatizar no seu negócio.',
    en: "You probably don't know yet what could be automated in your business.",
    es: 'Probablemente todavía no sepas qué se puede automatizar en tu negocio.',
  },
  contatoP: {
    pt: 'A conversa começa aí — sem jargão.',
    en: "That's where the conversation starts — no jargon.",
    es: 'La conversación empieza ahí — sin jerga.',
  },
}

// Runas 3D (RuneStone.jsx) — texto gravado nas pedras ao longo do percurso. A chave
// bate com o índice do array RUNES em data/runes.js (posição/zona/geometria continuam
// vindo de lá; só o conteúdo textual migrou pra cá pra ter tradução).
export const RUNE_TEXT = [
  { kicker: { pt: 'VOLTRUM', en: 'VOLTRUM', es: 'VOLTRUM' },
    lines: { pt: ['UMA PESSOA,', 'VÁRIOS SISTEMAS'], en: ['ONE PERSON,', 'MANY SYSTEMS'], es: ['UNA PERSONA,', 'VARIOS SISTEMAS'] } },
  { kicker: null,
    lines: { pt: ['A MAIORIA PROMETE', 'TECNOLOGIA.'], en: ['MOST PEOPLE PROMISE', 'TECHNOLOGY.'], es: ['LA MAYORÍA PROMETE', 'TECNOLOGÍA.'] } },
  { kicker: null,
    lines: { pt: ['EU ENTREGO', 'O CÓDIGO RODANDO.'], en: ['I DELIVER', 'WORKING CODE.'], es: ['YO ENTREGO', 'EL CÓDIGO FUNCIONANDO.'] } },

  { kicker: { pt: 'PROVA, NÃO PROMESSA', en: 'PROOF, NOT PROMISES', es: 'PRUEBA, NO PROMESA' },
    lines: { pt: ['ISSO NÃO É', 'UM MOCKUP.'], en: ['THIS IS NOT', 'A MOCKUP.'], es: ['ESTO NO ES', 'UN MOCKUP.'] } },
  { kicker: null,
    lines: { pt: ['32 SISTEMAS', 'DE VERDADE, NO AR.'], en: ['32 REAL SYSTEMS,', 'LIVE RIGHT NOW.'], es: ['32 SISTEMAS', 'REALES, EN VIVO.'] } },
  { kicker: null,
    lines: { pt: ['CADA NÚMERO AQUI', 'É UM SISTEMA REAL.'], en: ['EVERY NUMBER HERE', 'IS A REAL SYSTEM.'], es: ['CADA NÚMERO AQUÍ', 'ES UN SISTEMA REAL.'] } },

  { kicker: { pt: 'PROJETOS ENTREGUES', en: 'DELIVERED PROJECTS', es: 'PROYECTOS ENTREGADOS' },
    lines: { pt: ['NEGÓCIO LOCAL', 'VIRANDO PRESENÇA DIGITAL.'], en: ['LOCAL BUSINESS', 'BECOMING DIGITAL PRESENCE.'], es: ['NEGOCIO LOCAL', 'CONVIRTIÉNDOSE EN DIGITAL.'] } },
  { kicker: null,
    lines: { pt: ['SITE QUE O CLIENTE', 'MOSTRA PRO AMIGO.'], en: ['A SITE THE CLIENT', 'SHOWS THEIR FRIENDS.'], es: ['UN SITIO QUE EL CLIENTE', 'LE MUESTRA A UN AMIGO.'] } },
  { kicker: null,
    lines: { pt: ['08 ENTREGUES.', '03 NO AR AGORA.'], en: ['8 DELIVERED.', '3 LIVE RIGHT NOW.'], es: ['8 ENTREGADAS.', '3 EN VIVO AHORA.'] } },

  { kicker: { pt: 'ECOSSISTEMA VOLTRUM', en: 'VOLTRUM ECOSYSTEM', es: 'ECOSISTEMA VOLTRUM' },
    lines: { pt: ['PRODUTO PRÓPRIO.', 'NINGUÉM PEDIU.'], en: ['MY OWN PRODUCT.', 'NOBODY ASKED.'], es: ['PRODUCTO PROPIO.', 'NADIE LO PIDIÓ.'] } },
  { kicker: null,
    lines: { pt: ['23 SISTEMAS', 'DE USO DIÁRIO.'], en: ['23 SYSTEMS', 'USED EVERY DAY.'], es: ['23 SISTEMAS', 'DE USO DIARIO.'] } },
  { kicker: null,
    lines: { pt: ['NASCIDOS DE', 'PROBLEMA REAL.'], en: ['BORN FROM', 'REAL PROBLEMS.'], es: ['NACIDOS DE', 'PROBLEMAS REALES.'] } },

  { kicker: { pt: 'CONCEITOS & EXPERIMENTOS', en: 'CONCEPTS & EXPERIMENTS', es: 'CONCEPTOS Y EXPERIMENTOS' },
    lines: { pt: ['O QUE AINDA', 'TÁ EM TESTE.'], en: ['WHAT\'S STILL', 'BEING TESTED.'], es: ['LO QUE TODAVÍA', 'ESTÁ EN PRUEBA.'] } },
  { kicker: null,
    lines: { pt: ['PROTÓTIPO E', 'MATERIAL DE PROSPECÇÃO.'], en: ['PROTOTYPES AND', 'PITCH MATERIAL.'], es: ['PROTOTIPOS Y', 'MATERIAL DE PROSPECCIÓN.'] } },

  { kicker: { pt: 'QUEM FAZ ISSO', en: 'WHO BUILDS THIS', es: 'QUIÉN HACE ESTO' },
    lines: { pt: ['NÃO TEM AGÊNCIA', 'ATRÁS DISSO.'], en: ['THERE\'S NO AGENCY', 'BEHIND THIS.'], es: ['NO HAY AGENCIA', 'DETRÁS DE ESTO.'] } },
  { kicker: null,
    lines: { pt: ['SOU EU, ESCREVENDO', 'O CÓDIGO, DE SÃO PAULO.'], en: ['IT\'S ME, WRITING', 'THE CODE, FROM SÃO PAULO.'], es: ['SOY YO, ESCRIBIENDO', 'EL CÓDIGO, DESDE SÃO PAULO.'] } },
  { kicker: null,
    lines: { pt: ['VIM DO MONITORAMENTO —', '5 ANOS VENDO SISTEMA QUEBRAR.'], en: ['I CAME FROM MONITORING —', '5 YEARS WATCHING SYSTEMS BREAK.'], es: ['VENGO DEL MONITOREO —', '5 AÑOS VIENDO SISTEMAS FALLAR.'] } },
  { kicker: null,
    lines: { pt: ['CHRISTIE', 'VOLTRUM · SÃO PAULO'], en: ['CHRISTIE', 'VOLTRUM · SÃO PAULO, BRAZIL'], es: ['CHRISTIE', 'VOLTRUM · SÃO PAULO, BRASIL'] } },

  { kicker: { pt: 'FALA COMIGO', en: 'GET IN TOUCH', es: 'HABLEMOS' },
    lines: { pt: ['VOCÊ NÃO SABE AINDA', 'O QUE DÁ PRA AUTOMATIZAR.'], en: ['YOU DON\'T KNOW YET', 'WHAT YOU CAN AUTOMATE.'], es: ['TODAVÍA NO SABES', 'QUÉ SE PUEDE AUTOMATIZAR.'] } },
  { kicker: null,
    lines: { pt: ['A CONVERSA', 'COMEÇA NO WHATSAPP.'], en: ['THE CONVERSATION', 'STARTS RIGHT HERE.'], es: ['LA CONVERSACIÓN', 'EMPIEZA AQUÍ.'] } },
]
