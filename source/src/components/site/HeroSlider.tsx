import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { ServiceSlug } from "@/lib/site";
import { btn } from "@/lib/ui";
import { ServicePhoto } from "./Photo";

const base = import.meta.env.BASE_URL;
const SLIDES: { photo: ServiceSlug; light: string; bold: string; text: string; cta: { label: string; href: string } }[] = [
  { photo: "/responsavel-tecnico", light: "Engenharia com", bold: "responsabilidade.", text: "Para empresas, comércios e residências: laudos, PMOC, projetos e ART, com atendimento direto de engenheiro.", cta: { label: "Ver serviços", href: "#servicos" } },
  { photo: "/pmoc", light: "PMOC com", bold: "ART.", text: "Ar-condicionado em dia com a Lei 13.589/2018, para o seu edifício ou para os contratos da sua empresa de climatização.", cta: { label: "Conheça", href: `${base}pmoc` } },
  { photo: "/icamento-nr-11", light: "Içamento", bold: "seguro.", text: "Laudos NR-11 de munck, guindastes e pontes rolantes, e planos de rigging com ART.", cta: { label: "Conheça", href: `${base}icamento-nr-11` } },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), 7000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const go = (d: number) => setI((x) => (x + d + SLIDES.length) % SLIDES.length);
  return (
    <section className="relative mt-[4.5rem] h-[78vh] min-h-[520px] overflow-hidden bg-navy" aria-roledescription="carrossel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {SLIDES.map((s, k) => (
        <div key={s.bold} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <ServicePhoto path={s.photo} w={2000} eager={k === 0} className={`h-full w-full transition-transform duration-[8000ms] ${k === i ? "scale-105" : "scale-100"}`} />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-24 mx-auto max-w-[90rem] px-5 md:bottom-28 md:px-10">
            {k === 0 ? (
              <h1 className="max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-white md:text-7xl"><span className="font-light">{s.light}</span> <span className="font-extrabold">{s.bold}</span></h1>
            ) : (
              <p className="max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-white md:text-7xl"><span className="font-light">{s.light}</span> <span className="font-extrabold">{s.bold}</span></p>
            )}
            <p className="mt-5 max-w-xl text-lg text-white/85">{s.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={s.cta.href} className={btn.light} tabIndex={k === i ? 0 : -1}>{s.cta.label}</a>
              <a href={`${base}orcamento`} className={btn.outlineLight} tabIndex={k === i ? 0 : -1}>Solicitar orçamento</a>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-8 mx-auto flex max-w-[90rem] items-center justify-between px-5 md:px-10">
        <div className="flex gap-2">
          {SLIDES.map((s, k) => (
            <button key={s.bold} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className="group flex items-center py-2">
              <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-white/30 md:w-16">
                <span className={`absolute inset-y-0 left-0 rounded-full bg-white ${k === i ? (paused ? "w-full" : "animate-[grow_7s_linear_forwards]") : k < i ? "w-full" : "w-0"}`} />
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Anterior" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/60 text-white hover:bg-white hover:text-navy"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => go(1)} aria-label="Próximo" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/60 text-white hover:bg-white hover:text-navy"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
}
