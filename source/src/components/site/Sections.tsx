import { Link } from "@tanstack/react-router";
import { MapPin, Maximize2, MessageCircle } from "lucide-react";
import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import { CITIES, SERVICES, waLink, type Service, type ServiceSlug } from "@/lib/site";
import { DIAGRAMS } from "./Diagrams";
import { ServiceModal } from "./ServiceModal";
import { SECTORS } from "@/lib/content";

export function WaButton({ message, children = "Solicitar orçamento no WhatsApp" }: { message?: string; children?: ReactNode }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 bg-amber px-6 py-3.5 font-semibold text-navy transition hover:brightness-110">
      <MessageCircle className="h-5 w-5" /> {children}
    </a>
  );
}

export function TechPattern() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="0.5" /></pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="85%" cy="40%" r="180" /><circle cx="85%" cy="40%" r="120" strokeDasharray="4 6" /><circle cx="85%" cy="40%" r="60" />
        <line x1="60%" y1="40%" x2="100%" y2="40%" /><line x1="85%" y1="0" x2="85%" y2="100%" />
      </g>
    </svg>
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-wider ${light ? "text-amber" : "text-steel"}`}><span className="h-px w-8 bg-amber" />{children}</p>;
}

export function Cities() {
  return (
    <section id="onde-atendemos" className="scroll-mt-20 bg-navy py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow light>Cobertura</Eyebrow>
        <h2 className="font-display text-3xl font-extrabold md:text-4xl">Onde atendemos</h2>
        <div className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {CITIES.map((c) => (
            <div key={c.state} className="bg-navy p-5">
              <MapPin className="h-5 w-5 text-amber" strokeWidth={1.5} />
              <p className="mt-3 font-semibold">{c.state}</p>
              <p className="text-sm text-sky">{c.cities}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sky">Fale com a gente para confirmar prazo e visita técnica na sua cidade.</p>
      </div>
    </section>
  );
}

export function ServiceGrid({ exclude }: { exclude?: ServiceSlug }) {
  const list = SERVICES.filter((s) => s.path !== exclude);
  const [open, setOpen] = useState<Service | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => {
          const Diagram = DIAGRAMS[s.path];
          return (
            <div key={s.path} className="group relative flex flex-col bg-background transition hover:bg-card">
              <button type="button" onClick={() => setOpen(s)} className="flex flex-1 flex-col p-7 text-left" aria-haspopup="dialog">
                <div className="mb-5 h-28 border border-border bg-white p-2 opacity-90 transition group-hover:opacity-100 [&>svg]:h-full [&>svg]:w-full"><Diagram /></div>
                <span className="font-display text-sm font-extrabold text-amber">{String(SERVICES.indexOf(s) + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-xl font-extrabold text-navy">{s.short}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-steel">Ver como funciona <Maximize2 className="h-4 w-4" /></span>
              </button>
              <Link to={s.path} className="sr-only">{s.title}</Link>
            </div>
          );
        })}
      </div>
      {open && <ServiceModal service={open} onClose={close} />}
    </>
  );
}

export function FinalCta({ message }: { message?: string }) {
  return (
    <section className="relative overflow-hidden bg-steel py-20 text-white">
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Precisa de engenharia com ART?</h2>
          <p className="mt-2 text-white/80">Conte a sua necessidade no WhatsApp e receba um orçamento.</p>
        </div>
        <WaButton message={message} />
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section id="setores" className="scroll-mt-16 border-t border-border bg-card py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>Setores</Eyebrow>
        <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Quem atendemos</h2>
        <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((x) => (
            <div key={x.t} className="bg-background p-6">
              <h3 className="font-display text-lg font-extrabold text-navy">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
