import { ArrowRight, Check } from "lucide-react";
import { ICONS } from "@/lib/icons";
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { areaOf, childrenOf, findService, SERVICES, type ServiceSlug } from "@/lib/site";
import { SERVICE_EXTRA, WHEN, whenLabel } from "@/lib/content";
import { usePageHead } from "@/lib/head";
import { btn } from "@/lib/ui";
import { DIAGRAMS } from "./Diagrams";
import { ServicePhoto } from "./Photo";
import { Cities, Container, FinalCta, ServiceGrid, WaButton } from "./Sections";
import { Title } from "./Title";
import { Analyses } from "./Analyses";

const LABS = ["Unicamp", "CNPEM", "SENAI CIMATEC", "SENAI RN", "TECMETAL"];
import { Link } from "@tanstack/react-router";

export interface ServicePageProps {
  path: ServiceSlug; metaTitle?: string; metaDescription?: string;
  intro: ReactNode; items: string[]; faq: { q: string; a: string }[];
}

export function ServicePage({ path, metaTitle, metaDescription, intro, items, faq }: ServicePageProps) {
  const s = findService(path)!;
  const area = areaOf(path);
  const kids = childrenOf(area);
  const isArea = area === path;
  const areaSvc = findService(area)!;
  const showDiagram = isArea || ["/qualidade-do-ar", "/projeto-climatizacao-exaustao", "/plh-nr-13", "/projetos-art"].includes(path);
  usePageHead(path, metaTitle ?? s.title, metaDescription ?? s.summary);
  const msg = `Olá! Quero um orçamento de ${s.waName}.`;
  const extra = SERVICE_EXTRA[path];
  const D = DIAGRAMS[path];
  const base = import.meta.env.BASE_URL;
  const [head, ...rest] = s.title.split(":");
  return (
    <>
      <section className="relative mt-[4.5rem] h-[62vh] min-h-[440px] overflow-hidden bg-navy">
        <ServicePhoto path={path} w={2000} eager className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-transparent" />
        <Container className="absolute inset-x-0 bottom-12 md:bottom-16">
          <nav aria-label="Trilha" className="text-sm text-white/70"><Link to="/" className="hover:text-white">Início</Link> <span className="mx-1.5">/</span> {isArea ? "Serviços" : <Link to={area} className="hover:text-white">{areaSvc.short}</Link>}</nav>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-white md:text-6xl">
            <span className="font-extrabold">{head}</span>{rest.length > 0 && <span className="font-light">:{rest.join(":")}</span>}
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <WaButton message={msg} variant="light" />
            <a href={`${base}orcamento?servico=${encodeURIComponent(s.short)}`} className={btn.outlineLight}>Orçamento por formulário</a>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="space-y-5 text-xl font-light leading-relaxed text-navy">{intro}</div>
          <div>
            <h2 className="font-display text-xl text-navy"><span className="font-light">Quando é</span> <span className="font-extrabold">{whenLabel(path)}</span></h2>
            <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">{WHEN[path].map((w) => <li key={w} className="py-3.5 text-navy/85">{w}</li>)}</ul>
          </div>
        </Container>
      </section>

      {kids.length > 0 && (
        <section className="border-t border-navy/10 py-20 md:py-24">
          <Container>
            <Title light={isArea ? "Serviços" : "Também em"} bold={isArea ? "desta área" : areaSvc.short} />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...(isArea ? [] : [areaSvc]), ...kids.filter((k) => k.path !== path)].map((k) => {
                const Icon = ICONS[k.path];
                return (
                  <li key={k.path}>
                    <Link to={k.path} className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-amber/60 hover:shadow-[0_18px_40px_-20px_rgba(14,34,54,0.35)]">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/[0.06] text-navy transition group-hover:bg-navy group-hover:text-amber"><Icon className="h-6 w-6" strokeWidth={1.6} /></span>
                      <span className="mt-6 block font-display text-2xl font-extrabold leading-tight text-navy">{k.short}</span>
                      <span className="mt-2 block flex-1 text-muted-foreground">{k.summary}</span>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy"><span className="border-b-2 border-amber pb-0.5">Ver o serviço</span><ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      )}
      {area === "/pericias" && <Analyses />}

      <section className="bg-[#EDEBE6] py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Title light="O que" bold="fazemos" />
            <ul className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
              {items.map((it) => <li key={it} className="flex gap-3 py-4 text-lg text-navy"><Check className="mt-1 h-5 w-5 shrink-0 text-amber" strokeWidth={2.5} />{it}</li>)}
            </ul>
          </div>
          <div>
            <Title light="O que você" bold="recebe" />
            <ul className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
              {extra.deliverables.map((d) => <li key={d} className="py-4 text-lg text-navy">{d}</li>)}
            </ul>
            <p className="mt-10 font-display text-xl text-navy"><span className="font-light">Por que</span> <span className="font-extrabold">fazer</span></p>
            <ul className="mt-4 space-y-2 text-navy/80">{extra.benefits.map((b) => <li key={b} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-amber" />{b}</li>)}</ul>
          </div>
        </Container>
      </section>

      {area === "/pericias" && (
        <section className="border-b border-navy/10 py-20 md:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">Rede de laboratórios</p>
              <Title light="Laboratórios de" bold="referência" />
              <p className="mt-5 max-w-md text-lg text-muted-foreground">Ensaios feitos em laboratórios parceiros de universidades, centros de pesquisa e empresas especializadas, <strong className="font-semibold text-navy">e analisados pelos nossos especialistas.</strong></p>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {LABS.map((l, i) => (
                <li key={l} className={`group relative flex h-32 items-center justify-center overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-amber/60 md:h-36`}>
                  <span className="absolute left-4 top-3 font-mono text-[0.65rem] tracking-widest text-navy/30">0{i + 1}</span>
                  <span className="font-display text-2xl font-extrabold tracking-tight text-navy/70 transition group-hover:text-navy md:text-3xl">{l}</span>
                  <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" />
                </li>
              ))}
              <li className="flex h-32 items-center justify-center rounded-2xl border-2 border-dashed border-navy/15 md:h-36">
                <span className="font-display text-xl font-light text-navy/60 md:text-2xl">e <span className="font-extrabold">outros</span></span>
              </li>
            </ul>
          </Container>
        </section>
      )}

      <section className="py-20 md:py-24">
        <Container className={showDiagram ? "grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20" : ""}>
          {showDiagram && <figure>
            <div className="overflow-hidden rounded-md"><D /></div>
            <figcaption className="mt-2 text-xs text-muted-foreground">Esquema técnico ilustrativo, sem escala.</figcaption>
          </figure>}
          <div>
            <Title light="Como é" bold="feito" />
            <ol className={showDiagram ? "mt-8 space-y-6" : "mt-10 grid gap-8 md:grid-cols-4"}>
              {extra.steps.map((st, i) => (
                <li key={st.t} className="grid grid-cols-[56px_1fr] gap-2 border-t border-navy/10 pt-5">
                  <span className="font-display text-3xl font-extralight text-steel">{String(i + 1).padStart(2, "0")}</span>
                  <div><p className="font-semibold text-navy">{st.t}</p><p className="mt-1 text-muted-foreground">{st.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-20 text-white md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Title light="Perguntas" bold="frequentes" onDark />
          <Accordion type="single" collapsible className="border-t border-white/20">
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="border-white/20">
                <AccordionTrigger className="py-5 text-left text-lg font-semibold text-white hover:no-underline [&>svg]:text-white">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-white/75">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      <section className="py-20 md:py-24"><Container><ServiceGrid exclude={area} light="Outras" bold="áreas" /></Container></section>
      <div className="bg-[#EDEBE6]"><Cities /></div>
      <FinalCta message={msg} />
    </>
  );
}
