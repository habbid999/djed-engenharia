import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { SERVICES, waLink } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState(false);
  const close = () => { setOpen(false); setSvc(false); };
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="Ricap Engenharia — início" onClick={close}><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-navy md:flex" aria-label="Principal">
          <div className="group relative">
            <button className="flex items-center gap-1 py-5 hover:text-steel" aria-haspopup="true">Serviços <ChevronDown className="h-4 w-4" /></button>
            <div className="invisible absolute left-0 top-full w-72 border border-border bg-background opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {SERVICES.map((s) => (<Link key={s.path} to={s.path} className="block border-b border-border px-4 py-3 last:border-0 hover:bg-muted hover:text-steel">{s.short}</Link>))}
            </div>
          </div>
          <a href={`${import.meta.env.BASE_URL}#como-funciona`} className="hover:text-steel">Como funciona</a>
          <a href="#onde-atendemos" className="hover:text-steel">Onde atendemos</a>
          <Link to="/trabalhe-conosco" className="hover:text-steel">Trabalhe com a gente</Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="bg-amber px-5 py-2.5 font-semibold text-navy hover:brightness-110">Orçamento</a>
        </nav>
        <button className="p-2 text-navy md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-6 text-navy md:hidden" aria-label="Menu móvel">
          <button className="flex w-full items-center justify-between py-4 font-semibold" onClick={() => setSvc(!svc)} aria-expanded={svc}>
            Serviços <ChevronDown className={`h-4 w-4 transition ${svc ? "rotate-180" : ""}`} />
          </button>
          {svc && SERVICES.map((s) => (<Link key={s.path} to={s.path} onClick={close} className="block border-l-2 border-amber py-2 pl-4 text-sm">{s.short}</Link>))}
          <a href={`${import.meta.env.BASE_URL}#como-funciona`} onClick={close} className="block border-t border-border py-4 font-semibold">Como funciona</a>
          <a href="#onde-atendemos" onClick={close} className="block border-t border-border py-4 font-semibold">Onde atendemos</a>
          <Link to="/trabalhe-conosco" onClick={close} className="block border-t border-border py-4 font-semibold">Trabalhe com a gente</Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-2 block bg-amber py-3 text-center font-semibold text-navy">Solicitar orçamento</a>
        </nav>
      )}
    </header>
  );
}
