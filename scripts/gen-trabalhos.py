#!/usr/bin/env python3
"""Gera trabalhos.html a partir de app/src/data/projects.json (fonte única da verdade).
Página estática, sem dependência do bundle React — serve como navegação alternativa
caso a cena 3D não carregue para o visitante.

Suporte a PT/EN/ES (pedido da Christie: ela atua em plataformas freelance
internacionais — PeoplePerHour, Contra — e precisa que clientes de fora consigam ler
o site). Como esta página é estática (gerada por Python, sem React/bundle), a troca
de idioma usa um dicionário JS embutido + atributos data-i18n, trocados no cliente
sem precisar de build por idioma. Nomes de projeto, tags e localização (ex: "Clínica
Piú Bella · Estética · Mogi das Cruzes") ficam em PT mesmo nas versões EN/ES — são
nomes próprios e prova social real de negócio brasileiro, traduzir soaria estranho;
só a moldura da página (nav, hero, labels de categoria/status, rodapé) é traduzida."""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS_PATH = os.path.join(ROOT, "app", "src", "data", "projects.json")
OUT_PATH = os.path.join(ROOT, "trabalhos.html")

CATEGORY_ORDER = ["entregue", "produto", "experimento"]
CATEGORY_ACCENT = {
    "entregue": "#5FA86B",
    "produto": "#D4291C",
    "experimento": "#C9A227",
}

# i18n: cada chave é { pt, en, es }. Usada tanto pro texto estático da moldura quanto
# pros valores de "status" de projeto (texto livre no JSON, mapeado aqui pro inglês/
# espanhol equivalente — ver STATUS_MAP).
I18N = {
    "title": {"pt": "Trabalhos — Voltrum", "en": "Work — Voltrum", "es": "Trabajos — Voltrum"},
    "desc": {
        "pt": "Todos os sistemas e sites construídos pela Voltrum — lista completa, com link direto para cada demonstração.",
        "en": "Every system and website built by Voltrum — full list, with a direct link to each live demo.",
        "es": "Todos los sistemas y sitios construidos por Voltrum — lista completa, con enlace directo a cada demo.",
    },
    "backHome": {"pt": "← voltar pra home", "en": "← back to home", "es": "← volver al inicio"},
    "kicker": {"pt": "TRABALHOS", "en": "WORK", "es": "TRABAJOS"},
    "h1Before": {"pt": "Todo sistema que eu ", "en": "Every system I ", "es": "Todo sistema que yo "},
    "h1Em": {"pt": "construí", "en": "built", "es": "construí"},
    "h1After": {"pt": ", numa lista só.", "en": ", in one list.", "es": ", en una sola lista."},
    "lede": {
        "pt": "A home é a experiência — aqui é a prova direta: clica em qualquer linha e abre a demonstração real, sem enrolação.",
        "en": "The home page is the experience — this is the direct proof: click any row and it opens the real, live demo. No fluff.",
        "es": "El inicio es la experiencia — aquí está la prueba directa: haz clic en cualquier línea y se abre la demo real, sin vueltas.",
    },
    "systemsCataloged": {"pt": "sistemas catalogados", "en": "systems cataloged", "es": "sistemas catalogados"},
    "catLabel.entregue": {"pt": "Projetos entregues", "en": "Delivered projects", "es": "Proyectos entregados"},
    "catDesc.entregue": {
        "pt": "Negócio local que virou presença digital de verdade.",
        "en": "Local business turned into a real digital presence.",
        "es": "Negocio local convertido en presencia digital real.",
    },
    "catLabel.produto": {"pt": "Ecossistema Voltrum", "en": "Voltrum ecosystem", "es": "Ecosistema Voltrum"},
    "catDesc.produto": {
        "pt": "Produto próprio — ninguém pediu, eu quis construir.",
        "en": "My own products — nobody asked, I just wanted to build them.",
        "es": "Producto propio — nadie lo pidió, yo quise construirlo.",
    },
    "catLabel.experimento": {"pt": "Conceitos & experimentos", "en": "Concepts & experiments", "es": "Conceptos y experimentos"},
    "catDesc.experimento": {
        "pt": "Protótipo e material de prospecção — não é produto comercial fechado.",
        "en": "Prototypes and pitch material — not a finished commercial product.",
        "es": "Prototipos y material de prospección — no es un producto comercial cerrado.",
    },
    "liveBadge": {"pt": "● ao vivo", "en": "● live", "es": "● en vivo"},
    "comingSoon": {"pt": "em breve", "en": "coming soon", "es": "próximamente"},
    "footQuestion": {
        "pt": "Não achou o que procurava, ou quer algo parecido pro seu negócio?",
        "en": "Didn't find what you were looking for, or want something like this for your business?",
        "es": "¿No encontraste lo que buscabas, o quieres algo parecido para tu negocio?",
    },
    "ctaWhatsapp": {"pt": "Chamar no WhatsApp ↗", "en": "Chat on WhatsApp ↗", "es": "Hablar por WhatsApp ↗"},
    "ctaEmail": {"pt": "Mandar e-mail", "en": "Send me an email", "es": "Enviarme un correo"},
    "ctaProfile": {
        "pt": "Me contrata no PeoplePerHour",
        "en": "Hire me on PeoplePerHour",
        "es": "Contrátame en PeoplePerHour",
    },
    "filterAll": {"pt": "Todos", "en": "All", "es": "Todos"},
    "filterLive": {"pt": "Entregues", "en": "Delivered", "es": "Entregados"},
    "filterProduct": {"pt": "Produtos", "en": "Products", "es": "Productos"},
    "filterExperiment": {"pt": "Experimentos", "en": "Experiments", "es": "Experimentos"},
    "wantOne": {"pt": "quero um sistema assim ↗", "en": "I want one like this ↗", "es": "quiero un sistema así ↗"},
    "searchPlaceholder": {
        "pt": "Buscar por nome, nicho ou tecnologia…",
        "en": "Search by name, niche or technology…",
        "es": "Buscar por nombre, nicho o tecnología…",
    },
    "searchEmpty": {
        "pt": "Nada encontrado. Tenta outro termo ou fala direto comigo.",
        "en": "Nothing found. Try another term, or just talk to me directly.",
        "es": "No se encontró nada. Prueba otro término o habla directo conmigo.",
    },
    "modalOpenDemo": {"pt": "Ver demonstração ao vivo ↗", "en": "View live demo ↗", "es": "Ver demo en vivo ↗"},
    "modalWantOne": {"pt": "Quero algo assim ↗", "en": "I want something like this ↗", "es": "Quiero algo así ↗"},
    "modalClose": {"pt": "Fechar", "en": "Close", "es": "Cerrar"},
    "modalCaseLabel": {"pt": "O QUE RESOLVE", "en": "WHAT IT SOLVES", "es": "QUÉ RESUELVE"},
    "modalPreviewUnavailable": {
        "pt": "Prévia ainda não disponível — fala comigo pra ver os detalhes.",
        "en": "Preview not available yet — talk to me to see the details.",
        "es": "Vista previa aún no disponible — habla conmigo para ver los detalles.",
    },
    "previewLoading": {"pt": "carregando prévia…", "en": "loading preview…", "es": "cargando vista previa…"},
}

