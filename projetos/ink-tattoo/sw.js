// Service worker minimo — so acelera o app instalado, nunca esconde dado
// desatualizado. So cacheia bundle JS/CSS com hash no nome (nome muda a
// cada deploy, entao cachear pra sempre e seguro). Icones/favicon/logo NAO
// tem hash no nome — cachea-los quebrava a troca de logo (ficava preso na
// versao antiga pra sempre) — por isso vao direto pra rede, junto com
// navegacao/API, porque isto e um CRM com financeiro e dado de cliente.
//
// v3->v4 (2026-08-18): um passo de build quebrado (embaralhamento de JS,
// desde revertido) mutou o CONTEUDO de alguns arquivos com hash SEM mudar o
// nome do arquivo — violou a premissa "hash muda = conteudo mudou" de que
// esse cache depende. Telas ficaram presas em "Preparando o encanto..." pra
// quem ja tinha essas URLs em cache. Subir a versao aqui forca o navegador
// de quem ja pegou a versao quebrada a jogar fora o cache sozinho, sem
// precisar limpar nada manualmente. Se algum dia mais alguem mexer no que
// sai de dist/.output DEPOIS do "vite build" (minificador extra, etc.), tem
// que ser por dentro do proprio pipeline de build (pra o hash refletir o
// conteudo final), nunca como mutacao in-place depois do hash calculado.
//
// v4->v5 (2026-08-18): subir so a versao do CACHE do service worker nao
// bastava pra quem ja tinha os arquivos quebrados tambem no cache HTTP
// normal do navegador (o "immutable" do Cache-Control, que fica ATE FORA do
// service worker) — o fetch() simples abaixo podia devolver o mesmo arquivo
// velho de novo. Adicionado { cache: "reload" } pra forcar o navegador a
// ignorar o cache HTTP dele e buscar de verdade na rede quando o service
// worker precisa buscar um asset que nao esta no SEU proprio cache.
const CACHE = "ink-tattoo-assets-v5";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((chaves) =>
        Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c))),
      ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  const ehAssetComHash = event.request.method === "GET" && url.pathname.startsWith("/assets/");

  if (!ehAssetComHash) return; // deixa passar direto pra rede

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const emCache = await cache.match(event.request);
      if (emCache) return emCache;
      const resp = await fetch(event.request, { cache: "reload" });
      if (resp.ok) cache.put(event.request, resp.clone());
      return resp;
    }),
  );
});
