#!/usr/bin/env python3
"""Gera trabalhos.html a partir de app/src/data/projects.json (fonte única da verdade).
Página estática, sem dependência do bundle React — serve como navegação alternativa
caso a cena 3D não carregue para o visitante."""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS_PATH = os.path.join(ROOT, "app", "src", "data", "projects.json")
OUT_PATH = os.path.join(ROOT, "trabalhos.html")

CATEGORY_META = {
    "entregue": {"label": "Projetos entregues", "accent": "#5FA86B",
                 "desc": "Negócio local que virou presença digital de verdade."},
    "produto": {"label": "Ecossistema Voltrum", "accent": "#D4291C",
                "desc": "Produto próprio — ninguém pediu, eu quis construir."},
    "experimento": {"label": "Conceitos & experimentos", "accent": "#C9A227",
                    "desc": "Protótipo e material de prospecção — não é produto comercial fechado."},
}
CATEGORY_ORDER = ["entregue", "produto", "experimento"]


def card_html(p):
    href = p.get("href") or ""
    tags = p.get("tags") or ""
    status = p.get("status") or "Em planejamento"
    clickable = bool(href)
    tag = "a" if clickable else "div"
    href_attr = f' href="{href}" target="_blank" rel="noopener"' if clickable else ""
    live_badge = '<span class="badge-live">● ao vivo</span>' if p.get("live") else ""
    arrow = '<span class="arrow">↗</span>' if clickable else '<span class="arrow soon">em breve</span>'
    tags_line = f'<span class="card-tags">{tags}</span>' if tags else ""
    return f"""
        <{tag} class="card{'' if clickable else ' card-disabled'}"{href_attr}>
          <span class="card-num">{p['num']}</span>
          <span class="card-body">
            <span class="card-name">{p['name']}</span>
            {tags_line}
            <span class="card-status">{status} {live_badge}</span>
          </span>
          {arrow}
        </{tag}>"""


def section_html(cat, items):
    meta = CATEGORY_META[cat]
    cards = "\n".join(card_html(p) for p in items)
    return f"""
      <section class="zone" style="--accent:{meta['accent']}">
        <div class="zone-head">
          <span class="zone-line"></span>
          <h2>{meta['label']}</h2>
          <p>{meta['desc']}</p>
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

    html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Trabalhos — Voltrum</title>
<meta name="description" content="Todos os sistemas e sites construídos pela Voltrum — lista completa, com link direto para cada demonstração.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='46' fill='%230A0A0A'/%3E%3Ccircle cx='50' cy='50' r='14' fill='%23D4291C'/%3E%3C/svg%3E">
<style>
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=JetBrains+Mono:wght@400;500;700&display=swap');
*{{box-sizing:border-box}}
html,body{{margin:0;background:#0A0A0A;color:#EDEAE3;font-family:'Archivo',sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:inherit;text-decoration:none}}
::selection{{background:#D4291C;color:#fff}}

.topnav{{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;
  padding:20px 7vw;background:rgba(10,10,10,.88);backdrop-filter:blur(8px);border-bottom:1px solid #1c1a17}}
.brand{{font-weight:900;font-size:1.05rem;display:flex;align-items:center;gap:9px}}
.mark{{width:8px;height:8px;background:#D4291C;transform:rotate(45deg);display:inline-block}}
.back{{font-family:'JetBrains Mono',monospace;font-size:.78rem;color:#9C968A;letter-spacing:.04em}}
.back:hover{{color:#EDEAE3}}

.hero{{padding:72px 7vw 48px}}
.hero .kicker{{font-family:'JetBrains Mono',monospace;font-size:.76rem;color:#D4291C;text-transform:uppercase;
  letter-spacing:.08em;display:flex;align-items:center;gap:10px;margin-bottom:18px}}
.kicker-line{{width:24px;height:1px;background:#D4291C;display:inline-block}}
.hero h1{{font-size:clamp(2rem,5vw,3.6rem);line-height:1.02;font-weight:800;margin:0 0 14px;max-width:820px}}
.hero h1 em{{font-family:'Fraunces',serif;font-style:italic;color:#D4291C}}
.hero p{{color:#9C968A;max-width:560px;font-size:1.02rem;line-height:1.6;margin:0}}
.hero .count{{margin-top:22px;font-family:'JetBrains Mono',monospace;font-size:.82rem;color:#5C564C}}

.zone{{padding:36px 7vw 56px;border-top:1px solid #16140f}}
.zone-head{{margin-bottom:28px}}
.zone-line{{width:24px;height:1px;background:var(--accent);display:inline-block;margin-right:10px}}
.zone-head h2{{display:inline;font-size:1.5rem;font-weight:800;color:#EDEAE3;margin:0}}
.zone-head p{{margin:10px 0 0;color:#9C968A;font-size:.95rem;max-width:520px}}

.card-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:1px;background:#17150f}}
.card{{display:flex;align-items:center;gap:16px;background:#0A0A0A;padding:20px 18px;transition:background .15s;cursor:pointer}}
.card:hover{{background:#111}}
.card-disabled{{cursor:default;opacity:.55}}
.card-num{{font-family:'JetBrains Mono',monospace;font-size:.78rem;color:#5C564C;min-width:22px}}
.card-body{{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}}
.card-name{{font-weight:700;font-size:1rem;color:#EDEAE3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
.card-tags{{font-size:.8rem;color:#9C968A}}
.card-status{{font-size:.74rem;color:var(--accent);text-transform:uppercase;letter-spacing:.04em;font-family:'JetBrains Mono',monospace}}
.badge-live{{color:#5FA86B;margin-left:6px}}
.arrow{{font-size:1.1rem;color:var(--accent);flex-shrink:0}}
.arrow.soon{{font-size:.68rem;font-family:'JetBrains Mono',monospace;color:#5C564C;text-transform:uppercase;letter-spacing:.04em}}

.foot{{padding:48px 7vw 64px;border-top:1px solid #16140f;display:flex;flex-wrap:wrap;gap:20px;
  align-items:center;justify-content:space-between}}
.foot p{{color:#9C968A;font-size:.95rem;margin:0}}
.btn{{display:inline-flex;align-items:center;gap:8px;background:#D4291C;color:#fff;padding:13px 22px;
  border-radius:3px;font-size:.9rem;font-weight:700}}
.btn:hover{{background:#FF4631}}

@media (max-width:640px){{
  .topnav,.hero,.zone,.foot{{padding-left:6vw;padding-right:6vw}}
  .card-grid{{grid-template-columns:1fr}}
}}
</style>
</head>
<body>
  <nav class="topnav">
    <span class="brand"><span class="mark"></span>VOLTRUM</span>
    <a class="back" href="./">← voltar pra home</a>
  </nav>

  <header class="hero">
    <div class="kicker"><span class="kicker-line"></span>TRABALHOS</div>
    <h1>Todo sistema que eu <em>construí</em>, numa lista só.</h1>
    <p>A home é a experiência — aqui é a prova direta: clica em qualquer linha e abre a demonstração real, sem enrolação.</p>
    <div class="count">{len(projects)} sistemas catalogados</div>
  </header>

  {sections}

  <footer class="foot">
    <p>Não achou o que procurava, ou quer algo parecido pro seu negócio?</p>
    <a class="btn" href="https://wa.me/5511927390383?text=Quero%20conversar%20com%20a%20Voltrum" target="_blank" rel="noopener">Chamar no WhatsApp ↗</a>
  </footer>
</body>
</html>
"""

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"wrote {OUT_PATH} ({len(projects)} projects)")


if __name__ == "__main__":
    main()