# Mensagem de WhatsApp pré-preenchida quando alguém clica "quero um sistema assim"
# num card entregue — cita o projeto pelo nome, reduz fricção de conversão.
WANT_ONE_TEMPLATE = "Quero conversar com a Voltrum. Vi o projeto \"{name}\" e quero algo parecido."

# Tradução dos valores de "status" que aparecem em projects.json (texto livre em PT).
STATUS_MAP = {
    "App pessoal": {"en": "Personal app", "es": "App personal"},
    "Demo de interface": {"en": "Interface demo", "es": "Demo de interfaz"},
    "Demo de prospecção": {"en": "Pitch demo", "es": "Demo de prospección"},
    "Demo validada": {"en": "Validated demo", "es": "Demo validada"},
    "Em desenvolvimento": {"en": "In development", "es": "En desarrollo"},
    "Em produção": {"en": "In production", "es": "En producción"},
    "Em produção real": {"en": "In real production", "es": "En producción real"},
    "Entregue": {"en": "Delivered", "es": "Entregado"},
    "Micro-SaaS": {"en": "Micro-SaaS", "es": "Micro-SaaS"},
    "Vitrine de afiliados": {"en": "Affiliate showcase", "es": "Vitrina de afiliados"},
    "Site de estudo": {"en": "Study site", "es": "Sitio de estudio"},
}
# fallback pro padrão usado quando o projeto não tem status no JSON
DEFAULT_STATUS = {"pt": "Em planejamento", "en": "Planned", "es": "En planificación"}

WHATSAPP_URL = "https://wa.me/5511927390383?text=Quero%20conversar%20com%20a%20Voltrum"
EMAIL = "brenda-mtb3@hotmail.com"
# Placeholder — trocar quando o perfil estiver no ar (ver app/src/i18n/translations.js)
PROFILE_URL = ""


def status_i18n_json(status_pt):
    """Retorna o dict {pt, en, es} pro status de um projeto, como JSON embutível."""
    if not status_pt:
        return DEFAULT_STATUS
    mapped = STATUS_MAP.get(status_pt)
    if mapped:
        return {"pt": status_pt, "en": mapped["en"], "es": mapped["es"]}
    # status não mapeado (novo projeto adicionado sem atualizar STATUS_MAP) — usa o
    # PT como fallback nos 3 idiomas, pra nunca ficar com texto vazio
    return {"pt": status_pt, "en": status_pt, "es": status_pt}


def card_html(p, cat):
    href = p.get("href") or ""
    tags = p.get("tags") or ""
    hook = p.get("hook") or ""
    status_json = json.dumps(status_i18n_json(p.get("status")), ensure_ascii=False)
    clickable = bool(href)
    live_badge = '<span class="badge-live" data-i18n="liveBadge"></span>' if p.get("live") else ""
    arrow = '<span class="arrow">↗</span>' if clickable else '<span class="arrow soon" data-i18n="comingSoon"></span>'
    tags_line = f'<span class="card-tags">{tags}</span>' if tags else ""
    hook_line = f'<span class="card-hook">{hook}</span>' if hook else ""
    # dado pro JS (busca client-side e modal de caso) — nome/tags/status/hook em
    # texto plano minúsculo, pra filtrar sem precisar re-parsear o DOM
    search_blob = " ".join([p["name"], tags, p.get("status") or "", hook]).lower().replace('"', "&quot;")
    card_data = json.dumps({
        "name": p["name"], "tags": tags, "hook": hook, "href": href,
        "status": status_i18n_json(p.get("status")), "live": bool(p.get("live")),
    }, ensure_ascii=False).replace('"', "&quot;")
    # Link principal do card: nunca um <a> envolvendo o card inteiro (precisamos de
    # um 2º link — "quero um sistema assim" — dentro, e <a> dentro de <a> é inválido
    # em HTML; o browser quebra o aninhamento e bagunça o grid). Em vez disso, um
    # <div class="card"> com um link "stretched" (position:absolute;inset:0) cobrindo
    # toda a área — clique em qualquer lugar do card abre a demo — e o CTA por cima,
    # como link real e independente, com seu próprio z-index.
    main_link = (
        f'<a class="card-stretch-link" href="{href}" target="_blank" rel="noopener" aria-label="{p["name"]}"></a>'
        if clickable else ""
    )
    # Botão "detalhes" abre o modal de caso (não concorre com o stretch-link —
    # fica acima dele em z-index e tem seu próprio handler de clique/stopPropagation)
    return f"""
        <div class="card{'' if clickable else ' card-disabled'}" data-cat="{cat}" data-search="{search_blob}" data-card='{card_data}'>
          {main_link}
          <span class="card-num">{p['num']}</span>
          <span class="card-body">
            <span class="card-name">{p['name']}</span>
            {tags_line}
            {hook_line}
            <span class="card-status" data-i18n-status='{status_json}'></span>{live_badge}
          </span>
          <button type="button" class="card-detail-btn" aria-label="detalhes">···</button>
          {arrow}
        </div>"""


