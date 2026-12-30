// Demo sem servidor: responde às chamadas /api/ com dados FICTÍCIOS, em memória.
// Nada é enviado para fora e tudo volta ao início quando a página recarrega.
(function () {
  var BASE = location.href.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var EXEMPLO = BASE + 'exemplo.html';
  window.__demoLink = function (slug) { return EXEMPLO + '?link=' + encodeURIComponent(slug); };

  function atras(min) { return new Date(Date.now() - min * 60000).toISOString(); }
  var DIA = 1440, seq = 1000;
  function id() { return ++seq; }

  var alvos = [
    { id: 1, name: 'Sedan automático até 75 mil', category: 'VEHICLE', targetUrl: 'https://example.com/veiculos/sedan-automatico', mustIncludeWords: 'automático', maxPrice: 75000, isActive: true, createdAt: atras(21 * DIA) },
    { id: 2, name: 'Hatch econômico', category: 'VEHICLE', targetUrl: 'https://example.com/veiculos/hatch', mustIncludeWords: '1.0', maxPrice: 48000, isActive: true, createdAt: atras(18 * DIA) },
    { id: 3, name: 'Moto 160 usada', category: 'VEHICLE', targetUrl: 'https://example.com/motos/160', mustIncludeWords: '', maxPrice: 14000, isActive: true, createdAt: atras(12 * DIA) },
    { id: 4, name: 'Apartamento 2 quartos', category: 'REAL_ESTATE', targetUrl: 'https://example.com/imoveis/apartamento-2-quartos', mustIncludeWords: 'vaga', maxPrice: 260000, isActive: true, createdAt: atras(9 * DIA) },
    { id: 5, name: 'Terreno para construir', category: 'REAL_ESTATE', targetUrl: 'https://example.com/imoveis/terrenos', mustIncludeWords: 'escritura', maxPrice: 120000, isActive: false, createdAt: atras(6 * DIA) }
  ];
  var achados = [
    [1, 'Sedan 2.0 automático 2018, único dono, revisões em dia', 67900, 0],
    [3, 'Moto 160 2021 com 18 mil km, documento pago', 11800, 1],
    [4, 'Apartamento 52 m², 2 quartos, 1 vaga, perto da estação', 238000, 3],
    [2, 'Hatch 1.0 completo 2017, ar e direção', 39900, 5],
    [1, 'Sedan 1.8 automático 2017, aceita proposta', 61500, DIA + 40],
    [4, 'Apartamento reformado, 2 quartos com varanda e vaga', 249000, DIA + 210],
    [2, 'Hatch 1.0 2019 flex, baixa quilometragem', 46700, 2 * DIA],
    [3, 'Moto 160 2019, pneus novos, pronta para rodar', 9900, 2 * DIA + 300],
    [5, 'Terreno plano 250 m² com escritura', 98000, 3 * DIA],
    [1, 'Sedan 2.0 automático 2016, segundo dono', 58900, 4 * DIA],
    [4, 'Apartamento 2 quartos, andar alto, vaga coberta', 256000, 5 * DIA],
    [2, 'Hatch 1.0 2016, econômico, IPVA pago', 34500, 6 * DIA]
  ].map(function (a) { return novoAchado(a[0], a[1], a[2], a[3]); });
  var extras = [
    [1, 'Sedan 1.6 automático 2018, abaixo da média da região', 59900],
    [3, 'Moto 160 2022, garantia de fábrica', 13200],
    [2, 'Hatch 1.0 2018, vendo por motivo de mudança', 41200],
    [4, 'Apartamento 2 quartos, direto com o dono, 1 vaga', 229000]
  ];
  var links = [
    { id: 1, name: 'Grupo de ofertas 01', platform: 'WHATSAPP', purpose: 'TRAFFIC_REDIRECT', slug: 'ofertas-01', url: 'https://example.com/grupo-ofertas-01', clicksCount: 214, maxClicks: 250, isActive: true, createdAt: atras(20 * DIA) },
    { id: 2, name: 'Grupo de ofertas 02', platform: 'WHATSAPP', purpose: 'TRAFFIC_REDIRECT', slug: 'ofertas-02', url: 'https://example.com/grupo-ofertas-02', clicksCount: 87, maxClicks: 250, isActive: true, createdAt: atras(8 * DIA) },
    { id: 3, name: 'Canal de achados', platform: 'TELEGRAM', purpose: 'TRAFFIC_REDIRECT', slug: 'achados', url: 'https://example.com/canal-achados', clicksCount: 132, maxClicks: null, isActive: true, createdAt: atras(15 * DIA) },
    { id: 4, name: 'Alerta de novos anúncios', platform: 'TELEGRAM', purpose: 'BOT_ALERT', slug: null, url: '-1000000000000', clicksCount: 0, maxClicks: null, isActive: true, createdAt: atras(20 * DIA) }
  ];
  var ofertas = [
    ['Fone Bluetooth com cancelamento de ruído', '42% OFF', 'WHATSAPP', 214, 2],
    ['Cafeteira elétrica 30 xícaras', 'R$ 119,90 (era R$ 199)', 'TELEGRAM', 168, 3],
    ['Kit de ferramentas 129 peças', '35% OFF', 'WHATSAPP', 131, 5],
    ['Tênis de corrida leve', 'R$ 149,90 (era R$ 279)', 'INSTAGRAM', 96, 7],
    ['Luminária de mesa articulada', '28% OFF', 'TIKTOK', 58, 9],
    ['Garrafa térmica 1 litro', 'R$ 59,90 (era R$ 89)', 'TELEGRAM', 35, 11]
  ].map(function (o) { return novaOferta({ nomeProduto: o[0], preco: o[1], plataforma: o[2] }, o[3], o[4] * DIA); });
  // soma igual ao total de cliques das ofertas acima (702)
  var cliquesDia = [18, 24, 31, 27, 42, 55, 48, 39, 52, 61, 74, 69, 83, 79];

  function novoAchado(alvo, titulo, preco, min) {
    var a = alvos.filter(function (x) { return x.id === alvo; })[0], n = id();
    return { id: n, targetId: alvo, targetName: a ? a.name : null, title: titulo, price: preco, url: EXEMPLO + '?anuncio=' + n, createdAt: atras(min) };
  }
  function novaOferta(d, cliques, min) {
    var n = id(), slug = d.nomeProduto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 22).replace(/^-|-$/g, '');
    return { id: n, nomeProduto: d.nomeProduto, preco: d.preco, linkOriginal: d.linkOriginal || 'https://example.com/produto', plataforma: d.plataforma, slug: slug, linkRastreado: window.__demoLink(slug), totalCliques: cliques, criadoEm: atras(min) };
  }
  function acha(lista, n) { return lista.filter(function (x) { return x.id === n; })[0]; }
  function tira(lista, n) { var i = lista.indexOf(acha(lista, n)); if (i >= 0) lista.splice(i, 1); }
  function maisUm() { var e = extras.shift(); if (e) achados.unshift(novoAchado(e[0], e[1], e[2], 0)); return e ? 1 : 0; }

  function copy(d) {
    var fim = d.plataforma === 'INSTAGRAM' || d.plataforma === 'TIKTOK' ? '\n\n#oferta #achados #promoção' : '';
    return '🔥 ACHADO DO DIA\n\n' + d.produto + '\n💰 ' + d.desconto + '\n\n⏳ Preço pode mudar a qualquer momento.\n👉 Garanta o seu pelo link abaixo:' + fim;
  }

  function responde(metodo, caminho, busca, d) {
    var p = caminho.split('/').slice(2), n = +p[1], x;
    switch (metodo + ' ' + p[0]) {
      case 'GET stats':
        var hoje = new Date().toDateString();
        return { totalTargets: alvos.length, activeTargets: alvos.filter(function (a) { return a.isActive; }).length, totalAssets: achados.length, newToday: achados.filter(function (a) { return new Date(a.createdAt).toDateString() === hoje; }).length };
      case 'GET search-targets': return alvos;
      case 'POST search-targets': x = Object.assign({ mustIncludeWords: '', maxPrice: null }, d, { id: id(), isActive: true, createdAt: atras(0) }); alvos.unshift(x); return x;
      case 'PATCH search-targets': x = acha(alvos, n); if (x) { if (p[2] === 'toggle') x.isActive = !x.isActive; else Object.assign(x, d); } return x;
      case 'DELETE search-targets': tira(alvos, n); return null;
      case 'GET found-assets': x = +busca.get('targetId'); return x ? achados.filter(function (a) { return a.targetId === x; }) : achados;
      case 'DELETE found-assets': tira(achados, n); return null;
      case 'GET community-links': return links;
      case 'POST community-links': x = Object.assign({ slug: null, maxClicks: null }, d, { id: id(), clicksCount: 0, isActive: true, createdAt: atras(0) }); links.push(x); return x;
      case 'PATCH community-links': x = acha(links, n); if (x) { if (p[2] === 'toggle') x.isActive = !x.isActive; else Object.assign(x, d); } return x;
      case 'DELETE community-links': tira(links, n); return null;
      case 'POST scraper':
        x = maisUm(); if (p[1] === 'seed-demo') x += maisUm();
        return { newAssetsFound: x, blocked: 0, message: x ? 'Simulação: ' + x + ' anúncio(s) de exemplo no feed.' : 'Simulação: os exemplos acabaram. Recarregue a página para recomeçar.' };
      case 'GET ofertas': return ofertas;
      case 'POST ofertas': x = novaOferta(d, 0, 0); ofertas.unshift(x); return x;
      case 'GET metricas':
        return cliquesDia.map(function (c, i) { var t = new Date(Date.now() - (cliquesDia.length - 1 - i) * DIA * 60000); return { data: ('0' + t.getDate()).slice(-2) + '/' + ('0' + (t.getMonth() + 1)).slice(-2), cliques: c }; });
      case 'POST copy':
        if (p[1] === 'gerar') return { copy: copy(d), plataforma: d.plataforma, mock: true };
        return { success: true, message: 'Simulação: nenhuma mensagem foi enviada.' };
    }
  }

  var fetchReal = window.fetch;
  window.fetch = function (entrada, opcoes) {
    var pedido = typeof entrada === 'string' || entrada instanceof URL ? null : entrada;
    var u = new URL(pedido ? pedido.url : entrada, location.href);
    if (u.origin !== location.origin || u.pathname.indexOf('/api/') !== 0) return fetchReal.apply(this, arguments);
    var metodo = ((opcoes && opcoes.method) || (pedido && pedido.method) || 'GET').toUpperCase(), corpo = {};
    try { corpo = JSON.parse((opcoes && opcoes.body) || '{}'); } catch (e) {}
    return new Promise(function (ok) {
      setTimeout(function () {
        var r = responde(metodo, u.pathname, u.searchParams, corpo);
        if (r === null) return ok(new Response(null, { status: 204 }));
        ok(new Response(JSON.stringify(r === undefined ? { error: 'Indisponível na demonstração' } : r), { status: r === undefined ? 404 : 200, headers: { 'Content-Type': 'application/json' } }));
      }, metodo === 'POST' ? 700 : 200);
    });
  };
})();
