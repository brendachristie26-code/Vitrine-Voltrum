// Tracking de cliques da vitrine — grava eventos (clique no card, CTA de WhatsApp,
// abertura de modal) numa tabela isolada no Supabase (vitrine_click_events), só
// com permissão de INSERT pra visitantes anônimos. Ninguém de fora consegue LER
// esses dados (sem policy de SELECT pra anon/authenticated) — só a Christie, via
// o painel em /painel-visitas.html, que usa uma função RPC protegida por senha.
//
// "Modo dono": pra não poluir as métricas com os próprios cliques de teste da
// Christie, um link com ?voltrum_owner=<token secreto> marca uma flag persistente
// no localStorage. Enquanto a flag estiver marcada, nenhum evento é enviado.
// O token não fica aqui no código-fonte público por segurança básica (qualquer
// um que ler o JS do site poderia descobrir e se marcar como "dono" também) —
// é comparado via hash simples só pra dificultar cópia casual.

const SUPABASE_URL = 'https://edyrygddplqdgcbvhsfj.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_RXOhab9W0uRZEYXPF8NEnw_-VZh12Mp'
const OWNER_FLAG_KEY = 'voltrum_owner_mode'
// SHA-256 do token secreto (gerado uma única vez) — comparar o hash em vez do
// valor em claro no bundle público não é segurança real (cliente é sempre
// inspecionável), só evita que alguém ache o token fazendo um Ctrl+F ingênuo.
const OWNER_TOKEN_HASH = '73099dd5521c6894479e7d6dbbee07c6aa2b6f6bdc15d2ad86a30782622e45e7'

async function sha256Hex(text) {
  const enc = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest('SHA-256', enc)
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function initOwnerModeFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search)
    const token = params.get('voltrum_owner')
    if (!token) return
    const hash = await sha256Hex(token)
    if (hash === OWNER_TOKEN_HASH) {
      localStorage.setItem(OWNER_FLAG_KEY, '1')
    }
    // limpa o token da URL (não deixa no histórico/compartilhável por engano)
    params.delete('voltrum_owner')
    const clean = window.location.pathname + (params.toString() ? '?' + params.toString() : '')
    window.history.replaceState({}, '', clean)
  } catch (e) {
    /* localStorage pode falhar em modo privado — silencioso, não quebra a página */
  }
}

function isOwnerMode() {
  try {
    return localStorage.getItem(OWNER_FLAG_KEY) === '1'
  } catch (e) {
    return false
  }
}

export function trackEvent({ eventType, projectName, projectCategory, page, lang }) {
  if (isOwnerMode()) return // não grava os próprios cliques de teste
  try {
    fetch(`${SUPABASE_URL}/rest/v1/vitrine_click_events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'return=minimal',
      },
      keepalive: true, // garante envio mesmo se a página navegar/fechar logo em seguida
      body: JSON.stringify({
        event_type: eventType,
        project_name: projectName || null,
        project_category: projectCategory || null,
        page: page || null,
        lang: lang || null,
        referrer: document.referrer || null,
        user_agent: navigator.userAgent,
      }),
    }).catch(() => {})
  } catch (e) {
    /* nunca deixa o tracking quebrar a navegação real do usuário */
  }
}
