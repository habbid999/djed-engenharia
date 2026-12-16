import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LogoMark, Logo, Wordmark } from "./Logo";
import { ServicePhoto } from "./Photo";
import { SearchDialog } from "./Search";
import { childrenOf, SERVICES, waLink, waAttrs, HAS_WA, type AreaSlug } from "@/lib/site";

const base = import.meta.env.BASE_URL;

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [mob, setMob] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-[0_1px_0_rgba(14,34,54,0.08)]" : ""}`}>
        <div className="relative flex h-[4.5rem] items-center justify-between px-5 md:px-8">
          <Link to="/" aria-label="Ricap Engenharia" className="relative z-10 bg-white pr-4 text-navy"><Wordmark className="text-[1.65rem]" /></Link>
          <Link to="/" aria-label="Ricap Engenharia, página inicial" className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-navy">
            <LogoMark className="h-11 w-11" />
          </Link>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-navy/15 md:block" style={{ left: "8.5rem", right: "15rem" }} />
          <div className="relative z-10 flex items-center gap-2 bg-white pl-4 sm:gap-2 md:gap-3">
            <SearchDialog />
            <button onClick={() => setOpen(true)} className="flex h-10 items-center gap-2 rounded-full px-2 text-sm font-semibold text-navy hover:bg-card sm:px-3" aria-label="Abrir menu" aria-expanded={open}>
              <Menu className="h-6 w-6" strokeWidth={1.75} /> <span className="hidden sm:inline">Menu</span>
            </button>
            <a href={`${base}orcamento`} className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-steel sm:inline-flex">Orçamento</a>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[70] ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-navy/50 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={close} />
        <nav aria-label="Menu" className={`absolute inset-y-0 right-0 flex w-full bg-white md:w-[70%] lg:w-[60%] xl:w-[55%] 2xl:w-1/2 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
          {/* coluna das áreas */}
          <div className="flex w-full flex-col overflow-y-auto px-7 pb-8 pt-6 lg:w-1/2 md:px-10 lg:px-7 xl:px-10">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={close} aria-label="Fechar menu" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy/15 text-navy transition hover:rotate-90 hover:border-navy lg:hidden"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-steel">Áreas</p>
            <ul className="mt-4" onMouseLeave={() => undefined}>
              {SERVICES.map((s, i) => {
                const on = active === i;
                const kids = childrenOf(s.path as AreaSlug);
                return (
                  <li key={s.path} style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}>
                    <button type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => { setActive(i); setMob(mob === i ? -1 : i); }}
                      className="group relative flex w-full items-center justify-between py-3 text-left lg:py-2.5" aria-expanded={mob === i}>
                      <span className={`absolute -left-4 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-amber transition-all duration-300 lg:-left-5 ${on ? "lg:h-8" : ""}`} />
                      <span className={`font-display text-2xl leading-tight transition-all duration-300 lg:text-[1.1rem] 2xl:text-[1.3rem] ${on ? "font-extrabold text-navy lg:translate-x-1" : "font-light text-navy/70 group-hover:text-navy"}`}>{s.short}</span>
                      <ChevronRight className={`h-5 w-5 shrink-0 text-navy transition-transform duration-300 lg:hidden ${mob === i ? "rotate-90" : ""}`} />
                    </button>
                    {/* sanfona no celular */}
                    <div className={`grid transition-all duration-400 lg:hidden ${mob === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="mb-3 space-y-1 border-l-2 border-amber/60 pl-4">
                          <Link to={s.path} onClick={close} className="block py-1.5 font-semibold text-navy">Visão geral</Link>
                          {kids.map((k) => <Link key={k.path} to={k.path} onClick={close} className="block py-1.5 text-navy/75">{k.short}</Link>)}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className={`mt-auto grid grid-cols-2 gap-2 pt-10 transition-all delay-300 duration-500 ${open ? "opacity-100" : "opacity-0"}`}>
              {[["Orçamento", `${base}orcamento`], ["Guias técnicos", `${base}guias`], ["Onde atendemos", `${base}#cobertura`], ["Trabalhe conosco", `${base}trabalhe-conosco`], ["Nossos parceiros", `${base}parceiros`]].map(([t, h]) => (
                <a key={t} href={h} onClick={close} className="rounded-xl bg-[#EDEBE6] px-4 py-3 text-sm lg:px-3 lg:text-xs 2xl:text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">{t}</a>
              ))}
              <a href={waLink()} {...waAttrs} className="col-span-2 flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-sm font-semibold text-white transition hover:bg-steel">{HAS_WA ? <><MessageCircle className="h-4 w-4" /> Falar no WhatsApp</> : "Solicitar orçamento"}</a>
            </div>
          </div>

          {/* painel da área (computador) */}
          <div className="relative hidden flex-1 overflow-hidden bg-navy lg:block">
            <button onClick={close} aria-label="Fechar menu" className="absolute right-6 top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:rotate-90 hover:bg-white hover:text-navy"><X className="h-5 w-5" /></button>
            {SERVICES.map((s, i) => {
              const on = active === i;
              const kids = childrenOf(s.path as AreaSlug);
              return (
                <div key={s.path} aria-hidden={!on} className={`absolute inset-0 flex flex-col transition-opacity duration-500 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}>
                  <div className="relative h-[42%] overflow-hidden">
                    <ServicePhoto path={s.path} w={900} className={`h-full w-full transition-transform duration-[1200ms] ${on ? "scale-100" : "scale-110"}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                  </div>
                  <div className={`flex flex-1 flex-col px-8 pb-8 transition-all duration-500 ${on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                    <p className="-mt-2 font-display text-xl font-extrabold text-white xl:text-2xl">{s.short}</p>
                    <p className="mt-2 max-w-md text-white/70">{s.summary}</p>
                    <ul className="mt-6 grid gap-2">
                      {[{ path: s.path, short: "Visão geral da área" }, ...kids].map((k, j) => (
                        <li key={k.path} style={{ transitionDelay: on ? `${150 + j * 60}ms` : "0ms" }} className={`transition-all duration-500 ${on ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
                          <Link to={k.path} onClick={close} className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white transition hover:border-amber hover:bg-white/10">
                            <span className={j === 0 ? "font-semibold" : ""}>{k.short}</span>
                            <ArrowRight className="h-4 w-4 -translate-x-1 opacity-50 transition group-hover:translate-x-0 group-hover:text-amber group-hover:opacity-100" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
