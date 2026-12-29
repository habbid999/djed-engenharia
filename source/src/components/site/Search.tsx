import { ArrowRight, Loader2, Search as SearchIcon, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { highlight, loadSearch, search, snippet, type SearchHit } from "@/lib/search";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const SUGGESTIONS = ["Quem precisa de PMOC", "Prazo de inspeção NR-13", "O que é ART", "Qualidade do ar", "Exaustão de cozinha", "AVCB"];

function Marked({ text, terms }: { text: string; terms: string[] }) {
  return <>{highlight(text, terms).map((p, i) => (p.m ? <mark key={i} className="bg-amber/30 text-inherit">{p.t}</mark> : <span key={i}>{p.t}</span>))}</>;
}

/** Campo de busca com resultados. `autoFocus` no modal; inline na página de guias. */
export function SearchPanel({ autoFocus, onNavigate, initial = "" }: { autoFocus?: boolean; onNavigate?: () => void; initial?: string }) {
  const [q, setQ] = useState(initial);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const seq = useRef(0);

  useEffect(() => { if (autoFocus) input.current?.focus(); }, [autoFocus]);
  useEffect(() => {
    const id = ++seq.current;
    if (!q.trim()) { setHits([]); setBusy(false); return; }
    setBusy(true);
    const t = setTimeout(() => {
      search(q).then((h) => { if (id === seq.current) { setHits(h); setSel(0); setErr(false); } })
        .catch(() => id === seq.current && setErr(true))
        .finally(() => id === seq.current && setBusy(false));
    }, 80);
    return () => clearTimeout(t);
  }, [q]);

  const go = (h: SearchHit) => { onNavigate?.(); window.location.href = base + h.doc.url; };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter" && hits[sel]) { e.preventDefault(); go(hits[sel]); }
  };

  return (
    <div>
      <label className="flex items-center gap-3 rounded-full border-2 border-navy/15 bg-white px-5 focus-within:border-navy">
        <SearchIcon className="h-5 w-5 shrink-0 text-steel" />
        <span className="sr-only">Buscar no site</span>
        <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} onFocus={() => { loadSearch().catch(() => undefined); }}
          placeholder="Busque: PMOC, NR-13, ART, coifa, multa…" autoComplete="off" spellCheck={false}
          role="combobox" aria-expanded={hits.length > 0} aria-controls="busca-resultados" aria-autocomplete="list"
          className="h-14 w-full bg-transparent text-lg text-navy outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden" />
        {busy ? <Loader2 className="h-5 w-5 shrink-0 animate-spin text-steel" /> : q && <button type="button" onClick={() => { setQ(""); input.current?.focus(); }} aria-label="Limpar"><X className="h-5 w-5 text-steel" /></button>}
      </label>

      {!q.trim() && (
        <div className="mt-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full bg-[#EDEBE6] px-4 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">{s}</button>)}
        </div>
      )}
      {err && <p className="mt-4 text-sm text-muted-foreground">Não foi possível carregar a busca. Tente de novo em instantes.</p>}
      {q.trim() && !busy && !err && hits.length === 0 && (
        <p className="mt-4 text-muted-foreground">Nada encontrado para “{q}”. Tente outra palavra ou fale com a gente pela página de orçamento.</p>
      )}
      {hits.length > 0 && (
        <ul id="busca-resultados" role="listbox" className="mt-4 divide-y divide-border overflow-hidden rounded-2xl bg-white">
          {hits.map((h, i) => (
            <li key={h.doc.id} role="option" aria-selected={i === sel}>
              <a href={base + h.doc.url} onClick={() => onNavigate?.()} onMouseEnter={() => setSel(i)}
                className={`group flex items-start gap-4 px-5 py-4 transition ${i === sel ? "bg-[#F4F2EE]" : ""}`}>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-steel">{h.doc.kind}{h.doc.page && h.doc.page !== h.doc.title ? ` · ${h.doc.page}` : ""}</p>
                  <p className="mt-1 font-display text-lg font-extrabold text-navy"><Marked text={h.doc.title} terms={h.terms} /></p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><Marked text={snippet(h.doc.text, h.terms)} terms={h.terms} /></p>
                </div>
                <ArrowRight className="mt-6 h-4 w-4 shrink-0 text-steel opacity-40 transition group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Busca em tela cheia aberta pelo cabeçalho (atalhos: / ou Ctrl+K). */
export function SearchDialog() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName));
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setOpen(true); }
      else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Buscar no site" className="flex h-10 items-center gap-2 rounded-full px-2 text-sm font-semibold text-navy hover:bg-card sm:px-3">
        <SearchIcon className="h-5 w-5" strokeWidth={1.75} /> <span className="hidden md:inline">Buscar</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-navy/50 px-4 pb-10 pt-20 backdrop-blur-sm md:pt-28" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Buscar no site">
          <div className="mx-auto max-w-2xl rounded-3xl bg-background p-5 shadow-2xl md:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-xl font-extrabold text-navy">Buscar no site</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar busca" className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-navy/15 text-navy hover:border-navy"><X className="h-5 w-5" /></button>
            </div>
            <SearchPanel autoFocus onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
