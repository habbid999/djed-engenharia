import os, sys, shutil, subprocess, time, tempfile
from playwright.sync_api import sync_playwright
base=sys.argv[1]  # e.g. /djed-engenharia/
routes=["/","/pmoc","/laudo-nr-13","/laudo-nr-12","/icamento-nr-11","/responsavel-tecnico","/projetos-art","/trabalhe-conosco","/parceiros","/orcamento","/privacidade","/projetos-mecanicos","/qualidade-do-ar","/projeto-climatizacao-exaustao","/plh-nr-13","/linha-de-vida-nr-35","/pericias","/analise-de-falhas","/ensaios-mecanicos","/caracterizacao-de-materiais","/selecao-de-materiais","/projeto-maquinas-dispositivos","/redes-ar-comprimido-utilidades","/modelagem-3d-as-built","/guias","/guias/precisa-de-pmoc","/guias/checklist-nr-13"]
root=tempfile.mkdtemp(); target=os.path.join(root, base.strip("/")) if base.strip("/") else root
if base.strip("/"): shutil.copytree("dist", target)
else: shutil.rmtree(root); shutil.copytree("dist", root); target=root
shell=open("dist/index.html").read()
for r in routes:
    if r!="/":
        d=os.path.join(target,r.strip("/")); os.makedirs(d,exist_ok=True); open(os.path.join(d,"index.html"),"w").write(shell)
srv=subprocess.Popen([sys.executable,"-m","http.server","4789","-d",root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    ph=open('/home/claude/ph.jpg','rb').read()
    pg.route('**/images.unsplash.com/**', lambda r: r.fulfill(status=200, content_type='image/jpeg', body=ph))
    pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, content_type='text/css', body=''))
    for r in routes:
        url=f"http://localhost:4789{base.rstrip('/')}{r}" if r!="/" else f"http://localhost:4789{base}"
        pg.goto(url, wait_until="networkidle"); pg.wait_for_selector("h1")
        html="<!doctype html>\n"+pg.evaluate("document.documentElement.outerHTML")
        out=os.path.join("dist", r.strip("/"), "index.html") if r!="/" else "dist/index.html"
        os.makedirs(os.path.dirname(out), exist_ok=True); open(out,"w").write(html)
        print(r, pg.title())
    b.close()
finally:
  srv.terminate()
open("dist/404.html","w").write(shell)
