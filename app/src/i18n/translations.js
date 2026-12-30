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
  // rótulo curto do botão do topo no celular, pra caber tudo numa linha só
  ctaShort: { pt: 'WhatsApp', en: 'Email', es: 'Correo' },
  heroSeeWork: { pt: 'Ver trabalhos', en: 'See my work', es: 'Ver trabajos' },
  showMore: { pt: 'mostrar os outros {n} +', en: 'show the other {n} +', es: 'mostrar los otros {n} +' },
  showLess: { pt: 'mostrar menos −', en: 'show less −', es: 'mostrar menos −' },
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
  seeDelivered: {
    pt: 'ver os {n} entregues em detalhe →',
    en: 'see all {n} delivered in detail →',
    es: 'ver los {n} entregados en detalle →',
  },
  seeProductsInDetail: {
    pt: 'ver os {n} em detalhe →',
    en: 'see all {n} in detail →',
    es: 'ver los {n} en detalle →',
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
  // Quebrado em 3 partes (em vez de uma frase única) pra poder animar o número
  // isoladamente (contador subindo até o total de projetos.length) sem mexer no
  // resto da frase — ver Home.jsx useCountUp.
  provaH2Before: {
    pt: 'São ',
    en: "That's ",
    es: 'Son ',
  },
  provaH2After: {
    pt: ' sistemas construídos por mim, do que já roda em produção ao que ainda está nascendo.',
    en: ' systems I built myself, from the ones already in production to the ones still taking shape.',
    es: ' sistemas construidos por mí, desde lo que ya funciona en producción hasta lo que todavía está naciendo.',
  },
  provaP: {
    pt: 'Na página de trabalhos, cada um aparece com a etapa em que está: em produção, entregue, em desenvolvimento ou demo.',
    en: 'On the work page, each one shows the stage it is at: in production, delivered, in development or demo.',
    es: 'En la página de trabajos, cada uno muestra la etapa en la que está: en producción, entregado, en desarrollo o demo.',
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
    pt: '{n} sistemas de uso diário, nascidos de problema real — meu ou de quem eu atendo.',
    en: '{n} everyday-use systems, born out of real problems — mine or my clients\'.',
    es: '{n} sistemas de uso diario, nacidos de problemas reales — míos o de mis clientes.',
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
  processoKicker: { pt: 'COMO FUNCIONA', en: 'HOW IT WORKS', es: 'CÓMO FUNCIONA' },
  processoH2: {
    pt: 'Sem reunião de descoberta de duas semanas. Três passos, direto ao ponto.',
    en: 'No two-week discovery meeting. Three steps, straight to the point.',
    es: 'Sin reunión de descubrimiento de dos semanas. Tres pasos, directo al punto.',
  },
  processoP: {
    pt: 'Nada de brief de 40 páginas antes de ver qualquer coisa rodando. Você descreve o problema, eu já mostro caminho.',
    en: "No 40-page brief before you see anything running. You describe the problem, I show you the way forward.",
    es: 'Nada de brief de 40 páginas antes de ver algo funcionando. Describes el problema, yo ya muestro el camino.',
  },
  processo1Title: {
    pt: 'Você conta o problema do seu jeito',
    en: 'You explain the problem your own way',
    es: 'Cuentas el problema a tu manera',
  },
  processo1Desc: {
    pt: 'Chama no WhatsApp, descreve a dor real do dia a dia — sem precisar saber termo técnico. Eu identifico o que já existe pronto que resolve rápido e o que precisa ser construído do zero.',
    en: "Message me on WhatsApp, describe the real day-to-day pain — no technical terms needed. I figure out what already exists that solves it fast, and what needs to be built from scratch.",
    es: 'Escribe por WhatsApp, describe el dolor real del día a día — sin necesidad de términos técnicos. Yo identifico qué ya existe y resuelve rápido, y qué hay que construir desde cero.',
  },
  processo2Title: {
    pt: 'Eu programo, você acompanha rodando',
    en: 'I build it, you watch it run',
    es: 'Yo programo, tú ves funcionando',
  },
  processo2Desc: {
    pt: 'Projeto, código e deploy — tudo pela mesma pessoa, sem repasse entre equipes. Você recebe link de demonstração real conforme as partes ficam prontas, não só no final.',
    en: "Design, code and deploy — all by the same person, no handoffs between teams. You get a real demo link as each part gets ready, not just at the end.",
    es: 'Diseño, código y despliegue — todo por la misma persona, sin traspasos entre equipos. Recibes el enlace de demostración real conforme las partes quedan listas, no solo al final.',
  },
  processo3Title: {
    pt: 'O sistema fica seu, e eu continuo por perto',
    en: 'The system is yours, and I stay close',
    es: 'El sistema queda tuyo, y yo sigo cerca',
  },
  processo3Desc: {
    pt: 'Entrega com o código rodando em produção. Ajuste, dúvida ou problema depois? Fala direto comigo no WhatsApp — sem central de atendimento, sem ticket.',
    en: "Delivered with the code live in production. Need a tweak or run into an issue later? Talk to me directly on WhatsApp — no support desk, no ticket.",
    es: 'Entrega con el código funcionando en producción. ¿Ajuste, duda o problema después? Hablas directo conmigo por WhatsApp — sin central de atención, sin ticket.',
  },
  faqKicker: { pt: 'PERGUNTAS FREQUENTES', en: 'FREQUENTLY ASKED', es: 'PREGUNTAS FRECUENTES' },
  faqH2: {
    pt: 'Antes de chamar no WhatsApp, as dúvidas mais comuns.',
    en: 'Before you reach out, the questions people ask most.',
    es: 'Antes de escribir por WhatsApp, las dudas más comunes.',
  },
  faqP: {
    pt: 'Se não responder a sua, é só perguntar direto — a conversa é sempre sem compromisso.',
    en: "If this doesn't answer yours, just ask directly — the conversation is always no-commitment.",
    es: 'Si no responde la tuya, pregunta directo — la conversación siempre es sin compromiso.',
  },
  faqQ1: { pt: 'Quanto custa?', en: 'How much does it cost?', es: '¿Cuánto cuesta?' },
  faqA1: {
    pt: 'Varia com o tamanho do problema — de uma landing page simples a um sistema de gestão completo. Não trabalho com tabela fechada: conto o que precisa ser feito, você recebe um valor fechado antes de qualquer compromisso.',
    en: "It depends on the size of the problem — from a simple landing page to a full management system. I don't work off a fixed price table: I scope what needs to be done, and you get a fixed quote before any commitment.",
    es: 'Varía con el tamaño del problema — desde una landing page simple hasta un sistema de gestión completo. No trabajo con tabla cerrada: defino qué hay que hacer, recibes un valor cerrado antes de cualquier compromiso.',
  },
  faqQ2: { pt: 'Quanto tempo leva?', en: 'How long does it take?', es: '¿Cuánto tiempo toma?' },
  faqA2: {
    pt: 'Um site institucional sai em dias. Um sistema de gestão leva semanas, mas você acompanha partes funcionando desde a primeira.',
    en: 'An institutional website ships in days. A management system takes weeks, but you see working parts from the very first one.',
    es: 'Un sitio institucional sale en días. Un sistema de gestión toma semanas, pero ves partes funcionando desde la primera.',
  },
  faqQ3: { pt: 'Funciona 100% remoto?', en: 'Is it 100% remote?', es: '¿Funciona 100% remoto?' },
  faqA3: {
    pt: 'Sim. Todo atendimento é por WhatsApp — não importa a cidade. A maioria dos meus clientes nunca me viu pessoalmente.',
    en: "Yes. Everything happens over WhatsApp — location doesn't matter. Most of my clients have never met me in person.",
    es: 'Sí. Toda la atención es por WhatsApp — sin importar la ciudad. La mayoría de mis clientes nunca me ha visto en persona.',
  },
  faqQ4: { pt: 'E depois de entregue, quem dá manutenção?', en: 'And after delivery, who handles maintenance?', es: '¿Y después de entregado, quién da mantenimiento?' },
  faqA4: {
    pt: 'Eu mesma. Sem repasse pra outra equipe nem central de suporte — quem programou é quem responde quando algo precisa de ajuste.',
    en: 'I do. No handoff to another team, no support desk — whoever wrote the code is who answers when something needs adjusting.',
    es: 'Yo misma. Sin traspaso a otro equipo ni central de soporte — quien programó es quien responde cuando algo necesita un ajuste.',
  },
  faqQ5: { pt: 'Preciso já ter um projeto definido?', en: 'Do I need a defined project already?', es: '¿Necesito ya tener un proyecto definido?' },
  faqA5: {
    pt: 'Não. Boa parte dos clientes chega só com um problema chato do dia a dia, sem saber ainda o que dá pra automatizar. A conversa começa daí.',
    en: "No. Most clients show up with just an annoying day-to-day problem, without knowing yet what can be automated. That's where the conversation starts.",
    es: 'No. Buena parte de los clientes llega solo con un problema molesto del día a día, sin saber todavía qué se puede automatizar. La conversación empieza ahí.',
  },
}

// Mini-estatísticas reais, soltas no espaço vazio da seção "prova" na home
// (components/FloatStats.jsx) — todos números já ditos em algum lugar da copy
// (ver FALLBACK acima), nunca inventados: sistemas totais, entregues pra
// clientes, produtos próprios, 5 anos vindos do monitoramento. Os três primeiros
// (`count`) são contados de data/projects.json em FloatStats.jsx — nunca fixos aqui.
export const FLOAT_STATS = [
  { count: 'total', label: { pt: 'sistemas construídos', en: 'systems built', es: 'sistemas construidos' } },
  { count: 'entregue', label: { pt: 'entregues a clientes', en: 'delivered to clients', es: 'entregados a clientes' } },
  { count: 'produto', label: { pt: 'produtos próprios', en: 'own products', es: 'productos propios' } },
  { value: '05', label: { pt: 'anos de monitoramento', en: 'years in monitoring', es: 'años en monitoreo' } },
]

// Faixa rolante com a stack/especialidades reais (não decoração vazia) — mesmo
// texto em qualquer idioma, são nomes próprios de tecnologia.
export const MARQUEE_ITEMS = [
  'React', 'TanStack', 'Supabase', 'Node.js', 'PostgreSQL', 'WhatsApp API',
  'Docker', 'TypeScript', 'Scraping & automação', 'PWA',
]

export const MECH = {
  kicker: { pt: 'COMO EU TRABALHO', en: 'HOW I WORK', es: 'CÓMO TRABAJO' },
  h2: {
    pt: 'Toda agência terceiriza um pedaço. Eu domino a operação inteira.',
    en: 'Every agency outsources a piece. I own the entire operation.',
    es: 'Toda agencia terceriza una parte. Yo domino la operación entera.',
  },
  colLeft: {
    pt: 'A maioria terceiriza: um faz o design, outro programa o backend, um terceiro sobe no servidor. As pontas não se conversam, e quando quebra, ninguém sabe de quem é a culpa.',
    en: "Most outsource it: one does the design, another codes the backend, a third deploys it. The pieces don't talk to each other, and when something breaks, nobody knows whose fault it is.",
    es: 'La mayoría terceriza: uno hace el diseño, otro programa el backend, un tercero lo sube al servidor. Las partes no se comunican, y cuando algo falla, nadie sabe de quién es la culpa.',
  },
  colRight: {
    pt: 'Aqui é diferente. Eu projeto a tela, escrevo o backend, configuro o servidor e ainda respondo no WhatsApp quando precisa de ajuste. **Uma única pessoa, do primeiro print ao deploy em produção.**',
    en: "Here it's different. I design the screen, write the backend, set up the server, and still answer on WhatsApp when something needs adjusting. **One single person, from the first mockup to the production deploy.**",
    es: 'Aquí es diferente. Yo diseño la pantalla, escribo el backend, configuro el servidor y todavía respondo por WhatsApp cuando algo necesita un ajuste. **Una sola persona, desde el primer boceto hasta el despliegue en producción.**',
  },
}

export const SKILLS = [
  { label: { pt: 'React & TanStack', en: 'React & TanStack', es: 'React & TanStack' }, pct: 92 },
  { label: { pt: 'Supabase & PostgreSQL', en: 'Supabase & PostgreSQL', es: 'Supabase & PostgreSQL' }, pct: 90 },
  { label: { pt: 'Node.js & APIs', en: 'Node.js & APIs', es: 'Node.js & APIs' }, pct: 88 },
  { label: { pt: 'Automação & scraping', en: 'Automation & scraping', es: 'Automatización & scraping' }, pct: 85 },
  { label: { pt: 'Deploy & infraestrutura', en: 'Deploy & infrastructure', es: 'Despliegue & infraestructura' }, pct: 80 },
]

export const NEXT_CARDS = {
  kicker: { pt: 'PRÓXIMO PASSO', en: 'NEXT STEP', es: 'PRÓXIMO PASO' },
  h2: {
    pt: 'Qual desses é o seu caso agora?',
    en: 'Which one of these is you, right now?',
    es: '¿Cuál de estos es tu caso ahora?',
  },
  cards: [
    {
      title: { pt: 'Criar um site', en: 'Build a website', es: 'Crear un sitio' },
      desc: { pt: 'Do conceito ao no ar, pronto pra divulgar.', en: 'From concept to live, ready to promote.', es: 'Del concepto al aire, listo para difundir.' },
      msg: {
        pt: 'Olá! Quero criar um site e gostaria de conversar com a Voltrum.',
        en: "Hi! I'd like to build a website and would like to talk to Voltrum.",
        es: '¡Hola! Quiero crear un sitio y me gustaría hablar con Voltrum.',
      },
    },
    {
      title: { pt: 'Construir um sistema', en: 'Build a system', es: 'Construir un sistema' },
      desc: { pt: 'Gestão, agenda, financeiro — sob medida.', en: 'Management, scheduling, finance — custom-built.', es: 'Gestión, agenda, finanzas — a medida.' },
      msg: {
        pt: 'Olá! Preciso de um sistema de gestão sob medida e gostaria de conversar com a Voltrum.',
        en: 'Hi! I need a custom management system and would like to talk to Voltrum.',
        es: '¡Hola! Necesito un sistema de gestión a medida y me gustaría hablar con Voltrum.',
      },
    },
    {
      title: { pt: 'Automatizar um processo', en: 'Automate a process', es: 'Automatizar un proceso' },
      desc: { pt: 'WhatsApp, planilha, rotina chata do dia a dia.', en: 'WhatsApp, spreadsheets, that annoying daily task.', es: 'WhatsApp, hojas de cálculo, esa tarea diaria molesta.' },
      msg: {
        pt: 'Olá! Tenho um processo manual que gostaria de automatizar — vim conversar com a Voltrum.',
        en: "Hi! I have a manual process I'd like to automate — here to talk to Voltrum.",
        es: '¡Hola! Tengo un proceso manual que me gustaría automatizar — vengo a hablar con Voltrum.',
      },
    },
    {
      title: { pt: 'Só bater um papo', en: 'Just want to chat', es: 'Solo charlar' },
      desc: { pt: 'Sem compromisso. Só uma ideia pra começar.', en: 'No commitment. Just an idea to start from.', es: 'Sin compromiso. Solo una idea para empezar.' },
      msg: {
        pt: 'Olá! Ainda não tenho nada definido, só queria bater um papo com a Voltrum.',
        en: "Hi! I don't have anything defined yet, just wanted to chat with Voltrum.",
        es: '¡Hola! Todavía no tengo nada definido, solo quería charlar con Voltrum.',
      },
    },
  ],
}
