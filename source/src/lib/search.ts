// Busca interna do site: índice gerado no build (search-index.json) + MiniSearch no navegador.
// Tolera erro de digitação (fuzzy), busca por prefixo, ignora acentos e expande sinônimos comuns.
import type MiniSearchType from "minisearch";

export interface SearchDoc { id: number; title: string; url: string; kind: string; page: string; text: string; kw?: string }
export interface SearchHit { doc: SearchDoc; score: number; terms: string[] }

const STOP = new Set("a o e os as de da do das dos em no na nos nas um uma para por com que se ao aos sem sobre como qual quais meu minha preciso".split(" "));

export const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Separa letras de números ("nr13" → "nr 13") e quebra em palavras. */
export function tokenize(s: string): string[] {
  return norm(s).replace(/([a-z])(\d)/g, "$1 $2").replace(/(\d)([a-z])/g, "$1 $2").split(/[^a-z0-9]+/).filter(Boolean);
}

/** Termos que o cliente digita e como o site chama o assunto. */
const SYN: Record<string, string[]> = {
  ar: ["climatizacao"], condicionado: ["climatizacao", "pmoc"], split: ["climatizacao", "pmoc"], climatizador: ["climatizacao"],
  refrigeracao: ["climatizacao"], manutencao: ["pmoc"], fungo: ["qualidade", "microbiologica"], fungos: ["qualidade", "microbiologica"],
  mofo: ["qualidade", "fungos"], co2: ["qualidade", "renovacao"], caldeira: ["nr", "13"], caldeiras: ["nr", "13"], compressor: ["nr", "13", "vaso"],
  compressores: ["nr", "13", "vaso"], autoclave: ["nr", "13", "vaso"], reservatorio: ["vaso", "pressao"], pulmao: ["vaso", "pressao"],
  bombeiro: ["avcb", "incendio"], bombeiros: ["avcb", "incendio"], incendio: ["avcb"], alvara: ["avcb", "licenca"], hidrante: ["incendio"],
  anotacao: ["art"], crea: ["art", "responsavel"], confea: ["art"], assinatura: ["art", "responsavel"], engenheiro: ["responsavel", "art"],
  coifa: ["exaustao", "cozinha"], cozinha: ["exaustao", "coifa"], restaurante: ["exaustao", "pmoc"], exaustor: ["exaustao"],
  multa: ["fiscalizacao", "penalidade"], multas: ["fiscalizacao", "penalidade"], fiscal: ["fiscalizacao"], vigilancia: ["sanitaria", "fiscalizacao"],
  lei: ["legislacao", "norma"], norma: ["nbr", "legislacao"], prazo: ["periodicidade", "inspecao"], validade: ["periodicidade"],
  maquina: ["nr", "12"], maquinas: ["nr", "12"], munck: ["icamento", "nr", "11"], guindaste: ["icamento"], altura: ["nr", "35", "ancoragem"],
  laudo: ["inspecao", "parecer"], pericia: ["pericias", "laudo"], btu: ["tr", "capacidade"], tr: ["btu", "capacidade"],
};

let engine: Promise<{ ms: MiniSearchType<SearchDoc>; docs: SearchDoc[] }> | null = null;

/** Carrega o índice e a biblioteca só na primeira busca. */
export function loadSearch() {
  if (!engine) engine = (async () => {
    const [{ default: MiniSearch }, res] = await Promise.all([
      import("minisearch"),
      fetch(`${import.meta.env.BASE_URL}search-index.json`),
    ]);
    const docs = (await res.json()) as SearchDoc[];
    const ms = new MiniSearch<SearchDoc>({
      fields: ["title", "kw", "page", "text"],
      storeFields: [],
      tokenize,
      processTerm: (t) => (STOP.has(t) ? null : t),
      searchOptions: { boost: { title: 4, kw: 3, page: 1.5 }, prefix: (t) => t.length > 2, fuzzy: (t) => (t.length > 4 ? 0.25 : t.length > 3 ? 1 : false) },
    });
    ms.addAll(docs);
    return { ms, docs };
  })().catch((e) => { engine = null; throw e; });
  return engine;
}

export async function search(q: string, limit = 12): Promise<SearchHit[]> {
  const toks = tokenize(q).filter((t) => !STOP.has(t));
  if (!toks.length) return [];
  const { ms, docs } = await loadSearch();
  const byId = new Map<number, SearchHit>();
  for (const r of ms.search(toks.join(" "), { combineWith: "OR" })) {
    byId.set(r.id as number, { doc: docs[r.id as number], score: r.score * (r.queryTerms.length >= toks.length ? 1.6 : 1), terms: r.terms });
  }
  const extra = [...new Set(toks.flatMap((t) => SYN[t] ?? []))].filter((t) => !toks.includes(t));
  if (extra.length) for (const r of ms.search(extra.join(" "), { combineWith: "OR", fuzzy: false, prefix: true })) {
    const h = byId.get(r.id as number);
    if (h) h.score += r.score * 0.35;
    else byId.set(r.id as number, { doc: docs[r.id as number], score: r.score * 0.35, terms: r.terms });
  }
  return [...byId.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Trecho do texto em volta do primeiro termo encontrado. */
export function snippet(text: string, terms: string[], len = 170): string {
  const n = norm(text);
  let at = -1;
  for (const t of terms) { const i = n.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; }
  if (at < 0) return text.slice(0, len) + (text.length > len ? "…" : "");
  const start = Math.max(0, at - 50);
  return (start ? "…" : "") + text.slice(start, start + len).trim() + (start + len < text.length ? "…" : "");
}

/** Divide o texto em partes, marcando as que batem com os termos (para <mark>). */
export function highlight(text: string, terms: string[]): { t: string; m: boolean }[] {
  if (!terms.length) return [{ t: text, m: false }];
  const n = norm(text);
  const marks: [number, number][] = [];
  for (const term of terms) {
    if (term.length < 2) continue;
    let i = n.indexOf(term);
    while (i >= 0) { marks.push([i, i + term.length]); i = n.indexOf(term, i + term.length); }
  }
  marks.sort((a, b) => a[0] - b[0]);
  const out: { t: string; m: boolean }[] = [];
  let pos = 0;
  for (const [s, e] of marks) {
    if (s < pos) continue;
    if (s > pos) out.push({ t: text.slice(pos, s), m: false });
    out.push({ t: text.slice(s, e), m: true }); pos = e;
  }
  if (pos < text.length) out.push({ t: text.slice(pos), m: false });
  return out;
}
