import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { SERVICE_EXTRA, WHEN } from "@/lib/content";
import type { Service } from "@/lib/site";
import { DIAGRAMS } from "./Diagrams";
import { WaButton } from "./Sections";

export function ServiceModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const extra = SERVICE_EXTRA[service.path];
  const Diagram = DIAGRAMS[service.path];
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey); ref.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);
  const base = import.meta.env.BASE_URL;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="svc-modal-title"
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-background shadow-2xl outline-none animate-in fade-in slide-in-from-bottom-4 duration-200"
        onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-navy px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber">Serviço</p>
            <h2 id="svc-modal-title" className="mt-1 font-display text-2xl font-extrabold leading-tight">{service.title}</h2>
          </div>
          <button onClick={onClose} aria-label="Fechar" className="-mr-2 p-2 text-sky hover:text-white"><X className="h-6 w-6" /></button>
        </div>
        <div className="space-y-8 px-6 py-6">
          <figure className="border border-border bg-white p-4">
            <Diagram />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Esquema ilustrativo</figcaption>
          </figure>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-navy"><ClipboardList className="h-5 w-5 text-amber" /> Quando é exigido</h3>
              <ul className="mt-3 space-y-2">{WHEN[service.path].map((w) => <li key={w} className="flex gap-2 text-navy"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber" />{w}</li>)}</ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-navy"><FileCheck2 className="h-5 w-5 text-amber" /> O que você recebe</h3>
              <ul className="mt-3 space-y-2">{extra.deliverables.map((d) => <li key={d} className="flex gap-2 text-navy"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-steel" />{d}</li>)}</ul>
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-extrabold text-navy">Como é feito</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-4">
              {extra.steps.map((st, i) => (
                <li key={st.t} className="relative border-t-2 border-navy bg-card p-3">
                  <span className="font-display text-2xl font-extrabold text-amber">{i + 1}</span>
                  <p className="mt-1 font-semibold text-navy">{st.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{st.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:items-center">
            <WaButton message={`Olá! Quero um orçamento de ${service.waName}.`} />
            <a href={`${base}orcamento?servico=${encodeURIComponent(service.short)}`} className="inline-flex items-center justify-center border border-navy px-6 py-3.5 font-semibold text-navy hover:bg-card">Orçamento por formulário</a>
            <Link to={service.path} onClick={onClose} className="inline-flex items-center gap-2 px-2 py-3 font-semibold text-steel hover:underline">Página completa <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
