import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, MessageCircle } from "lucide-react";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { CITIES, findService, SERVICES, waLink, waAttrs, HAS_WA, type Service, type ServiceSlug } from "@/lib/site";
import { SECTORS } from "@/lib/content";
import { btn } from "@/lib/ui";
import { ServicePhoto } from "./Photo";
import { ServiceModal } from "./ServiceModal";
import { Title } from "./Title";

const base = import.meta.env.BASE_URL;

export function WaButton({ message, children = "Falar no WhatsApp", variant = "primary" }: { message?: string | undefined; children?: ReactNode; variant?: keyof typeof btn }) {
  return (
    <a href={waLink(message)} {...waAttrs} className={btn[variant]}>
      {HAS_WA ? <><MessageCircle className="h-5 w-5" /> {children}</> : children === "Falar no WhatsApp" ? "Solicitar orçamento" : children}
    </a>
  );
}

// Mantidos por compatibilidade com páginas antigas.
export function TechPattern() { return null; }
export function Eyebrow({ children }: { children: ReactNode; light?: boolean }) {
  return <p className="mb-3 text-sm font-semibold text-steel">{children}</p>;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[90rem] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function ServiceGrid({ exclude, light = "Áreas de", bold = "atuação" }: { exclude?: ServiceSlug; light?: string; bold?: string }) {
  const list = SERVICES.filter((s) => s.path !== exclude);
  const [open, setOpen] = useState<Service | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const track = useRef<HTMLDivElement>(null);
  const go = (d: number) => track.current?.scrollBy({ left: d * (track.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <>
      <div className="flex items-end justify-between gap-6">
        <Title light={light} bold={bold} />
        <div className="hidden gap-2 md:flex">
          <button onClick={() => go(-1)} aria-label="Anterior" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy text-navy hover:bg-navy hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => go(1)} aria-label="Próximo" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy text-navy hover:bg-navy hover:text-white"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
      <div ref={track} className="-mx-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden">
        {list.map((s) => (
          <article key={s.path} className="group w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
            <button type="button" onClick={() => setOpen(s)} aria-haspopup="dialog" aria-label={`Ver como funciona: ${s.short}`} className="relative block w-full overflow-hidden rounded-md bg-navy">
              <ServicePhoto path={s.path} className="aspect-square w-full transition duration-700 group-hover:scale-[1.04]" />
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow transition group-hover:bg-amber"><Maximize2 className="h-4 w-4" /></span>
            </button>
            <h3 className="mt-5 font-display text-xl font-light text-navy">{s.short}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy/80">{s.summary}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              <button type="button" onClick={() => setOpen(s)} className="text-sm font-semibold text-navy underline-offset-4 hover:underline">Ver como funciona</button>
              <Link to={s.path} className="text-sm text-steel underline-offset-4 hover:underline">Ver página</Link>
            </div>
          </article>
        ))}
      </div>
      {open && <ServiceModal service={open} onClose={close} />}
    </>
  );
}

export function Sectors() {
  const [i, setI] = useState(0);
  const sec = SECTORS[i]!;
  return (
    <section id="setores" className="scroll-mt-20 bg-[#EDEBE6] py-20 md:py-28">
      <Container>
        <Title light="Soluções para" bold="cada setor" />
        <div role="tablist" aria-label="Setores" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {SECTORS.map((x, k) => (
            <button key={x.t} role="tab" aria-selected={k === i} onClick={() => setI(k)}
              className={`h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition ${k === i ? "bg-navy text-white" : "border-2 border-navy/20 text-navy hover:border-navy"}`}>{x.t}</button>
          ))}
        </div>
        <div role="tabpanel" className="mt-10 grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-start">
          <div>
            <p className="font-display text-3xl font-light text-navy md:text-4xl">{sec.t}</p>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">{sec.d}</p>
            <a href={`${base}orcamento`} className={`${btn.primary} mt-8`}>Solicitar orçamento</a>
          </div>
          <ul className="divide-y divide-navy/15 border-y border-navy/15">
            {sec.services.map((p) => { const s = findService(p)!; return (
              <li key={p}>
                <Link to={p} className="group flex items-center justify-between gap-4 py-5">
                  <span><span className="block font-display text-xl font-extrabold text-navy">{s.short}</span><span className="mt-1 block text-muted-foreground">{s.summary}</span></span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-navy transition group-hover:translate-x-1" />
                </Link>
              </li>); })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function Cities() {
  return (
    <section id="cobertura" className="scroll-mt-20 py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Title light="Atendemos" bold="10 estados" />
          <p className="mt-5 max-w-sm text-lg text-muted-foreground">Da capital ao interior. Fale com a gente para confirmar prazo e visita técnica na sua cidade.</p>
          <a href={waLink("Olá! Vocês atendem na minha cidade?")} {...waAttrs} className={`${btn.outline} mt-8`}>Consultar minha cidade</a>
        </div>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {CITIES.map((c) => (
            <div key={c.state} className="border-b border-navy/15 py-4">
              <dt className="font-display text-lg font-extrabold text-navy">{c.state}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{c.cities}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function FinalCta({ message }: { message?: string | undefined }) {
  return (
    <section className="border-t border-navy/10 py-20 md:py-28">
      <Container className="text-center">
        <Title light="Fale com um" bold="especialista." className="mx-auto max-w-2xl" />
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">Conte o que você precisa e receba uma proposta.{HAS_WA && " Resposta rápida pelo WhatsApp."}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <WaButton message={message} />
          <a href={`${base}orcamento`} className={btn.outline}>Orçamento por formulário</a>
        </div>
      </Container>
    </section>
  );
}

export function PageHero({ crumb, light, bold, children, aside }: { crumb: string; light?: string; bold: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="pb-14 pt-28 md:pb-20 md:pt-36">
      <Container className={aside ? "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]" : ""}>
        <div>
          <nav aria-label="Trilha" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-navy">Início</Link> <span className="mx-1.5">/</span> <span className="text-navy">{crumb}</span></nav>
          <Title as="h1" light={light} bold={bold} className="mt-5 max-w-3xl" />
          {children && <div className="mt-6 max-w-2xl space-y-4 text-lg text-muted-foreground">{children}</div>}
        </div>
        {aside && <div>{aside}</div>}
      </Container>
    </section>
  );
}
