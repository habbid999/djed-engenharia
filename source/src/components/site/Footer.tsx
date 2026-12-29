import { Link } from "@tanstack/react-router";
import { LogoMark, Wordmark } from "./Logo";
import { SERVICES, WHATSAPP_DISPLAY, waLink, waAttrs, HAS_WA } from "@/lib/site";

const base = import.meta.env.BASE_URL;

export function Footer() {
  return (
    <footer className="bg-[#EDEBE6] text-navy">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <div className="relative flex items-center justify-between py-10">
          <div className="absolute inset-x-0 top-1/2 h-px bg-navy/15" />
          <span className="relative bg-[#EDEBE6] pr-4"><Wordmark className="text-3xl" /></span>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#EDEBE6] px-4"><LogoMark className="h-10 w-10" /></span>
          <span />
        </div>
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="max-w-xs font-display text-2xl font-light leading-snug">Engenharia ágil e <span className="font-extrabold">sem complicação.</span></p>
            <p className="mt-3 max-w-xs text-sm opacity-70">Laudos, projetos e consultoria em engenharia, materiais e segurança do trabalho, com ART.</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Serviços</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {SERVICES.map((s) => <li key={s.path}><Link to={s.path} className="hover:text-navy">{s.short}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Empresa</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><a href={`${base}orcamento`} className="hover:text-navy">Solicitar orçamento</a></li>
              <li><a href={`${base}guias`} className="hover:text-navy">Guias técnicos</a></li>
              <li><a href={`${base}trabalhe-conosco`} className="hover:text-navy">Trabalhe conosco</a></li>
              <li><a href={`${base}parceiros`} className="hover:text-navy">Nossos parceiros</a></li>
              <li><a href={`${base}privacidade`} className="hover:text-navy">Política de Privacidade</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Contato</h2>
            <a href={waLink()} {...waAttrs} className="mt-4 inline-flex h-11 items-center rounded-full border-2 border-navy px-5 text-sm font-semibold hover:bg-navy hover:text-white">{HAS_WA ? `WhatsApp ${WHATSAPP_DISPLAY}` : "Solicitar orçamento"}</a>
          </div>
        </div>
        <div className="border-t border-navy/10 py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Ricap Engenharia. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  if (!HAS_WA) return null;
  return (
    <a href={waLink()} {...waAttrs} aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:bg-[#1FA855]">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5 2.54 0 4.93.99 6.72 2.79a9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5m8.08-17.58A11.35 11.35 0 0 0 12.05.58C5.75.58.62 5.7.62 12c0 2.01.53 3.98 1.53 5.7L.53 23.62l6.06-1.59A11.4 11.4 0 0 0 12.04 23.4h.01c6.3 0 11.43-5.12 11.43-11.42 0-3.05-1.19-5.92-3.35-8.08"/></svg>
    </a>
  );
}
