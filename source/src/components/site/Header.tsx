import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LogoMark, Logo, Wordmark } from "./Logo";
import { childrenOf, SERVICES, waLink, type AreaSlug } from "@/lib/site";

const base = import.meta.env.BASE_URL;

export function Header() {
  const [open, setOpen] = useState(false);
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
          <Link to="/" aria-label="Ricap Engenharia — início" className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-navy">
            <LogoMark className="h-11 w-11" />
          </Link>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-navy/15 md:block" style={{ left: "8.5rem", right: "15rem" }} />
          <div className="relative z-10 flex items-center gap-2 bg-white pl-4 sm:gap-4">
            <button onClick={() => setOpen(true)} className="flex h-10 items-center gap-2 rounded-full px-2 text-sm font-semibold text-navy hover:bg-card sm:px-3" aria-label="Abrir menu" aria-expanded={open}>
              <Menu className="h-6 w-6" strokeWidth={1.75} /> <span className="hidden sm:inline">Menu</span>
            </button>
            <a href={`${base}orcamento`} className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-steel sm:inline-flex">Orçamento</a>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[70] transition ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-navy/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={close} />
        <nav aria-label="Menu" className={`absolute inset-y-0 right-0 flex w-full max-w-[27.5rem] flex-col overflow-y-auto bg-white px-8 pb-10 pt-6 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <Logo />
            <button onClick={close} aria-label="Fechar menu" className="rounded-full p-2 text-navy hover:bg-card"><X className="h-6 w-6" /></button>
          </div>
          <p className="mt-10 text-sm text-muted-foreground">Serviços</p>
          <ul className="mt-2">
            {SERVICES.map((s) => (
              <li key={s.path} className="border-b border-border py-3">
                <Link to={s.path} onClick={close} className="group flex items-center justify-between font-display text-xl font-semibold text-navy">
                  {s.short}<ArrowRight className="h-5 w-5 opacity-0 transition group-hover:opacity-100" />
                </Link>
                {childrenOf(s.path as AreaSlug).length > 0 && (
                  <ul className="mt-1.5 space-y-1 pl-0.5">
                    {childrenOf(s.path as AreaSlug).map((k) => <li key={k.path}><Link to={k.path} onClick={close} className="text-sm text-muted-foreground hover:text-navy">{k.short}</Link></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-3 text-lg text-navy">
            <li><a href={`${base}orcamento`} onClick={close} className="font-semibold hover:underline">Solicitar orçamento</a></li>
            <li><a href={`${base}guias`} onClick={close} className="hover:underline">Guias gratuitos</a></li>
            <li><a href={`${base}#cobertura`} onClick={close} className="hover:underline">Onde atendemos</a></li>
            <li><a href={`${base}trabalhe-conosco`} onClick={close} className="hover:underline">Trabalhe com a gente</a></li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-auto pt-10 text-sm text-steel hover:underline">Falar no WhatsApp →</a>
        </nav>
      </div>
    </>
  );
}
