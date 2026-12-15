import { Link } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow, FinalCta, TechPattern, WaButton } from "./Sections";
import { Logo } from "./Logo";

export const GUIDES = [
  { path: "/guias/precisa-de-pmoc", title: "Minha empresa precisa de PMOC?", summary: "Quem é obrigado, o que o plano deve ter e como manter em dia.", wa: "Olá! Li o guia de PMOC e quero um orçamento." },
  { path: "/guias/checklist-nr-13", title: "Checklist NR-13 para compressores e vasos de pressão", summary: "Os pontos que a fiscalização costuma verificar, para você conferir antes.", wa: "Olá! Li o checklist da NR-13 e quero um orçamento de laudo." },
] as const;

export function GuideLayout({ path, children }: { path: (typeof GUIDES)[number]["path"]; children: ReactNode }) {
  const g = GUIDES.find((x) => x.path === path)!;
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-36 text-sky print:bg-white print:pt-0 print:pb-4 print:text-navy">
        <div className="print:hidden"><TechPattern /></div>
        <div className="relative mx-auto max-w-3xl px-5">
          <div className="mb-6 hidden items-center justify-between border-b border-border pb-4 print:flex"><Logo /><span className="text-sm">WhatsApp +55 84 99474-7898</span></div>
          <Eyebrow light>Guia gratuito</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold leading-tight text-white md:text-5xl print:text-navy">{g.title}</h1>
          <p className="mt-5 text-lg">{g.summary}</p>
          <button type="button" onClick={() => window.print()} className="no-print mt-8 inline-flex items-center gap-2 border border-sky/40 px-5 py-3 font-semibold text-white hover:bg-white/5">
            <Download className="h-5 w-5" /> Baixar em PDF
          </button>
        </div>
      </section>
      <article className="guide mx-auto max-w-3xl px-5 py-14 text-lg text-navy">
        {children}
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          Este guia é informativo e não substitui a avaliação de um profissional habilitado. Cada caso é confirmado na visita técnica. Ricap Engenharia.
        </p>
        <div className="no-print mt-8"><WaButton message={g.wa}>Falar com um engenheiro</WaButton></div>
      </article>
      <div className="no-print"><FinalCta message={g.wa} /></div>
    </>
  );
}

export function GuideCards() {
  return (
    <div className="grid gap-px border border-border bg-border md:grid-cols-2">
      {GUIDES.map((g) => (
        <Link key={g.path} to={g.path} className="group flex gap-4 bg-background p-7 transition hover:bg-card">
          <FileText className="h-8 w-8 shrink-0 text-amber" strokeWidth={1.5} />
          <div>
            <h3 className="font-display text-xl font-extrabold text-navy">{g.title}</h3>
            <p className="mt-2 text-muted-foreground">{g.summary}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-steel">Ler e baixar o guia →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
