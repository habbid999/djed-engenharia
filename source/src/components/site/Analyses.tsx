import { useState } from "react";
import { Container } from "./Sections";
import { Title } from "./Title";

type Row = [string, string];
const GROUPS: { t: string; rows: Row[] }[] = [
  { t: "Microestrutura", rows: [
    ["Metalografia macro e micro", "Microestrutura, tratamento térmico, soldas e defeitos"],
    ["Microscopia óptica", "Inclusões, tamanho de grão, camadas e trincas"],
    ["Microscopia eletrônica (MEV)", "Superfície de fratura em alta ampliação"],
    ["Fractografia", "Mecanismo de falha: frágil, dúctil, fadiga, fluência"],
  ] },
  { t: "Composição química", rows: [
    ["Espectrometria de emissão óptica", "Composição de aços, inox, ferros fundidos e ligas"],
    ["EDS (MEV)", "Composição pontual: inclusões, depósitos e produtos de corrosão"],
    ["Fluorescência de raios X (FRX)", "Elementos presentes em metais, cerâmicas e resíduos"],
    ["FT-IR", "Identificação de polímeros, borrachas e contaminantes"],
  ] },
  { t: "Ensaios mecânicos", rows: [
    ["Dureza Brinell, Rockwell e Vickers", "Resistência do material e efeito do tratamento térmico"],
    ["Microdureza e perfil de dureza", "Camadas cementadas, temperadas e zonas de solda"],
    ["Tração", "Limite de resistência, escoamento e alongamento"],
    ["Flexão e dobramento", "Ductilidade de materiais e juntas soldadas"],
    ["Impacto Charpy", "Tenacidade e comportamento frágil em baixa temperatura"],
    ["Ensaios dinâmicos e de fadiga", "Vida de componentes sob carga cíclica"],
  ] },
  { t: "Térmicas e polímeros", rows: [
    ["DSC e DTA", "Transições térmicas, fusão e cura"],
    ["TGA", "Perda de massa, cargas e degradação"],
    ["DMA", "Rigidez e amortecimento em função da temperatura"],
    ["Reometria", "Comportamento de fluxo de polímeros e pastas"],
  ] },
  { t: "Corrosão e campo", rows: [
    ["Ensaios de corrosão", "Resistência do material ao meio de trabalho"],
    ["Corrosão sob tensão em H₂S (SSC)", "Materiais para óleo, gás e ambientes ácidos"],
    ["Metalografia por réplica em campo", "Microestrutura sem retirar o equipamento de operação"],
    ["Dureza e espectrometria portáteis", "Identificação do material no local (PMI)"],
  ] },
  { t: "Soldagem", rows: [
    ["Qualificação de procedimento de soldagem", "Ensaios exigidos por ASME, AWS e normas de projeto"],
    ["Avaliação de juntas soldadas", "Macrografia, dureza, dobramento e tração da junta"],
  ] },
];

export function Analyses() {
  const [tab, setTab] = useState(0);
  const g = GROUPS[tab]!;
  return (
    <section className="py-20 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">O que conseguimos investigar</p>
            <Title light="Análises" bold="disponíveis" />
          </div>
          <p className="max-w-sm text-muted-foreground">Indicamos a combinação certa de análises para cada caso, sem ensaio desnecessário.</p>
        </div>
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {GROUPS.map((x, i) => (
            <button key={x.t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === i ? "bg-navy text-white" : "bg-[#EDEBE6] text-navy hover:bg-navy/10"}`}>
              {x.t} <span className={`ml-1 text-xs ${tab === i ? "text-amber" : "text-navy/40"}`}>{x.rows.length}</span>
            </button>
          ))}
        </div>
        <div key={tab} className="mt-6 overflow-hidden rounded-2xl border border-navy/10 bg-white animate-in fade-in duration-500">
          <div className="hidden grid-cols-[1fr_1.3fr] border-b border-navy/10 bg-navy/[0.03] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-steel md:grid">
            <span>Análise</span><span>Para que serve</span>
          </div>
          <ul>
            {g.rows.map(([a, b]) => (
              <li key={a} className="grid gap-1 border-b border-navy/10 px-6 py-4 last:border-0 md:grid-cols-[1fr_1.3fr] md:gap-6">
                <span className="font-display text-lg font-bold text-navy">{a}</span>
                <span className="text-muted-foreground">{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Ensaios executados em laboratórios parceiros, com acreditação ISO/IEC 17025 quando exigida.</p>
      </Container>
    </section>
  );
}
