import { Link } from "@tanstack/react-router";
import { BookOpen, Download, Fan, Flame, Gauge, Library, Snowflake, Stamp, Wind } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { FinalCta, PageHero, WaButton } from "./Sections";
import { btn } from "@/lib/ui";
import { Logo } from "./Logo";
import { WHATSAPP_DISPLAY, HAS_WA } from "@/lib/site";

export interface GuideInfo { path: string; title: string; summary: string; wa: string; icon: LucideIcon; tag: string; service?: string }

export const GUIDES: GuideInfo[] = [
  { path: "/guias/precisa-de-pmoc", tag: "Climatização", icon: Snowflake, service: "/pmoc", title: "Minha empresa precisa de PMOC?", summary: "O que a Lei 13.589 exige, quem é obrigado, o que o plano deve ter e quem fiscaliza.", wa: "Olá! Li o guia de PMOC e quero um orçamento." },
  { path: "/guias/qualidade-do-ar-interior", tag: "Climatização", icon: Wind, service: "/qualidade-do-ar", title: "Qualidade do ar interior: parâmetros e análises", summary: "CO₂, partículas, temperatura e umidade pela NBR 17037, e de quanto em quanto tempo analisar.", wa: "Olá! Li o guia de qualidade do ar e quero um orçamento de laudo." },
  { path: "/guias/ventilacao-e-exaustao", tag: "Climatização", icon: Fan, service: "/projeto-climatizacao-exaustao", title: "Ventilação e exaustão: normas e cuidados", summary: "Renovação de ar, exaustão de cozinhas profissionais e as normas ABNT de referência.", wa: "Olá! Li o guia de ventilação e exaustão e quero um orçamento." },
  { path: "/guias/checklist-nr-13", tag: "Vasos de pressão", icon: Gauge, service: "/laudo-nr-13", title: "Checklist NR-13 para compressores e vasos de pressão", summary: "Quando a NR-13 se aplica, prazos de inspeção e o que a fiscalização verifica.", wa: "Olá! Li o checklist da NR-13 e quero um orçamento de laudo." },
  { path: "/guias/o-que-e-art", tag: "Responsabilidade técnica", icon: Stamp, service: "/responsavel-tecnico", title: "ART: o que é, quando precisa e como conferir", summary: "A Anotação de Responsabilidade Técnica, CAT e CAO, e como validar uma ART no CREA.", wa: "Olá! Li o guia sobre ART e quero falar com um engenheiro." },
  { path: "/guias/avcb-e-incendio", tag: "Incêndio", icon: Flame, service: "/projetos-art", title: "AVCB e segurança contra incêndio", summary: "AVCB, CLCB, o regulamento de SP e onde entram os projetos mecânicos com ART.", wa: "Olá! Li o guia de AVCB e quero um orçamento." },
];

export const REFS = [
  { path: "/guias/normas-e-legislacao", icon: Library, title: "Normas e legislação", summary: "Links oficiais para leis, portarias, NRs e normas ABNT de cada serviço." },
  { path: "/guias/glossario", icon: BookOpen, title: "Glossário técnico", summary: "PMTA, SPIE, PLH, TR, CAT, QAI e outros termos explicados em poucas palavras." },
];

export function GuideLayout({ path, children }: { path: string; children: ReactNode }) {
  const g = GUIDES.find((x) => x.path === path)!;
  return (
    <>
      <PageHero crumb="Guias técnicos" bold={g.title}>
        <p>{g.summary}</p>
        <div className="mb-6 hidden items-center justify-between border-b border-border pb-4 print:flex"><Logo /><span className="text-sm">{HAS_WA ? `WhatsApp ${WHATSAPP_DISPLAY}` : "ricap.com.br"}</span></div>
        <button type="button" onClick={() => window.print()} className={`no-print ${btn.outline}`}><Download className="h-5 w-5" /> Baixar em PDF</button>
      </PageHero>
      <article className="guide mx-auto max-w-[90rem] px-5 pb-20 text-lg text-navy md:px-10 [&>*]:max-w-3xl">
        {children}
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          Este guia é informativo e não substitui a avaliação de um profissional habilitado. Normas mudam: confira sempre a versão vigente na fonte oficial. Cada caso é confirmado na visita técnica. Ricap Engenharia.
        </p>
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <WaButton message={g.wa}>Falar com um especialista</WaButton>
          {g.service && <Link to={g.service} className={btn.outline}>Ver o serviço</Link>}
        </div>
        <p className="no-print mt-8 text-base">Veja também: <Link to="/guias/glossario" className="font-semibold text-steel underline underline-offset-4">glossário</Link> e <Link to="/guias/normas-e-legislacao" className="font-semibold text-steel underline underline-offset-4">normas e legislação</Link>.</p>
      </article>
      <div className="no-print"><FinalCta message={g.wa} /></div>
    </>
  );
}

function Card({ path, icon: Icon, title, summary, tag, cta }: { path: string; icon: LucideIcon; title: string; summary: string; tag?: string; cta: string }) {
  return (
    <Link to={path} className="group flex gap-4 rounded-md bg-[#EDEBE6] p-7 transition hover:bg-[#E4E1DA]">
      <Icon className="h-8 w-8 shrink-0 text-amber" strokeWidth={1.5} />
      <div>
        {tag && <p className="text-xs font-semibold uppercase tracking-wider text-steel">{tag}</p>}
        <h3 className="mt-1 font-display text-xl font-extrabold text-navy">{title}</h3>
        <p className="mt-2 text-muted-foreground">{summary}</p>
        <span className="mt-4 inline-block text-sm font-semibold text-steel">{cta} →</span>
      </div>
    </Link>
  );
}

export function GuideCards() {
  return <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{GUIDES.map((g) => <Card key={g.path} {...g} cta="Ler o guia" />)}</div>;
}
export function RefCards() {
  return <div className="grid gap-6 md:grid-cols-2">{REFS.map((g) => <Card key={g.path} {...g} cta="Abrir" />)}</div>;
}