def want_one_card_html(p):
    """Card "quero um sistema assim" — intercalado como tabuleiro entre os cards de
    projeto entregue (pedido da Christie: "sistema / quero um sistema / sistema /
    quero um sistema"). Cita o projeto anterior na mensagem do WhatsApp, pra manter
    o contexto de qual prova social motivou o clique."""
    import urllib.parse
    msg = urllib.parse.quote(WANT_ONE_TEMPLATE.format(name=p["name"]))
    wa_href = f"{WHATSAPP_URL.split('?')[0]}?text={msg}"
    return f"""
        <a class="card card-cta" href="{wa_href}" target="_blank" rel="noopener" data-cta="1">
          <span class="card-cta-plus">+</span>
          <span class="card-body">
            <span class="card-cta-text" data-i18n="wantOne"></span>
          </span>
        </a>"""


def section_html(cat, items):
    if cat == "entregue":
        # tabuleiro: projeto, CTA, projeto, CTA... (um CTA depois de cada projeto)
        parts = []
        for p in items:
            parts.append(card_html(p, cat))
            parts.append(want_one_card_html(p))
        cards = "\n".join(parts)
    else:
        cards = "\n".join(card_html(p, cat) for p in items)
    return f"""
      <section class="zone" data-zone="{cat}" style="--accent:{CATEGORY_ACCENT[cat]}">
        <div class="zone-head">
          <span class="zone-line"></span>
          <h2 data-i18n="catLabel.{cat}"></h2>
          <p data-i18n="catDesc.{cat}"></p>
        </div>
        <div class="card-grid">{cards}
        </div>
      </section>"""


def main():
    with open(PROJECTS_PATH, encoding="utf-8") as f:
        projects = json.load(f)

    by_cat = {c: [] for c in CATEGORY_ORDER}
    for p in projects:
        by_cat.setdefault(p["category"], []).append(p)

    sections = "\n".join(section_html(c, by_cat[c]) for c in CATEGORY_ORDER if by_cat.get(c))
    i18n_json = json.dumps(I18N, ensure_ascii=False)
    profile_btn = (
        f'<a class="btn btn-ghost" id="ctaProfile" href="{PROFILE_URL}" target="_blank" rel="noopener" '
        f'data-i18n="ctaProfile" style="display:none"></a>'
        if PROFILE_URL else
        '<a class="btn btn-ghost" id="ctaProfile" href="#" target="_blank" rel="noopener" '
        'data-i18n="ctaProfile" style="display:none"></a>'
    )

    html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title data-i18n="title">Trabalhos — Voltrum</title>
