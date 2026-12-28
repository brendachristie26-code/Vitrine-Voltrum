#!/usr/bin/env python3
"""Injeta o snippet anti-cópia casual (scripts/snippets/no-copy.html) em todo
index.html dentro de projetos/ — pedido da Christie: "quando abrir o site (as
demos), eu não quero que o HTML fique exposto pra ninguém copiar".

Importante (documentado também no próprio snippet): isso NÃO é proteção real
contra alguém que sabe o que tá fazendo (view-source:, DevTools já aberto antes
de navegar, curl na URL) — HTML de site público sempre chega no navegador de
quem acessa. O que isso faz é desabilitar botão direito / F12 / Ctrl+U / seleção
de texto, afastando o acesso casual.

Idempotente: se o marcador <!-- voltrum:no-copy --> já existe no arquivo, pula
(permite rodar de novo sem duplicar, e re-rodar depois de editar o snippet
primeiro remove a versão antiga)."""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJETOS_DIR = os.path.join(ROOT, "projetos")
SNIPPET_PATH = os.path.join(ROOT, "scripts", "snippets", "no-copy.html")

MARKER_START = "<!-- voltrum:no-copy -->"
MARKER_END = "<!-- /voltrum:no-copy -->"


def strip_existing(html):
    """Remove uma injeção anterior (entre os marcadores), se existir."""
    start = html.find(MARKER_START)
    end = html.find(MARKER_END)
    if start == -1 or end == -1:
        return html
    end += len(MARKER_END)
    return html[:start] + html[end:]


def inject(html, snippet):
    html = strip_existing(html)
    if "</body>" in html:
        idx = html.rindex("</body>")
        return html[:idx] + snippet + "\n" + html[idx:]
    # sem </body> (arquivo incompleto/estranho) — anexa no final como fallback
    return html + "\n" + snippet


def main():
    with open(SNIPPET_PATH, encoding="utf-8") as f:
        snippet = f.read().rstrip("\n")

    count = 0
    for name in sorted(os.listdir(PROJETOS_DIR)):
        path = os.path.join(PROJETOS_DIR, name, "index.html")
        if not os.path.isfile(path):
            continue
        with open(path, encoding="utf-8") as f:
            html = f.read()
        new_html = inject(html, snippet)
        if new_html != html:
            with open(path, "w", encoding="utf-8") as f:
                f.write(new_html)
            count += 1

    print(f"injected into {count} project(s)")


if __name__ == "__main__":
    main()
