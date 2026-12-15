import { Link } from "@tanstack/react-router";
import { ClipboardCheck, FileSignature, MessageCircle, Building2, Wrench, Landmark } from "lucide-react";
import { Cities, Eyebrow, FinalCta, Sectors, ServiceGrid, TechPattern, WaButton } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";
import { GuideCards } from "@/components/site/Guide";

const steps = [
  { icon: MessageCircle, t: "Você chama no WhatsApp", d: "Conte a necessidade da sua empresa e receba as primeiras orientações." },
  { icon: ClipboardCheck, t: "Visita técnica ou levantamento", d: "Vamos até o local ou levantamos os dados necessários do equipamento ou instalação." },
  { icon: FileSignature, t: "Entrega com ART", d: "Você recebe o laudo, plano ou projeto assinado, com ART registrada no CREA." },
];

export function Home() {
  usePageHead("/", "Ricap Engenharia | Laudos, PMOC, ART e responsável técnico",
    "Engenharia para empresas: responsável técnico no CREA, PMOC, laudos NR-13, NR-12 e NR-11 e projetos com ART.");
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-24 pt-36 text-sky md:pb-32 md:pt-44">
        <TechPattern />
        <div className="relative mx-auto max-w-6xl px-5">
          <Eyebrow light>Ricap Engenharia</Eyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] text-white md:text-6xl">
            Engenharia para empresas: laudos, PMOC, ART e responsável técnico
          </h1>
          <p className="mt-6 max-w-2xl text-lg">
            A Ricap cuida da parte de engenharia da sua empresa — assume a responsabilidade técnica no CREA, elabora o PMOC do ar-condicionado, emite laudos de NR-13, NR-12 e NR-11 e faz projetos com ART, para você atender fiscalização, clientes e licitações sem manter um engenheiro no quadro.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <WaButton />
            <a href="#servicos" className="inline-flex items-center justify-center border border-sky/40 px-6 py-3.5 font-semibold text-white hover:bg-white/5">Ver serviços</a>
          </div>
        </div>
      </section>

      <section id="servicos" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Serviços</Eyebrow>
          <h2 className="mb-10 font-display text-3xl font-extrabold text-navy md:text-4xl">O que a Ricap faz pela sua empresa</h2>
          <ServiceGrid />
        </div>
      </section>

      <Sectors />

      <section id="como-funciona" className="scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Processo</Eyebrow>
          <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Como funciona</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t-2 border-navy pt-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-extrabold text-amber">{i + 1}</span>
                  <s.icon className="h-8 w-8 text-steel" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-navy">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Engenharia parceira</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold text-navy md:text-4xl">Para empresas de climatização e manutenção</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              A Ricap atua como engenharia parceira, assumindo a RT e a parte de engenharia dos seus contratos — PMOC, ARTs e laudos —, de forma pontual ou contínua, para a sua equipe ficar focada na execução. Inclusive em contratos públicos e licitações.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <WaButton message="Olá! Tenho uma empresa de climatização/manutenção e quero a Ricap como engenharia parceira.">Quero uma engenharia parceira</WaButton>
              <Link to="/responsavel-tecnico" className="inline-flex items-center px-2 py-3.5 font-semibold text-steel hover:underline">Sobre responsável técnico →</Link>
            </div>
          </div>
          <ul className="grid gap-px border border-border bg-border">
            {[
              { i: Building2, t: "RT no CREA da sua empresa" },
              { i: Wrench, t: "PMOC, ARTs e laudos dos seus contratos" },
              { i: Landmark, t: "Documentação para contratos públicos e licitações" },
            ].map((x) => (
              <li key={x.t} className="flex items-center gap-4 bg-background p-6">
                <x.i className="h-7 w-7 shrink-0 text-steel" strokeWidth={1.5} />
                <span className="font-semibold text-navy">{x.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Guias gratuitos</Eyebrow>
          <h2 className="mb-10 font-display text-3xl font-extrabold text-navy md:text-4xl">Confira a situação da sua empresa</h2>
          <GuideCards />
        </div>
      </section>

      <Cities />
      <FinalCta />
    </>
  );
}
