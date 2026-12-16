U="https://habbid999.github.io/djed-engenharia"
r=["","pmoc","laudo-nr-13","laudo-nr-12","icamento-nr-11","responsavel-tecnico","projetos-art","orcamento","guias","guias/precisa-de-pmoc","guias/checklist-nr-13","trabalhe-conosco","privacidade","projetos-mecanicos","qualidade-do-ar","projeto-climatizacao-exaustao","plh-nr-13","linha-de-vida-nr-35","pericias","analise-de-falhas","projeto-maquinas-dispositivos","redes-ar-comprimido-utilidades","modelagem-3d-as-built"]
open("dist/sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+"".join(f"<url><loc>{U}/{x}{'/' if x else ''}</loc></url>" for x in r)+"</urlset>")
open("dist/robots.txt","w").write(f"User-agent: *\nAllow: /\nSitemap: {U}/sitemap.xml\n")
