import subprocess,sys,time,os,shutil,tempfile
from playwright.sync_api import sync_playwright
root=tempfile.mkdtemp(); shutil.copytree("dist",os.path.join(root,"djed-engenharia"))
srv=subprocess.Popen([sys.executable,"-m","http.server","4790","-d",root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={"width":1280,"height":800}); pg.goto("http://localhost:4790/djed-engenharia/"); pg.wait_for_timeout(800); pg.screenshot(path="/home/claude/site-desktop.png")
    pg.goto("http://localhost:4790/djed-engenharia/pmoc/"); pg.wait_for_timeout(800); pg.screenshot(path="/home/claude/site-pmoc.png", full_page=False)
    m=b.new_page(viewport={"width":390,"height":844},device_scale_factor=2); m.goto("http://localhost:4790/djed-engenharia/"); m.wait_for_timeout(800); m.screenshot(path="/home/claude/site-mobile.png")
    errs=[]; t=b.new_page(); t.on("pageerror",lambda e: errs.append(str(e))); t.goto("http://localhost:4790/djed-engenharia/laudo-nr-13/"); t.wait_for_timeout(800); print("errors",errs)
    b.close()
srv.terminate()
