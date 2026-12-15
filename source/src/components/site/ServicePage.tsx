import { CheckCircle2 } from "lucide-react";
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
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-20 pt-36 text-sky">
        <TechPattern />
        <div className="relative mx-auto max-w-6xl px-5">
          <Eyebrow light>Serviço</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">{s.title}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg">{intro}</div>
          <div className="mt-8"><WaButton message={msg} /></div>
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
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>Dúvidas</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Perguntas frequentes</h2>
          </div>
          <Accordion type="single" collapsible className="border-t border-border">
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger className="text-left text-base font-semibold text-navy">{f.q}</AccordionTrigger>
                <AccordionContent forceMount className="text-base text-muted-foreground data-[state=closed]:hidden">{f.a}</AccordionContent>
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
