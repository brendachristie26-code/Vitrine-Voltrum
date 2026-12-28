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
    status_json = json.dumps(status_i18n_json(p.get("status")), ensure_ascii=False)
    clickable = bool(href)
    live_badge = '<span class="badge-live" data-i18n="liveBadge"></span>' if p.get("live") else ""
    arrow = '<span class="arrow">↗</span>' if clickable else '<span class="arrow soon" data-i18n="comingSoon"></span>'
    tags_line = f'<span class="card-tags">{tags}</span>' if tags else ""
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
    return f"""
        <div class="card{'' if clickable else ' card-disabled'}" data-cat="{cat}">
          {main_link}
          <span class="card-num">{p['num']}</span>
          <span class="card-body">
            <span class="card-name">{p['name']}</span>
            {tags_line}
            <span class="card-status" data-i18n-status='{status_json}'></span>{live_badge}
          </span>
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
        <a class="card card-cta" href="{wa_href}" target="_blank" rel="noopener">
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
    <div class="filters" role="group" aria-label="Filtrar por categoria">
      <button type="button" class="filter-btn is-active" data-filter="all" data-i18n="filterAll"></button>
      <button type="button" class="filter-btn" data-filter="entregue" data-i18n="filterLive"></button>
      <button type="button" class="filter-btn" data-filter="produto" data-i18n="filterProduct"></button>
      <button type="button" class="filter-btn" data-filter="experimento" data-i18n="filterExperiment"></button>
    </div>
  </header>

  {sections}

  <footer class="foot">
    <p data-i18n="footQuestion"></p>
    <div class="foot-actions">
      <a class="btn" id="ctaWhatsapp" href="{WHATSAPP_URL}" target="_blank" rel="noopener" data-i18n="ctaWhatsapp"></a>
      <a class="btn" id="ctaEmail" href="mailto:{EMAIL}" data-i18n="ctaEmail" style="display:none"></a>
      {profile_btn}
    </div>
  </footer>

  <script>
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

    // Filtro por categoria: sem reload, esconde seções/cards que não batem —
    // útil já com esse volume de itens catalogados, cresce junto com o catálogo.
    document.querySelectorAll('.filter-btn').forEach(function (btn) {{
      btn.addEventListener('click', function () {{
        var filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach(function (b) {{
          b.classList.toggle('is-active', b === btn);
        }});
        document.querySelectorAll('.zone').forEach(function (zone) {{
          var match = filter === 'all' || zone.getAttribute('data-zone') === filter;
          zone.classList.toggle('is-hidden', !match);
        }});
      }});
    }});
  </script>
</body>
</html>
"""

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"wrote {OUT_PATH} ({len(projects)} projects)")


if __name__ == "__main__":
    main()
