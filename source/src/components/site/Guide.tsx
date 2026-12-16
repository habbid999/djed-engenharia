import { Link } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { FinalCta, PageHero, WaButton } from "./Sections";
import { btn } from "@/lib/ui";
import { Logo } from "./Logo";

export const GUIDES = [
  { path: "/guias/precisa-de-pmoc", title: "Minha empresa precisa de PMOC?", summary: "Quem é obrigado, o que o plano deve ter e como manter em dia.", wa: "Olá! Li o guia de PMOC e quero um orçamento." },
  { path: "/guias/checklist-nr-13", title: "Checklist NR-13 para compressores e vasos de pressão", summary: "Os pontos que a fiscalização costuma verificar, para você conferir antes.", wa: "Olá! Li o checklist da NR-13 e quero um orçamento de laudo." },
] as const;

export function GuideLayout({ path, children }: { path: (typeof GUIDES)[number]["path"]; children: ReactNode }) {
  const g = GUIDES.find((x) => x.path === path)!;
  return (
    <>
      <PageHero crumb="Guias" bold={g.title}>
        <p>{g.summary}</p>
        <div className="mb-6 hidden items-center justify-between border-b border-border pb-4 print:flex"><Logo /><span className="text-sm">habbid999.github.io/djed-engenharia</span></div>
        <button type="button" onClick={() => window.print()} className={`no-print ${btn.outline}`}><Download className="h-5 w-5" /> Baixar em PDF</button>
      </PageHero>
      <article className="guide mx-auto max-w-[90rem] px-5 pb-20 text-lg text-navy md:px-10 [&>*]:max-w-3xl">
        {children}
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          Este guia é informativo e não substitui a avaliação de um profissional habilitado. Cada caso é confirmado na visita técnica. Ricap Engenharia.
        </p>
        <div className="no-print mt-8"><WaButton message={g.wa}>Falar com um especialista</WaButton></div>
      </article>
      <div className="no-print"><FinalCta message={g.wa} /></div>
    </>
  );
}

export function GuideCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {GUIDES.map((g) => (
        <Link key={g.path} to={g.path} className="group flex gap-4 rounded-md bg-[#EDEBE6] p-8 transition hover:bg-[#E4E1DA]">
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
