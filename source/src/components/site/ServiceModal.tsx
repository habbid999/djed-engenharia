import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { SERVICE_EXTRA, WHEN, whenLabel } from "@/lib/content";
import { childrenOf, type AreaSlug, type Service } from "@/lib/site";
import { btn } from "@/lib/ui";
import { DIAGRAMS } from "./Diagrams";
import { ServicePhoto } from "./Photo";
import { WaButton } from "./Sections";

export function ServiceModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const extra = SERVICE_EXTRA[service.path];
  const Diagram = DIAGRAMS[service.path];
  const kids = childrenOf(service.path as AreaSlug);
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey); ref.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);
  const base = import.meta.env.BASE_URL;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="svc-modal-title"
        className="relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-xl bg-white outline-none sm:rounded-xl animate-in fade-in slide-in-from-bottom-6 duration-300"
        onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <ServicePhoto path={service.path} w={1600} eager className="h-56 w-full sm:h-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
          <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy hover:bg-amber"><X className="h-5 w-5" /></button>
          <h2 id="svc-modal-title" className="absolute inset-x-6 bottom-6 font-display text-3xl leading-tight text-white sm:inset-x-10 sm:text-4xl">
            <span className="font-extrabold">{service.title}</span>
          </h2>
        </div>
        <div className="space-y-12 px-6 py-8 sm:px-10 sm:py-10">
          {kids.length > 0 && (
            <div>
              <h3 className="font-display text-xl text-navy"><span className="font-light">Serviços</span> <span className="font-extrabold">desta área</span></h3>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                <li className="border-b border-navy/10"><Link to={service.path} onClick={onClose} className="group flex items-center justify-between gap-4 py-4"><span><span className="block font-semibold text-navy">{service.title.split(":")[0]}</span><span className="block text-sm text-muted-foreground">{service.summary}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-navy transition group-hover:translate-x-1" /></Link></li>
                {kids.map((k) => (
                  <li key={k.path} className="border-b border-navy/10"><Link to={k.path} onClick={onClose} className="group flex items-center justify-between gap-4 py-4"><span><span className="block font-semibold text-navy">{k.short}</span><span className="block text-sm text-muted-foreground">{k.summary}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-navy transition group-hover:translate-x-1" /></Link></li>
                ))}
              </ul>
            </div>
          )}
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl text-navy"><span className="font-light">Quando é</span> <span className="font-extrabold">{whenLabel(service.path)}</span></h3>
              <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">{WHEN[service.path].map((w) => <li key={w} className="py-3 text-navy/85">{w}</li>)}</ul>
            </div>
            <div>
              <h3 className="font-display text-xl text-navy"><span className="font-light">O que você</span> <span className="font-extrabold">recebe</span></h3>
              <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">{extra.deliverables.map((d) => <li key={d} className="flex gap-3 py-3 text-navy/85"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" strokeWidth={3} />{d}</li>)}</ul>
            </div>
          </div>
          <figure>
            <h3 className="mb-4 font-display text-xl text-navy"><span className="font-light">Esquema</span> <span className="font-extrabold">técnico</span></h3>
            <div className="overflow-hidden rounded-md"><Diagram /></div>
            <figcaption className="mt-2 text-xs text-muted-foreground">Ilustrativo, sem escala.</figcaption>
          </figure>
          <div>
            <h3 className="font-display text-xl text-navy"><span className="font-light">Como é</span> <span className="font-extrabold">feito</span></h3>
            <ol className="mt-6 grid gap-6 sm:grid-cols-4">
              {extra.steps.map((st, i) => (
                <li key={st.t}>
                  <span className="font-display text-3xl font-light text-steel">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-semibold text-navy">{st.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{st.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-3 border-t border-navy/10 pt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <WaButton message={`Olá! Quero um orçamento de ${service.waName}.`} />
            <a href={`${base}orcamento?servico=${encodeURIComponent(service.short)}`} className={btn.outline}>Orçamento por formulário</a>
            <Link to={service.path} onClick={onClose} className="inline-flex items-center gap-2 px-2 py-3 font-semibold text-navy underline-offset-4 hover:underline">Página completa <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
