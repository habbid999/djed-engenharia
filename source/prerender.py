"""Pré-renderiza as rotas, gera o índice da busca interna (search-index.json), o sitemap e o robots.

Uso: npm run build && python3 prerender.py /   (site na raiz de ricap.com.br)
Opcional: CHROME=/caminho/do/chrome (senão usa o Chromium do Playwright).
"""
import json, os, shutil, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

base = sys.argv[1]  # base do site: /
U = "https://ricap.com.br"
ROUTES = ["/", "/pmoc", "/laudo-nr-13", "/laudo-nr-12", "/icamento-nr-11", "/responsavel-tecnico", "/projetos-art", "/orcamento", "/pmoc-gratis",
          "/guias", "/guias/precisa-de-pmoc", "/guias/qualidade-do-ar-interior", "/guias/ventilacao-e-exaustao", "/guias/checklist-nr-13",
          "/guias/o-que-e-art", "/guias/avcb-e-incendio", "/guias/normas-e-legislacao", "/guias/glossario",
          "/trabalhe-conosco", "/parceiros", "/parceiros/cadastro", "/privacidade", "/engenharia-industrial", "/consultoria-gestao-manutencao", "/qualidade-do-ar", "/projeto-climatizacao-exaustao",
          "/plh-nr-13", "/linha-de-vida-nr-35", "/pericias", "/analise-de-falhas", "/ensaios-mecanicos", "/caracterizacao-de-materiais",
          "/selecao-de-materiais", "/projeto-maquinas-dispositivos", "/redes-ar-comprimido-utilidades", "/modelagem-3d-as-built"]
NO_INDEX = {"/privacidade", "/guias"}

# Extrai do <main> renderizado: a página inteira e cada bloco marcado com data-sx (seções de guia, termos, normas).
EXTRACT = r"""(route) => {
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const text = (el) => { const c = el.cloneNode(true); c.querySelectorAll('svg, .sx-skip, dt, h2').forEach((e) => e.remove()); c.querySelectorAll('*').forEach((e) => e.append(' ')); return clean(c.textContent); };
  const main = document.querySelector('main');
  const h1 = clean(main.querySelector('h1')?.innerText);
  const desc = document.querySelector('meta[name=description]')?.content || '';
  const kind = route === '/' ? 'Página' : route.startsWith('/guias') ? 'Guia' : ['/orcamento','/pmoc-gratis','/trabalhe-conosco','/parceiros'].includes(route) ? 'Página' : 'Serviço';
  const docs = [];
  const skip = main.cloneNode(true);
  skip.querySelectorAll('[data-sx], nav, button, script, style, .sr-only, h1').forEach((e) => e.remove());
  docs.push({ title: h1, url: route === '/' ? '/' : route + '/', kind, page: '', kw: desc, text: clean(desc + ' ' + text(skip)).slice(0, 2500) });
  main.querySelectorAll('[data-sx]').forEach((el) => {
    const t = el.getAttribute('data-sx');
    docs.push({ title: t, url: route + '/#' + el.id, kind: el.getAttribute('data-sx-kind') || kind, page: h1, text: text(el).slice(0, 1500) });
  });
  return docs;
}"""

root = tempfile.mkdtemp()
target = os.path.join(root, base.strip("/"))
shutil.copytree("dist", target, dirs_exist_ok=True)
shell = open("dist/index.html").read()
for r in ROUTES:
    if r != "/":
        d = os.path.join(target, r.strip("/")); os.makedirs(d, exist_ok=True); open(os.path.join(d, "index.html"), "w").write(shell)
srv = subprocess.Popen([sys.executable, "-m", "http.server", "4789", "-d", root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
index = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
        pg = b.new_page()
        pg.route("**/images.unsplash.com/**", lambda r: r.fulfill(status=200, content_type="image/jpeg", body=b""))
        pg.route("**/fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=""))
        for r in ROUTES:
            url = f"http://localhost:4789{base.rstrip('/')}{r}" if r != "/" else f"http://localhost:4789{base}"
            pg.goto(url, wait_until="networkidle"); pg.wait_for_selector("h1")
            html = "<!doctype html>\n" + pg.evaluate("document.documentElement.outerHTML")
            out = os.path.join("dist", r.strip("/"), "index.html") if r != "/" else "dist/index.html"
            os.makedirs(os.path.dirname(out), exist_ok=True); open(out, "w").write(html)
            if r not in NO_INDEX:
                index += pg.evaluate(EXTRACT, r)
            print(r, pg.title())
        b.close()
finally:
    srv.terminate()

for i, d in enumerate(index):
    d["id"] = i
json.dump(index, open("dist/search-index.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("search-index:", len(index), "docs")
open("dist/404.html", "w").write(shell)
open("dist/sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + "".join(f"<url><loc>{U}{r if r == '/' else r + '/'}</loc></url>" for r in ROUTES) + "</urlset>")
open("dist/robots.txt", "w").write(f"User-agent: *\nAllow: /\nSitemap: {U}/sitemap.xml\n")