<meta name="description" data-i18n-attr-content="desc" content="Todos os sistemas e sites construídos pela Voltrum — lista completa, com link direto para cada demonstração.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='46' fill='%230A0A0A'/%3E%3Ccircle cx='50' cy='50' r='14' fill='%23D4291C'/%3E%3C/svg%3E">
<style>
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=JetBrains+Mono:wght@400;500;700&display=swap');
*{{box-sizing:border-box}}
html,body{{margin:0;background:#0A0A0A;color:#EDEAE3;font-family:'Archivo',sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:inherit;text-decoration:none}}
::selection{{background:#D4291C;color:#fff}}

.topnav{{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;
  padding:20px 7vw;background:rgba(10,10,10,.88);backdrop-filter:blur(8px);border-bottom:1px solid #1c1a17}}
.brand{{font-weight:900;font-size:1.05rem;display:flex;align-items:center;gap:9px}}
.mark{{width:8px;height:8px;background:#D4291C;transform:rotate(45deg);display:inline-block}}
.back{{font-family:'JetBrains Mono',monospace;font-size:.78rem;color:#9C968A;letter-spacing:.04em}}
.back:hover{{color:#EDEAE3}}
.nav-right{{display:flex;align-items:center;gap:12px}}

.lang-switch{{display:inline-flex;align-items:center;gap:2px;padding:3px;border:1px solid rgba(237,234,227,.22);border-radius:3px}}
.lang-switch button{{font-family:'JetBrains Mono',monospace;font-size:.72rem;font-weight:700;letter-spacing:.04em;
  color:#9C968A;background:transparent;border:none;border-radius:2px;padding:6px 10px;cursor:pointer;transition:color .15s,background .15s}}
.lang-switch button:hover{{color:#EDEAE3}}
.lang-switch button.is-active{{color:#fff;background:#D4291C}}

.hero{{padding:72px 7vw 48px}}
.hero .kicker{{font-family:'JetBrains Mono',monospace;font-size:.76rem;color:#D4291C;text-transform:uppercase;
  letter-spacing:.08em;display:flex;align-items:center;gap:10px;margin-bottom:18px}}
.kicker-line{{width:24px;height:1px;background:#D4291C;display:inline-block}}
.hero h1{{font-size:clamp(2rem,5vw,3.6rem);line-height:1.02;font-weight:800;margin:0 0 14px;max-width:820px}}
.hero h1 em{{font-family:'Fraunces',serif;font-style:italic;color:#D4291C}}
.hero p{{color:#9C968A;max-width:560px;font-size:1.02rem;line-height:1.6;margin:0}}
.hero .count{{margin-top:22px;font-family:'JetBrains Mono',monospace;font-size:.82rem;color:#5C564C}}

.filters{{display:flex;flex-wrap:wrap;gap:8px;margin-top:28px}}
.filter-btn{{font-family:'JetBrains Mono',monospace;font-size:.78rem;font-weight:700;letter-spacing:.03em;
  color:#9C968A;background:transparent;border:1px solid rgba(237,234,227,.18);border-radius:3px;
  padding:9px 16px;cursor:pointer;transition:color .15s,background .15s,border-color .15s}}
.filter-btn:hover{{color:#EDEAE3;border-color:rgba(237,234,227,.4)}}
.filter-btn.is-active{{color:#fff;background:#D4291C;border-color:#D4291C}}
.zone.is-hidden{{display:none}}
.card.is-hidden{{display:none}}

.zone{{padding:36px 7vw 56px;border-top:1px solid #16140f}}
.zone-head{{margin-bottom:28px}}
.zone-line{{width:24px;height:1px;background:var(--accent);display:inline-block;margin-right:10px}}
.zone-head h2{{display:inline;font-size:1.5rem;font-weight:800;color:#EDEAE3;margin:0}}
.zone-head p{{margin:10px 0 0;color:#9C968A;font-size:.95rem;max-width:520px}}

.card-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:1px;background:#17150f}}
.card{{position:relative;display:flex;align-items:center;gap:16px;background:#0A0A0A;padding:20px 18px;transition:background .15s}}
.card:has(.card-stretch-link):hover{{background:#111;cursor:pointer}}
.card-disabled{{opacity:.55}}
.card-stretch-link{{position:absolute;inset:0;z-index:1}}
.card-num{{font-family:'JetBrains Mono',monospace;font-size:.78rem;color:#5C564C;min-width:22px}}
.card-body{{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}}
.card-name{{font-weight:700;font-size:1rem;color:#EDEAE3;line-height:1.25;overflow-wrap:break-word;word-break:break-word}}
.card-tags{{font-size:.8rem;color:#9C968A}}
.card-status{{font-size:.74rem;color:var(--accent);text-transform:uppercase;letter-spacing:.04em;font-family:'JetBrains Mono',monospace}}
.badge-live{{color:#5FA86B;margin-left:6px}}
.arrow{{font-size:1.1rem;color:var(--accent);flex-shrink:0}}
.card-hook{{font-size:.84rem;color:#D4A72C;font-family:'Fraunces',serif;font-style:italic;margin-top:1px;line-height:1.35}}
.card-detail-btn{{position:relative;z-index:2;background:transparent;border:1px solid rgba(237,234,227,.18);
  color:#9C968A;border-radius:3px;width:30px;height:26px;font-size:.9rem;line-height:1;cursor:pointer;
  flex-shrink:0;transition:color .15s,border-color .15s}}
.card-detail-btn:hover{{color:#EDEAE3;border-color:rgba(237,234,227,.5)}}

/* busca */
.search-row{{position:relative;margin-top:22px;max-width:420px}}
.search-icon{{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#5C564C;pointer-events:none}}
.search-input{{width:100%;background:#120f0a;border:1px solid rgba(237,234,227,.14);border-radius:4px;
  padding:12px 14px 12px 38px;color:#EDEAE3;font-family:'Archivo',sans-serif;font-size:.92rem;outline:none;
  transition:border-color .15s}}
.search-input:focus{{border-color:rgba(212,41,28,.6)}}
.search-input::placeholder{{color:#5C564C}}
.search-empty{{display:none;text-align:center;color:#9C968A;font-size:.92rem;padding:40px 7vw;font-family:'JetBrains Mono',monospace}}
.search-empty:not(.is-hidden){{display:block}}

/* hover preview: tooltip com iframe escalado do site real, surge ao pairar/tocar o
   card — mobile usa toque longo (touchstart) em vez de hover, que não existe lá */
.card-preview-pop{{position:fixed;z-index:30;width:320px;height:210px;border-radius:6px;overflow:hidden;
  border:1px solid rgba(237,234,227,.18);background:#050504;box-shadow:0 18px 50px rgba(0,0,0,.55);
  pointer-events:none;opacity:0;transform:translateY(6px) scale(.98);transition:opacity .16s,transform .16s}}
.card-preview-pop.is-visible{{opacity:1;transform:translateY(0) scale(1)}}
.card-preview-pop iframe{{position:absolute;top:0;left:0;width:400%;height:400%;border:0;
  transform:scale(.25);transform-origin:top left;background:#fff}}
.card-preview-pop .preview-fallback{{display:flex;align-items:center;justify-content:center;height:100%;
  padding:16px;text-align:center;font-size:.8rem;color:#9C968A;font-family:'JetBrains Mono',monospace}}
.card-preview-pop .preview-loading{{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  font-size:.74rem;color:#5C564C;font-family:'JetBrains Mono',monospace;background:#050504;z-index:1;
  transition:opacity .2s}}
.card-preview-pop.is-loaded .preview-loading{{opacity:0;pointer-events:none}}
@media (hover:none){{.card-preview-pop{{display:none}}}}

/* modal de caso */
.modal-overlay{{position:fixed;inset:0;z-index:50;background:rgba(8,7,5,.78);backdrop-filter:blur(3px);
  display:flex;align-items:center;justify-content:center;padding:24px;transition:opacity .18s}}
.modal-overlay.is-hidden{{display:none}}
.modal-box{{position:relative;width:min(640px,100%);max-height:88vh;overflow:auto;background:#0d0b08;
  border:1px solid #221d15;border-radius:8px;display:flex;flex-direction:column}}
.modal-close{{position:absolute;top:14px;right:14px;z-index:2;background:rgba(10,10,10,.7);border:1px solid rgba(237,234,227,.2);
  color:#EDEAE3;width:32px;height:32px;border-radius:50%;font-size:1.1rem;cursor:pointer;line-height:1}}
.modal-close:hover{{border-color:rgba(237,234,227,.5)}}
.modal-preview{{width:100%;height:240px;background:#050504;position:relative;overflow:hidden;flex-shrink:0}}
.modal-preview iframe{{position:absolute;top:0;left:0;width:200%;height:200%;border:0;transform:scale(.5);transform-origin:top left;background:#fff}}
.modal-preview .preview-fallback{{display:flex;align-items:center;justify-content:center;height:100%;
  padding:24px;text-align:center;color:#9C968A;font-size:.88rem}}
.modal-content{{padding:26px 28px 30px;display:flex;flex-direction:column;gap:10px}}
.modal-tags{{font-size:.78rem;color:#9C968A;font-family:'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.03em}}
.modal-content h3{{margin:2px 0 0;font-size:1.5rem;font-weight:800;color:#EDEAE3}}
.modal-status{{font-size:.76rem;color:#D4291C;font-family:'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.04em}}
.modal-case{{margin-top:10px;padding-top:14px;border-top:1px solid #1c1a17}}
.modal-case-label{{display:block;font-size:.7rem;color:#5C564C;font-family:'JetBrains Mono',monospace;
  letter-spacing:.06em;margin-bottom:6px}}
.modal-case p{{margin:0;font-family:'Fraunces',serif;font-style:italic;font-size:1.1rem;color:#D4A72C;line-height:1.4}}
.modal-actions{{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}}

/* card-cta: "quero um sistema assim" — intercalado tabuleiro (projeto/CTA/projeto/
   CTA) na seção de entregues. Visual de convite, não de projeto: fundo com tom de
   acento, texto centralizado, sem número — pra nunca ser confundido com mais um
   item do catálogo. */
.card-cta{{justify-content:center;text-align:center;background:rgba(212,41,28,.08);
  border:1px dashed rgba(212,41,28,.4);gap:10px;transition:background .15s,border-color .15s}}
.card-cta:hover{{background:rgba(212,41,28,.16);border-color:rgba(212,41,28,.7)}}
.card-cta-plus{{font-family:'Fraunces',serif;font-size:1.3rem;color:#D4291C;line-height:1}}
.card-cta-text{{font-family:'JetBrains Mono',monospace;font-size:.82rem;font-weight:700;
  color:#D4291C;letter-spacing:.02em;text-transform:uppercase}}
.arrow.soon{{font-size:.68rem;font-family:'JetBrains Mono',monospace;color:#5C564C;text-transform:uppercase;letter-spacing:.04em}}

.foot{{padding:48px 7vw 64px;border-top:1px solid #16140f;display:flex;flex-wrap:wrap;gap:20px;
  align-items:center;justify-content:space-between}}
.foot p{{color:#9C968A;font-size:.95rem;margin:0}}
.foot-actions{{display:flex;gap:12px;flex-wrap:wrap}}
.btn{{display:inline-flex;align-items:center;gap:8px;background:#D4291C;color:#fff;padding:13px 22px;
  border-radius:3px;font-size:.9rem;font-weight:700}}
.btn:hover{{background:#FF4631}}
.btn-ghost{{background:transparent;border:1px solid rgba(212,41,28,.55);color:#EDEAE3}}
.btn-ghost:hover{{background:rgba(212,41,28,.12)}}

@media (max-width:640px){{
  .topnav,.hero,.zone,.foot{{padding-left:6vw;padding-right:6vw}}
  .card-grid{{grid-template-columns:1fr}}
}}
</style>
</head>
<body>
  <nav class="topnav">
    <span class="brand"><span class="mark"></span>VOLTRUM</span>
    <div class="nav-right">
      <div class="lang-switch" role="group" aria-label="Idioma / Language / Idioma">
        <button type="button" data-lang="pt">PT</button>
        <button type="button" data-lang="en">EN</button>
        <button type="button" data-lang="es">ES</button>
      </div>
      <a class="back" href="./" data-i18n="backHome"></a>
    </div>
  </nav>

  <header class="hero">
    <div class="kicker"><span class="kicker-line"></span><span data-i18n="kicker"></span></div>
    <h1><span data-i18n="h1Before"></span><em data-i18n="h1Em"></em><span data-i18n="h1After"></span></h1>
    <p data-i18n="lede"></p>
    <div class="count">{len(projects)} <span data-i18n="systemsCataloged"></span></div>
    <div class="search-row">
      <svg class="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.4"/>
        <path d="M11.3 11.3L14.5 14.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      </svg>
      <input type="text" id="searchInput" class="search-input" data-i18n-attr-placeholder="searchPlaceholder" autocomplete="off">
    </div>
    <div class="filters" role="group" aria-label="Filtrar por categoria">
      <button type="button" class="filter-btn is-active" data-filter="all" data-i18n="filterAll"></button>
      <button type="button" class="filter-btn" data-filter="entregue" data-i18n="filterLive"></button>
      <button type="button" class="filter-btn" data-filter="produto" data-i18n="filterProduct"></button>
      <button type="button" class="filter-btn" data-filter="experimento" data-i18n="filterExperiment"></button>
    </div>
  </header>

  {sections}

  <p id="searchEmptyMsg" class="search-empty is-hidden" data-i18n="searchEmpty"></p>

  <div id="caseModal" class="modal-overlay is-hidden" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal-box">
      <button type="button" class="modal-close" id="modalCloseBtn" data-i18n-attr-aria-label="modalClose">×</button>
      <div class="modal-preview" id="modalPreview"></div>
      <div class="modal-content">
        <span class="modal-tags" id="modalTags"></span>
        <h3 id="modalName"></h3>
        <span class="modal-status" id="modalStatus"></span>
        <div class="modal-case">
          <span class="modal-case-label" data-i18n="modalCaseLabel"></span>
          <p id="modalHook"></p>
        </div>
        <div class="modal-actions">
          <a id="modalDemoLink" class="btn" href="#" target="_blank" rel="noopener" data-i18n="modalOpenDemo"></a>
          <a id="modalWantLink" class="btn btn-ghost" href="#" target="_blank" rel="noopener" data-i18n="modalWantOne"></a>
        </div>
      </div>
    </div>
  </div>

  <footer class="foot">
    <p data-i18n="footQuestion"></p>
    <div class="foot-actions">
      <a class="btn" id="ctaWhatsapp" href="{WHATSAPP_URL}" target="_blank" rel="noopener" data-i18n="ctaWhatsapp"></a>
      <a class="btn" id="ctaEmail" href="mailto:{EMAIL}" data-i18n="ctaEmail" style="display:none"></a>
      {profile_btn}
    </div>
  </footer>

  <script>
    // Tracking de cliques (mesma lógica/tabela do app/src/lib/tracking.js) —
    // trabalhos.html é gerado fora do bundle React, então replica aqui em vanilla.
    var TRACK_URL = 'https://edyrygddplqdgcbvhsfj.supabase.co/rest/v1/vitrine_click_events';
    var TRACK_KEY = 'sb_publishable_RXOhab9W0uRZEYXPF8NEnw_-VZh12Mp';
    var OWNER_FLAG_KEY = 'voltrum_owner_mode';
    var OWNER_TOKEN_HASH = '73099dd5521c6894479e7d6dbbee07c6aa2b6f6bdc15d2ad86a30782622e45e7';

    function sha256Hex(text) {{
      var enc = new TextEncoder().encode(text);
      return crypto.subtle.digest('SHA-256', enc).then(function (buf) {{
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {{ return b.toString(16).padStart(2, '0'); }}).join('');
      }});
    }}

    function initOwnerModeFromUrl() {{
      try {{
        var params = new URLSearchParams(window.location.search);
        var token = params.get('voltrum_owner');
        if (!token) return;
        sha256Hex(token).then(function (hash) {{
          if (hash === OWNER_TOKEN_HASH) {{ try {{ localStorage.setItem(OWNER_FLAG_KEY, '1'); }} catch (e) {{}} }}
          params.delete('voltrum_owner');
          var clean = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
          window.history.replaceState({{}}, '', clean);
        }});
      }} catch (e) {{}}
    }}

    function isOwnerMode() {{
      try {{ return localStorage.getItem(OWNER_FLAG_KEY) === '1'; }} catch (e) {{ return false; }}
    }}

    function trackEvent(opts) {{
      if (isOwnerMode()) return;
      try {{
        fetch(TRACK_URL, {{
          method: 'POST',
          headers: {{ 'Content-Type': 'application/json', apikey: TRACK_KEY, Authorization: 'Bearer ' + TRACK_KEY, Prefer: 'return=minimal' }},
          keepalive: true,
          body: JSON.stringify({{
            event_type: opts.eventType, project_name: opts.projectName || null,
            project_category: opts.projectCategory || null, page: 'trabalhos',
            lang: document.documentElement.lang || null, referrer: document.referrer || null,
            user_agent: navigator.userAgent,
          }}),
        }}).catch(function () {{}});
      }} catch (e) {{}}
    }}

    initOwnerModeFromUrl();

    // i18n embutido: página estática (sem build por idioma), troca no cliente.
    // Mesma lógica de detecção/persistência do app React (localStorage +
    // navigator.language), pra manter o idioma coerente entre home e trabalhos.html.
    var I18N = {i18n_json};
    var LANGS = ['pt', 'en', 'es'];
    var STORAGE_KEY = 'voltrum-lang';

    function detectLang() {{
      try {{
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved && LANGS.indexOf(saved) > -1) return saved;
      }} catch (e) {{}}
      var nav = (navigator.language || 'pt').toLowerCase();
      if (nav.indexOf('es') === 0) return 'es';
      if (nav.indexOf('pt') === 0) return 'pt';
      return 'en';
    }}

    function applyLang(lang) {{
      document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
      document.querySelectorAll('[data-i18n]').forEach(function (el) {{
        var key = el.getAttribute('data-i18n');
        var entry = I18N[key];
        if (entry) el.textContent = entry[lang] || entry.pt;
      }});
      document.querySelectorAll('[data-i18n-attr-content]').forEach(function (el) {{
        var key = el.getAttribute('data-i18n-attr-content');
        var entry = I18N[key];
        if (entry) el.setAttribute('content', entry[lang] || entry.pt);
      }});
      document.querySelectorAll('[data-i18n-attr-placeholder]').forEach(function (el) {{
        var key = el.getAttribute('data-i18n-attr-placeholder');
        var entry = I18N[key];
        if (entry) el.setAttribute('placeholder', entry[lang] || entry.pt);
      }});
      document.querySelectorAll('[data-i18n-attr-aria-label]').forEach(function (el) {{
        var key = el.getAttribute('data-i18n-attr-aria-label');
        var entry = I18N[key];
        if (entry) el.setAttribute('aria-label', entry[lang] || entry.pt);
      }});
      document.querySelectorAll('[data-i18n-status]').forEach(function (el) {{
        var entry = JSON.parse(el.getAttribute('data-i18n-status'));
        el.textContent = entry[lang] || entry.pt;
      }});
      document.querySelectorAll('.lang-switch button').forEach(function (btn) {{
        btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
      }});

      // CTA de contato: WhatsApp em PT (público local), e-mail + (quando configurado)
      // link de perfil freelance em EN/ES — mesma lógica do app React (Overlay.jsx)
      var isPt = lang === 'pt';
      var waBtn = document.getElementById('ctaWhatsapp');
      var emailBtn = document.getElementById('ctaEmail');
      var profileBtn = document.getElementById('ctaProfile');
      if (waBtn) waBtn.style.display = isPt ? 'inline-flex' : 'none';
      if (emailBtn) emailBtn.style.display = isPt ? 'none' : 'inline-flex';
      if (profileBtn) {{
        var hasProfileUrl = profileBtn.getAttribute('href') && profileBtn.getAttribute('href') !== '#';
        profileBtn.style.display = (!isPt && hasProfileUrl) ? 'inline-flex' : 'none';
      }}

      try {{ localStorage.setItem(STORAGE_KEY, lang); }} catch (e) {{}}
    }}

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {{
      btn.addEventListener('click', function () {{ applyLang(btn.getAttribute('data-lang')); }});
    }});

    applyLang(detectLang());

    // Filtro por categoria + busca: os dois atuam juntos sobre o mesmo conjunto de
    // cards — um card só aparece se bater no filtro de categoria E no termo de
    // busca (se houver termo). CTAs ("quero um sistema assim") somem durante a
    // busca pra não poluir resultado, mas voltam quando o campo esvazia.
    var currentFilter = 'all';
    var currentQuery = '';
    var allCards = Array.prototype.slice.call(document.querySelectorAll('.card[data-search]'));
    var searchEmptyMsg = document.getElementById('searchEmptyMsg');

    function applyFilters() {{
      var visibleCount = 0;
      document.querySelectorAll('.zone').forEach(function (zone) {{
        var zoneCat = zone.getAttribute('data-zone');
        var zoneCatMatches = currentFilter === 'all' || zoneCat === currentFilter;
        var zoneHasVisible = false;

        zone.querySelectorAll('.card[data-search]').forEach(function (card) {{
          var searchMatch = !currentQuery || card.getAttribute('data-search').indexOf(currentQuery) > -1;
          var show = zoneCatMatches && searchMatch;
          card.classList.toggle('is-hidden', !show);
          if (show) {{ zoneHasVisible = true; visibleCount++; }}
        }});
        zone.querySelectorAll('.card-cta').forEach(function (cta) {{
          // CTA intercalado some durante busca ativa (não é resultado de busca,
          // é convite) e respeita o filtro de categoria normalmente
          cta.classList.toggle('is-hidden', !zoneCatMatches || !!currentQuery);
        }});

        zone.classList.toggle('is-hidden', !zoneCatMatches || (!!currentQuery && !zoneHasVisible));
      }});
      searchEmptyMsg.classList.toggle('is-hidden', !(currentQuery && visibleCount === 0));
    }}

    document.querySelectorAll('.filter-btn').forEach(function (btn) {{
      btn.addEventListener('click', function () {{
        currentFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach(function (b) {{
          b.classList.toggle('is-active', b === btn);
        }});
        applyFilters();
      }});
    }});

    var searchInput = document.getElementById('searchInput');
    var searchDebounce;
    searchInput.addEventListener('input', function () {{
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(function () {{
        currentQuery = searchInput.value.trim().toLowerCase();
        applyFilters();
      }}, 80);
    }});

    // Hover preview: ao pairar (desktop) ou tocar-e-segurar (mobile, via long-press
    // simulado com delay curto) num card com link, mostra um iframe escalado do
    // site real — sem bloquear a navegação normal do stretch-link.
    var previewPop = document.createElement('div');
    previewPop.className = 'card-preview-pop';
    document.body.appendChild(previewPop);
    var previewTimer, activePreviewHref = null;

    function positionPreview(card) {{
      var rect = card.getBoundingClientRect();
      var popW = 320, popH = 210, margin = 10;
      var left = Math.min(Math.max(rect.left, margin), window.innerWidth - popW - margin);
      var top = rect.bottom + margin;
      if (top + popH > window.innerHeight - margin) top = rect.top - popH - margin;
      previewPop.style.left = left + 'px';
      previewPop.style.top = Math.max(top, margin) + 'px';
    }}

    function showPreview(card) {{
      var data = JSON.parse(card.getAttribute('data-card'));
      if (activePreviewHref === data.href) {{ positionPreview(card); previewPop.classList.add('is-visible'); return; }}
      activePreviewHref = data.href;
      previewPop.classList.remove('is-loaded');
      var isHttp = data.href && data.href.indexOf('http') === 0 || (data.href && data.href.indexOf('./') === 0);
      if (data.href && isHttp) {{
        previewPop.innerHTML = '<div class="preview-loading" data-i18n="previewLoading"></div><iframe src="' + data.href + '" loading="lazy"></iframe>';
        var loadingEl = previewPop.querySelector('.preview-loading');
        var entry = I18N['previewLoading'];
        if (loadingEl && entry) loadingEl.textContent = entry[document.documentElement.lang.slice(0,2)] || entry.pt;
        var frame = previewPop.querySelector('iframe');
        frame.addEventListener('load', function () {{ previewPop.classList.add('is-loaded'); }});
      }} else {{
        var entry = I18N['modalPreviewUnavailable'];
        var lang = document.documentElement.lang.slice(0, 2);
        previewPop.innerHTML = '<div class="preview-fallback">' + ((entry && (entry[lang] || entry.pt)) || '') + '</div>';
        previewPop.classList.add('is-loaded');
      }}
      positionPreview(card);
      previewPop.classList.add('is-visible');
    }}

    function hidePreview() {{
      previewPop.classList.remove('is-visible');
      activePreviewHref = null;
    }}

    allCards.forEach(function (card) {{
      card.addEventListener('mouseenter', function () {{
        clearTimeout(previewTimer);
        previewTimer = setTimeout(function () {{ showPreview(card); }}, 220);
      }});
      card.addEventListener('mouseleave', function () {{
        clearTimeout(previewTimer);
        hidePreview();
      }});
    }});
    window.addEventListener('scroll', hidePreview, {{ passive: true }});

    // Modal de caso: abre ao clicar no botão "···" de qualquer card (inclusive os
    // sem link ainda, pra mostrar o hook mesmo sem demo pronta)
    var modal = document.getElementById('caseModal');
    var modalPreview = document.getElementById('modalPreview');
    var modalTags = document.getElementById('modalTags');
    var modalName = document.getElementById('modalName');
    var modalStatus = document.getElementById('modalStatus');
    var modalHook = document.getElementById('modalHook');
    var modalDemoLink = document.getElementById('modalDemoLink');
    var modalWantLink = document.getElementById('modalWantLink');

    function openModal(card) {{
      var data = JSON.parse(card.getAttribute('data-card'));
      var lang = document.documentElement.lang.slice(0, 2);
      modalTags.textContent = data.tags || '';
      modalName.textContent = data.name;
      modalStatus.textContent = (data.status && (data.status[lang] || data.status.pt)) || '';
      modalHook.textContent = data.hook || '';

      if (data.href) {{
        modalPreview.innerHTML = '<iframe src="' + data.href + '" loading="lazy"></iframe>';
        modalDemoLink.href = data.href;
        modalDemoLink.style.display = 'inline-flex';
      }} else {{
        var entry = I18N['modalPreviewUnavailable'];
        modalPreview.innerHTML = '<div class="preview-fallback">' + ((entry && (entry[lang] || entry.pt)) || '') + '</div>';
        modalDemoLink.style.display = 'none';
      }}
      var waMsg = encodeURIComponent('Quero conversar com a Voltrum. Vi o projeto "' + data.name + '" e quero algo parecido.');
      modalWantLink.href = '{WHATSAPP_URL.split('?')[0]}?text=' + waMsg;

      modal.classList.remove('is-hidden');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }}

    function closeModal() {{
      modal.classList.add('is-hidden');
      modal.setAttribute('aria-hidden', 'true');
      modalPreview.innerHTML = '';
      document.body.style.overflow = '';
    }}

    allCards.forEach(function (card) {{
      var btn = card.querySelector('.card-detail-btn');
      if (btn) {{
        btn.addEventListener('click', function (e) {{
          e.preventDefault();
          e.stopPropagation();
          hidePreview();
          openModal(card);
        }});
      }}
    }});
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {{ if (e.target === modal) closeModal(); }});
    document.addEventListener('keydown', function (e) {{ if (e.key === 'Escape') closeModal(); }});

    // tracking: clique no card (abre demo real), abertura do modal, CTA de
    // WhatsApp (tanto o intercalado "quero um sistema assim" quanto os 2 do modal)
    allCards.forEach(function (card) {{
      var stretchLink = card.querySelector('.card-stretch-link');
      if (stretchLink) {{
        stretchLink.addEventListener('click', function () {{
          var data = JSON.parse(card.getAttribute('data-card'));
          trackEvent({{ eventType: 'card_click', projectName: data.name, projectCategory: card.getAttribute('data-cat') }});
        }});
      }}
      var detailBtn = card.querySelector('.card-detail-btn');
      if (detailBtn) {{
        detailBtn.addEventListener('click', function () {{
          var data = JSON.parse(card.getAttribute('data-card'));
          trackEvent({{ eventType: 'detail_modal', projectName: data.name, projectCategory: card.getAttribute('data-cat') }});
        }});
      }}
    }});
    document.querySelectorAll('.card-cta').forEach(function (cta) {{
      cta.addEventListener('click', function () {{ trackEvent({{ eventType: 'whatsapp_cta', projectName: 'quero_um_sistema_assim' }}); }});
    }});
    var footWaBtn = document.getElementById('ctaWhatsapp');
    if (footWaBtn) footWaBtn.addEventListener('click', function () {{ trackEvent({{ eventType: 'whatsapp_cta', projectName: 'rodape_trabalhos' }}); }});
    var footEmailBtn = document.getElementById('ctaEmail');
    if (footEmailBtn) footEmailBtn.addEventListener('click', function () {{ trackEvent({{ eventType: 'whatsapp_cta', projectName: 'rodape_email_trabalhos' }}); }});
    modalDemoLink.addEventListener('click', function () {{
      trackEvent({{ eventType: 'card_click', projectName: modalName.textContent, projectCategory: 'via_modal' }});
    }});
    modalWantLink.addEventListener('click', function () {{
      trackEvent({{ eventType: 'whatsapp_cta', projectName: modalName.textContent, projectCategory: 'via_modal' }});
    }});

    applyFilters();
  </script>
</body>
</html>
"""

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"wrote {OUT_PATH} ({len(projects)} projects)")


if __name__ == "__main__":
    main()
