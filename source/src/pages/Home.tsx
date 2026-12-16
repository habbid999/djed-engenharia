import { ArrowRight, Check } from "lucide-react";
import { Cities, Container, FinalCta, Sectors, ServiceGrid } from "@/components/site/Sections";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Title } from "@/components/site/Title";
import { DIAGRAMS } from "@/components/site/Diagrams";
import { GUIDES } from "@/components/site/Guide";
import { usePageHead } from "@/lib/head";
import { btn } from "@/lib/ui";
import { waLink } from "@/lib/site";

const base = import.meta.env.BASE_URL;
const steps = [
  { t: "Contato", d: "Você conta a necessidade pelo WhatsApp ou formulário e recebe a proposta." },
  { t: "Levantamento", d: "Visita técnica ou envio dos dados do equipamento, instalação ou edificação." },
  { t: "Entrega com ART", d: "Laudo, plano ou projeto assinado, com ART registrada no CREA." },
];

export function Home() {
  usePageHead("/", "Ricap Engenharia | Engenharia ágil e sem complicação",
    "Hub de serviços de engenharia de projetos em mecânica, materiais e segurança do trabalho: PMOC, NR-13, NR-12, NR-11, projetos mecânicos, análise de falhas, ensaios e perícias.");
  const Rt = DIAGRAMS["/responsavel-tecnico"];
  return (
    <>
      <HeroSlider />

      <section id="servicos" className="scroll-mt-20 py-20 md:py-28">
        <Container>
          <ServiceGrid />
          <p className="mt-8 max-w-2xl text-muted-foreground">Toque em uma área para ver todos os serviços, quando são exigidos e o que você recebe.</p>
        </Container>
      </section>

      <Sectors />

      <section className="py-20 md:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden rounded-md"><Rt /></div>
          <div>
            <Title light="Engenharia" bold="parceira." />
            <p className="mt-5 text-lg text-muted-foreground">Para empresas de climatização e manutenção: a Ricap assume a RT e a parte de engenharia dos seus contratos, de forma pontual ou contínua, inclusive em contratos públicos e licitações. Sua equipe fica focada na execução.</p>
            <ul className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
              {["RT no CREA da sua empresa", "PMOC, ARTs e laudos dos seus contratos", "Documentação para contratos públicos e licitações"].map((x) => (
                <li key={x} className="flex gap-3 py-3.5 text-navy"><Check className="mt-0.5 h-5 w-5 shrink-0 text-amber" strokeWidth={2.5} />{x}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waLink("Olá! Tenho uma empresa de climatização/manutenção e quero a Ricap como engenharia parceira.")} target="_blank" rel="noopener noreferrer" className={btn.primary}>Quero uma engenharia parceira</a>
              <a href={`${base}responsavel-tecnico`} className={btn.outline}>Sobre RT</a>
            </div>
          </div>
        </Container>
      </section>

      <section id="como-funciona" className="scroll-mt-20 bg-navy py-20 text-white md:py-28">
        <Container>
          <Title light="Como" bold="funciona" onDark />
          <ol className="mt-14 grid gap-12 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t border-white/20 pt-6">
                <span className="font-display text-6xl font-extralight text-sky">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-display text-2xl font-extrabold">{s.t}</p>
                <p className="mt-2 text-white/70">{s.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Title light="Guias" bold="gratuitos" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {GUIDES.map((g) => (
              <a key={g.path} href={`${base}${g.path.slice(1)}`} className="group flex min-h-[260px] flex-col justify-between rounded-md bg-[#EDEBE6] p-8 transition hover:bg-[#E4E1DA] md:p-10">
                <span className="text-sm text-steel">Checklist · PDF</span>
                <div>
                  <p className="font-display text-3xl font-light leading-tight text-navy">{g.title}</p>
                  <p className="mt-3 text-muted-foreground">{g.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-navy">Ler e baixar <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <div className="bg-[#EDEBE6]"><Cities /></div>
      <FinalCta />
    </>
  );
}
