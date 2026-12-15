import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { SERVICES, WHATSAPP_DISPLAY, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sky">Engenharia com responsabilidade técnica</p>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase text-amber">Serviços</h2>
          <ul className="mt-4 space-y-2 text-sky">
            {SERVICES.map((s) => (<li key={s.path}><Link to={s.path} className="hover:text-white">{s.short}</Link></li>))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase text-amber">Contato</h2>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sky hover:text-white">
            <MessageCircle className="h-5 w-5" /> WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <ul className="mt-4 space-y-2 text-sky">
            <li><Link to="/orcamento" className="hover:text-white">Solicitar orçamento</Link></li>
            <li><Link to="/guias" className="hover:text-white">Guias gratuitos</Link></li>
            <li><Link to="/trabalhe-conosco" className="hover:text-white">Trabalhe com a gente</Link></li>
            <li><Link to="/privacidade" className="hover:text-white">Política de Privacidade</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-sky">© Ricap Engenharia</div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition hover:scale-105">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5 2.54 0 4.93.99 6.72 2.79a9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5m8.08-17.58A11.35 11.35 0 0 0 12.05.58C5.75.58.62 5.7.62 12c0 2.01.53 3.98 1.53 5.7L.53 23.62l6.06-1.59A11.4 11.4 0 0 0 12.04 23.4h.01c6.3 0 11.43-5.12 11.43-11.42 0-3.05-1.19-5.92-3.35-8.08"/></svg>
    </a>
  );
}
