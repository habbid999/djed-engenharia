import { Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { GuideCards, GuideLayout, RefCards } from "@/components/site/Guide";
import { ArtGuide, AvcbGuide, Nr13Guide, PmocGuide, QualidadeArGuide, VentilacaoGuide, slug, URL } from "@/components/site/GuideContent";
import { SearchPanel } from "@/components/site/Search";
import { FinalCta, PageHero } from "@/components/site/Sections";
import { GLOSSARY } from "@/lib/glossary";
import { usePageHead } from "@/lib/head";

export function Guias() {
  usePageHead("/guias", "Guias técnicos: PMOC, NR-13, ART e normas | Ricap Engenharia", "Guias técnicos gratuitos sobre PMOC, qualidade do ar, exaustão, NR-13, ART e AVCB, com glossário, links oficiais de normas e busca.");
  const initial = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("q") ?? "" : "";
  return (
    <>
      <PageHero crumb="Guias técnicos" light="Guias" bold="técnicos">
        <p>O que a lei exige, quem é obrigado, prazos e penalidades de cada serviço, com links para as fontes oficiais. Busque um assunto ou escolha um guia.</p>
      </PageHero>
      <section className="pb-14"><div className="mx-auto max-w-3xl px-5"><SearchPanel initial={initial} /></div></section>
      <section className="pb-14"><div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-6 font-display text-2xl font-extrabold text-navy">Guias por serviço</h2>
        <GuideCards />
      </div></section>
      <section className="pb-20"><div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-6 font-display text-2xl font-extrabold text-navy">Consulta rápida</h2>
        <RefCards />
      </div></section>
    </>
  );
}

const G = (path: string, title: string, desc: string, Body: () => JSX.Element) => () => {
  usePageHead(path, title, desc);
  return <GuideLayout path={path}><Body /></GuideLayout>;
};
export const GuiaPmoc = G("/guias/precisa-de-pmoc", "Minha empresa precisa de PMOC? Lei 13.589 e checklist | Ricap", "Quem é obrigado a ter PMOC pela Lei 13.589/2018, o que o plano deve conter, quem fiscaliza e um checklist rápido.", PmocGuide);
export const GuiaNr13 = G("/guias/checklist-nr-13", "Checklist NR-13: prazos de inspeção de vasos e caldeiras | Ricap", "Quando a NR-13 se aplica, prazos de inspeção por categoria e checklist do equipamento e da documentação.", Nr13Guide);
export const GuiaQualidadeAr = G("/guias/qualidade-do-ar-interior", "Qualidade do ar interior: NBR 17037 e RE 09 | Ricap", "Parâmetros de qualidade do ar interior (CO₂, PM2,5, PM10, temperatura e umidade), periodicidade das análises e checklist.", QualidadeArGuide);
export const GuiaVentilacao = G("/guias/ventilacao-e-exaustao", "Ventilação e exaustão: NBR 16401 e NBR 14518 | Ricap", "Renovação de ar, exaustão de cozinhas profissionais (coifas, dutos e filtros de gordura) e as normas ABNT de referência, com checklist.", VentilacaoGuide);
export const GuiaArt = G("/guias/o-que-e-art", "ART: o que é, quando precisa e como conferir | Ricap", "Anotação de Responsabilidade Técnica: Lei 6.496/1977, Resolução Confea 1.137/2023, CAT, CAO e como validar uma ART.", ArtGuide);
export const GuiaAvcb = G("/guias/avcb-e-incendio", "AVCB e CLCB: segurança contra incêndio | Ricap", "O que são AVCB e CLCB, o regulamento de São Paulo e onde entram projetos mecânicos com ART.", AvcbGuide);

const NORMS: { area: string; items: { t: string; d: string; h: string }[] }[] = [
  { area: "Climatização, PMOC e qualidade do ar", items: [
    { t: "Lei 13.589/2018", d: "Obriga o PMOC em edifícios de uso público e coletivo climatizados.", h: URL.lei13589 },
    { t: "Portaria MS 3.523/1998", d: "Regulamento técnico de manutenção dos sistemas e responsável técnico acima de 5 TR.", h: URL.port3523 },
    { t: "Resolução ANVISA RE 09/2003", d: "Padrões referenciais de qualidade do ar interior citados na Lei 13.589.", h: URL.re09 },
    { t: "ABNT NBR 17037:2023", d: "Qualidade do ar interior em ambientes não residenciais climatizados: padrões referenciais.", h: URL.abrava17037 },
    { t: "ABNT NBR 16401 (partes 1 a 3)", d: "Instalações de ar-condicionado: projeto, conforto térmico e qualidade do ar interior.", h: URL.abnt },
    { t: "ABNT NBR 13971", d: "Manutenção programada de sistemas de refrigeração, ar-condicionado, ventilação e aquecimento.", h: URL.abnt },
    { t: "ABNT NBR 14518", d: "Sistemas de ventilação para cozinhas industriais.", h: URL.abnt },
    { t: "Lei 6.437/1977", d: "Infrações à legislação sanitária e penalidades.", h: URL.lei6437 },
  ] },
  { area: "Vasos de pressão, máquinas, içamento e altura", items: [
    { t: "NR-13", d: "Caldeiras, vasos de pressão, tubulações e tanques metálicos de armazenamento.", h: URL.nr13 },
    { t: "Perguntas e respostas da NR-13", d: "Interpretações oficiais do Ministério do Trabalho e Emprego.", h: URL.nr13faq },
    { t: "NR-11, NR-12 e NR-35", d: "Içamento e movimentação de cargas, segurança em máquinas e trabalho em altura. Lista oficial das NRs vigentes.", h: URL.nrs },
  ] },
  { area: "Responsabilidade técnica", items: [
    { t: "Lei 6.496/1977", d: "Institui a ART em contratos de obras e serviços de engenharia.", h: URL.lei6496 },
    { t: "Lei 5.194/1966", d: "Regula o exercício da engenharia, os CREAs e o Confea.", h: URL.lei5194 },
    { t: "Resolução Confea 1.137/2023", d: "Regras atuais da ART, do acervo técnico (CAT) e operacional (CAO).", h: URL.confeaArt },
  ] },
  { area: "Segurança contra incêndio", items: [
    { t: "Decreto SP 69.118/2024", d: "Regulamento de segurança contra incêndio de São Paulo (AVCB e CLCB).", h: URL.decSp69118 },
  ] },
];

export function Normas() {
  usePageHead("/guias/normas-e-legislacao", "Normas e legislação: PMOC, NR-13, ART e incêndio | Ricap", "Links oficiais para Lei 13.589, Portaria 3.523, RE 09, NR-13, Lei 6.496, normas ABNT e regulamento de incêndio.");
  return (
    <>
      <PageHero crumb="Guias técnicos" light="Normas e" bold="legislação">
        <p>Links para as fontes oficiais de cada serviço. As normas ABNT são pagas e vendidas pela própria ABNT; aqui indicamos o título e o assunto.</p>
      </PageHero>
      <article className="guide mx-auto max-w-[90rem] px-5 pb-20 text-lg text-navy md:px-10 [&>*]:max-w-3xl">
        {NORMS.map((g) => (
          <section key={g.area} id={slug(g.area)} className="scroll-mt-28">
            <h2>{g.area}</h2>
            <ul className="!list-none !pl-0">
              {g.items.map((n) => (
                <li key={n.t} id={slug(n.t)} data-sx={n.t} data-sx-kind="Norma" className="scroll-mt-28 border-b border-border py-3">
                  <a href={n.h} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-steel hover:text-navy">{n.t} <ExternalLink className="h-4 w-4" /></a>
                  <p className="!my-1 text-base text-muted-foreground">{n.d}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">Normas e leis mudam. Confira sempre a versão vigente na fonte oficial.</p>
      </article>
      <FinalCta />
    </>
  );
}

export function Glossario() {
  usePageHead("/guias/glossario", "Glossário técnico: PMOC, NR-13, ART, PMTA, SPIE | Ricap", "Termos de climatização, vasos de pressão, responsabilidade técnica e incêndio explicados em poucas palavras.");
  const letters = [...new Set(GLOSSARY.map((g) => g.term[0].toUpperCase()))];
  return (
    <>
      <PageHero crumb="Guias técnicos" light="Glossário" bold="técnico">
        <p>Os termos que aparecem em leis, normas, laudos e propostas, explicados em poucas palavras.</p>
      </PageHero>
      <article className="guide mx-auto max-w-[90rem] px-5 pb-20 text-lg text-navy md:px-10 [&>*]:max-w-3xl">
        <nav aria-label="Letras" className="no-print mb-6 flex flex-wrap gap-2">
          {letters.map((l) => <a key={l} href={`#letra-${l}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDEBE6] text-sm font-semibold hover:bg-navy hover:text-white">{l}</a>)}
        </nav>
        <dl>
          {GLOSSARY.map((g, i) => {
            const first = i === 0 || GLOSSARY[i - 1].term[0].toUpperCase() !== g.term[0].toUpperCase();
            return (
              <div key={g.term} id={slug(g.term)} data-sx={g.term} data-sx-kind="Glossário" className="scroll-mt-28 border-b border-border py-4">
                {first && <span id={`letra-${g.term[0].toUpperCase()}`} className="block scroll-mt-28" />}
                <dt className="font-display text-xl font-extrabold">{g.term}</dt>
                <dd className="mt-1 leading-relaxed text-navy/85">{g.def}{g.see && <> <Link to={g.see} className="sx-skip whitespace-nowrap font-semibold text-steel underline underline-offset-4">Saiba mais</Link></>}</dd>
              </div>
            );
          })}
        </dl>
      </article>
      <FinalCta />
    </>
  );
}
