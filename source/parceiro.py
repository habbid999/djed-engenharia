"""Aprova, remove ou lista os parceiros do mapa (/parceiros). Não precisa de build: basta fazer commit do parceiros.json.

  python3 parceiro.py aprovar "Nome da empresa" "Campinas/SP" "Caldeiraria; Soldagem" [https://site.com.br]
  python3 parceiro.py remover "Nome da empresa"
  python3 parceiro.py listar

Só aprove quem marcou no cadastro a autorização de aparecer no mapa público.
"""
import json, pathlib, re, sys, unicodedata
AQUI = pathlib.Path(__file__).resolve().parent
ARQS = [AQUI / "public/parceiros.json", AQUI.parent / "parceiros.json"]
norm = lambda t: re.sub(r"[^a-z0-9/]", "", unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode())
lista = json.loads(ARQS[1].read_text("utf-8"))
acao, args = (sys.argv + ["listar"])[1], sys.argv[2:]
if acao == "listar":
    for p in lista: print(f"{p['nome']} | {p['cidade']}/{p['uf']} | {', '.join(p['servicos'])}")
    print(len(lista), "parceiro(s)"); sys.exit()
nome = args[0].strip()
if acao == "aprovar":
    mun = {norm(k): (k, v) for k, v in json.loads((AQUI / "municipios.json").read_text("utf-8")).items()}
    if norm(args[1]) not in mun: sys.exit(f"Cidade não encontrada: {args[1]} (use Cidade/UF)")
    local, (lat, lng) = mun[norm(args[1])]
    tipos = re.findall(r'"([^"]+)"', re.search(r"const TIPOS = \[(.*?)\];", (AQUI / "src/pages/Parceiros.tsx").read_text("utf-8"), re.S)[1])
    ok = {norm(t): t for t in tipos}; servicos = []
    for s in filter(None, (x.strip() for x in args[2].split(";"))):
        if norm(s) not in ok: sys.exit(f"Serviço fora da lista do cadastro: {s}\nOpções: {'; '.join(tipos)}")
        servicos.append(ok[norm(s)])
    if not servicos: sys.exit("Informe ao menos um serviço")
    novo = {"nome": nome, "cidade": local.rsplit("/", 1)[0], "uf": local.rsplit("/", 1)[1], "servicos": servicos, "lat": lat, "lng": lng}
    if len(args) > 3:
        if not re.match(r"https?://", args[3]): sys.exit("O site precisa começar com https://")
        novo["site"] = args[3]
    lista = [p for p in lista if norm(p["nome"]) != norm(nome)] + [novo]
elif acao == "remover":
    resto = [p for p in lista if norm(p["nome"]) != norm(nome)]
    if len(resto) == len(lista): sys.exit(f"Não achei: {nome}")
    lista = resto
else: sys.exit(__doc__)
lista.sort(key=lambda p: norm(p["nome"]))
for a in ARQS: a.write_text(json.dumps(lista, ensure_ascii=False, indent=2) + "\n", "utf-8")
print("OK:", acao, nome, "|", len(lista), "parceiro(s)")
