import { CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { SERVICE_EXTRA } from "@/lib/content";
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SERVICES, type ServiceSlug } from "@/lib/site";
import { usePageHead } from "@/lib/head";
import { Cities, Eyebrow, FinalCta, ServiceGrid, TechPattern, WaButton } from "./Sections";

export interface ServicePageProps {
  path: ServiceSlug; metaTitle: string; metaDescription: string;
  intro: ReactNode; items: string[]; faq: { q: string; a: string }[];
}

export function ServicePage({ path, metaTitle, metaDescription, intro, items, faq }: ServicePageProps) {
  usePageHead(path, metaTitle, metaDescription);
  const s = SERVICES.find((x) => x.path === path)!;
  const msg = `Olá! Quero um orçamento de ${s.waName}.`;
  const extra = SERVICE_EXTRA[path];
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-20 pt-36 text-sky">
        <TechPattern />
        <div className="relative mx-auto max-w-6xl px-5">
          <Eyebrow light>Serviço</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">{s.title}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg">{intro}</div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WaButton message={msg} />
            <a href={`${import.meta.env.BASE_URL}orcamento?servico=${encodeURIComponent(s.short)}`} className="inline-flex items-center justify-center border border-sky/40 px-6 py-3.5 font-semibold text-white hover:bg-white/5">Pedir orçamento por formulário</a>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Escopo</Eyebrow>
          <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">O que fazemos</h2>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <div key={it} className="flex gap-4 bg-background p-6">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-steel" strokeWidth={1.5} />
                <p className="font-medium text-navy">{it}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Por que fazer</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Benefícios para a sua empresa</h2>
            <ul className="mt-8 space-y-4">
              {extra.benefits.map((b) => (
                <li key={b} className="flex gap-3"><ShieldCheck className="h-6 w-6 shrink-0 text-amber" strokeWidth={1.5} /><span className="text-lg text-navy">{b}</span></li>
              ))}
            </ul>
          </div>
          <div className="border border-border bg-background p-8">
            <Eyebrow>Entrega</Eyebrow>
            <h2 className="font-display text-2xl font-extrabold text-navy">O que você recebe</h2>
            <ul className="mt-6 space-y-3">
              {extra.deliverables.map((d) => (
                <li key={d} className="flex gap-3"><FileCheck2 className="h-5 w-5 shrink-0 text-steel" strokeWidth={1.5} /><span className="text-navy">{d}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Processo</Eyebrow>
          <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Como é feito</h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {extra.steps.map((st, i) => (
              <li key={st.t} className="border-t-2 border-navy pt-5">
                <span className="font-display text-4xl font-extrabold text-amber">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-extrabold text-navy">{st.t}</h3>
                <p className="mt-2 text-muted-foreground">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Dúvidas</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Perguntas frequentes</h2>
          </div>
          <Accordion type="single" collapsible className="border-t border-border">
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger className="text-left text-base font-semibold text-navy">{f.q}</AccordionTrigger>
                <AccordionContent forceMount className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <Cities />
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Veja também</Eyebrow>
          <h2 className="mb-10 font-display text-3xl font-extrabold text-navy md:text-4xl">Outros serviços</h2>
          <ServiceGrid exclude={path} />
        </div>
      </section>
      <FinalCta message={msg} />
    </>
  );
}
