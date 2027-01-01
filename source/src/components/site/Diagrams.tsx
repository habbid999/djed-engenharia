import type React from "react";
import type { ReactNode } from "react";
import { areaOf, type AreaSlug, type ServiceSlug } from "@/lib/site";

// Esquemas em estilo de prancha técnica: linhas finas, cotas, balões numerados e legenda.
const BG = "#0E2236", LN = "#9DC1DD", DIM = "#4F7597", AC = "#E08A1E", TX = "#C9DCEB";
const mono = { fontFamily: "Barlow, sans-serif", letterSpacing: "0.08em" } as const;

function Frame({ code, title, legend, children }: { code: string; title: string; legend: string[]; children: ReactNode }) {
  const id = `g-${code}`;
  return (
    <svg viewBox="0 0 400 230" role="img" aria-label={`${title}: ${legend.join(", ")}`} style={{ display: "block", width: "100%", height: "auto", background: BG }}>
      <defs>
        <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#17324D" strokeWidth="0.6" /></pattern>
        <marker id={`a-${code}`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 2 L10 5 L0 8z" fill={DIM} /></marker>
      </defs>
      <rect width="400" height="230" fill={`url(#${id})`} />
      <rect x="6" y="6" width="388" height="218" fill="none" stroke="#2A4B6B" strokeWidth="1" />
      <g>{children}</g>
      <line x1="272" y1="6" x2="272" y2="224" stroke="#2A4B6B" strokeWidth="1" />
      <text x="282" y="24" style={{ ...mono, fontSize: 8, fill: AC, fontWeight: 700 }}>LEGENDA</text>
      {legend.map((l, i) => (
        <g key={l} transform={`translate(282 ${40 + i * 21})`}>
          <circle cx="6" cy="-3" r="6.5" fill="none" stroke={AC} strokeWidth="1" />
          <text x="6" y="0" textAnchor="middle" style={{ ...mono, fontSize: 8, fill: AC, fontWeight: 700 }}>{i + 1}</text>
          <text x="18" y="0" style={{ fontFamily: "Barlow, sans-serif", letterSpacing: "0.03em", fontSize: 7.5, fill: TX }}>{l.toUpperCase()}</text>
        </g>
      ))}
      <rect x="272" y="190" width="122" height="34" fill="#102A45" stroke="#2A4B6B" />
      <text x="282" y="203" style={{ ...mono, fontSize: 6.5, fill: DIM }}>RICAP ENGENHARIA</text>
      <text x="386" y="203" textAnchor="end" style={{ ...mono, fontSize: 6.5, fill: DIM }}>{code}</text>
      <text x="282" y="217" style={{ fontFamily: "Barlow, sans-serif", letterSpacing: "0.02em", fontSize: 7.5, fill: TX, fontWeight: 700 }}>{title.toUpperCase()}</text>
    </svg>
  );
}

function B({ n, x, y, tx, ty }: { n: number; x: number; y: number; tx: number; ty: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={AC} strokeWidth="0.8" />
      <circle cx={x} cy={y} r="1.8" fill={AC} />
      <circle cx={tx} cy={ty} r="6.5" fill={BG} stroke={AC} strokeWidth="1" />
      <text x={tx} y={ty + 2.8} textAnchor="middle" style={{ ...mono, fontSize: 8, fill: AC, fontWeight: 700 }}>{n}</text>
    </g>
  );
}
function Dim({ x1, y1, x2, y2, label, code }: { x1: number; y1: number; x2: number; y2: number; label: string; code: string }) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={DIM} strokeWidth="0.8" markerStart={`url(#a-${code})`} markerEnd={`url(#a-${code})`} />
      <text x={mx} y={my - 3} textAnchor="middle" style={{ ...mono, fontSize: 7, fill: DIM }}>{label}</text>
    </g>
  );
}
const s = { fill: "none", stroke: LN, strokeWidth: 1.2 } as const;
const thin = { fill: "none", stroke: LN, strokeWidth: 0.7 } as const;

function Pmoc() {
  return (
    <Frame code="ESQ-01" title="PMOC" legend={["Condensadora", "Evaporadora", "Filtro / bandeja", "Rede frigorígena", "Plano + ART", "Registros"]}>
      {/* edifício em corte */}
      <rect x="22" y="40" width="150" height="150" {...s} />
      <line x1="22" y1="115" x2="172" y2="115" {...thin} />
      {/* evaporadoras */}
      <rect x="40" y="52" width="50" height="12" {...s} /><rect x="40" y="127" width="50" height="12" {...s} />
      <line x1="44" y1="61" x2="86" y2="61" {...thin} /><line x1="44" y1="136" x2="86" y2="136" {...thin} />
      {/* condensadoras na fachada */}
      <rect x="182" y="70" width="34" height="28" {...s} /><circle cx="199" cy="84" r="9" {...thin} />
      <rect x="182" y="145" width="34" height="28" {...s} /><circle cx="199" cy="159" r="9" {...thin} />
      {/* linhas frigoríficas */}
      <path d="M90 58 H130 V84 H182" {...thin} strokeDasharray="3 2" /><path d="M90 133 H130 V159 H182" {...thin} strokeDasharray="3 2" />
      {/* documento */}
      <rect x="110" y="160" width="40" height="24" fill="none" stroke={AC} strokeWidth="1" />
      <line x1="116" y1="168" x2="144" y2="168" stroke={AC} strokeWidth="0.6" /><line x1="116" y1="175" x2="138" y2="175" stroke={AC} strokeWidth="0.6" />
      <rect x="40" y="160" width="40" height="24" {...thin} />
      {[166, 172, 178].map((y) => <path key={y} d={`M44 ${y} l2 2 l4 -4`} {...thin} />)}
      <B n={1} x={199} y={84} tx={238} ty={60} /><B n={2} x={65} y={58} tx={65} ty={26} />
      <B n={3} x={80} y={64} tx={110} ty={26} /><B n={4} x={150} y={84} tx={150} ty={26} />
      <B n={5} x={150} y={172} tx={238} ty={185} /><B n={6} x={44} y={184} tx={44} ty={214} />
      <Dim x1={60} y1={200} x2={172} y2={200} label="ÁREA CLIMATIZADA" code="ESQ-01" />
    </Frame>
  );
}

function Nr13() {
  return (
    <Frame code="ESQ-02" title="Vaso de pressão" legend={["Válvula de segurança", "Manômetro", "Placa de identif.", "Dreno", "Entrada de ar", "Suportes / base"]}>
      <path d="M60 80 H190 A30 30 0 0 1 190 140 H60 A30 30 0 0 1 60 80 Z" {...s} />
      <line x1="60" y1="80" x2="60" y2="140" {...thin} strokeDasharray="4 2" /><line x1="190" y1="80" x2="190" y2="140" {...thin} strokeDasharray="4 2" />
      <line x1="30" y1="110" x2="220" y2="110" stroke={DIM} strokeWidth="0.5" strokeDasharray="10 3 2 3" />
      <line x1="100" y1="80" x2="100" y2="58" {...s} /><rect x="93" y="48" width="14" height="10" {...s} /><path d="M100 48 V40 M96 40 H104" {...s} />
      <line x1="150" y1="80" x2="150" y2="62" {...s} /><circle cx="150" cy="54" r="8" {...s} /><line x1="150" y1="54" x2="155" y2="50" stroke={AC} strokeWidth="1" />
      <rect x="112" y="98" width="30" height="18" {...thin} /><line x1="116" y1="104" x2="138" y2="104" {...thin} /><line x1="116" y1="110" x2="132" y2="110" {...thin} />
      <line x1="125" y1="140" x2="125" y2="156" {...s} /><path d="M120 156 H130" {...s} />
      <path d="M30 100 H45" {...s} /><path d="M30 96 V104" {...s} />
      <path d="M75 140 L68 170 M85 140 L92 170 M175 140 L168 170 M185 140 L192 170" {...s} /><line x1="55" y1="170" x2="205" y2="170" {...s} />
      <B n={1} x={100} y={45} tx={70} ty={28} /><B n={2} x={150} y={46} tx={182} ty={28} />
      <B n={3} x={140} y={107} tx={232} ty={98} /><B n={4} x={125} y={156} tx={150} ty={190} />
      <B n={5} x={38} y={100} tx={24} ty={70} /><B n={6} x={68} y={170} tx={40} ty={190} />
      <Dim x1={30} y1={208} x2={220} y2={208} label="COMPRIMENTO" code="ESQ-02" />
      <Dim x1={238} y1={80} x2={238} y2={140} label="" code="ESQ-02" />
      <text x="246" y="114" style={{ ...mono, fontSize: 7, fill: DIM }}>Ø</text>
    </Frame>
  );
}

function Nr12() {
  return (
    <Frame code="ESQ-03" title="Segurança de máquinas" legend={["Zona de perigo", "Proteção fixa", "Porta intertravada", "Parada de emergência", "Distância de seg.", "Painel de comando"]}>
      <rect x="70" y="70" width="110" height="80" {...s} />
      <circle cx="125" cy="110" r="22" {...s} /><circle cx="125" cy="110" r="4" {...s} />
      {[0, 60, 120].map((r) => <line key={r} x1="125" y1="90" x2="125" y2="130" {...thin} transform={`rotate(${r} 125 110)`} />)}
      <rect x="96" y="82" width="58" height="56" fill="none" stroke={AC} strokeWidth="1" strokeDasharray="4 3" />
      <rect x="45" y="50" width="160" height="120" fill="none" stroke={LN} strokeWidth="0.9" strokeDasharray="1 0" />
      <path d="M45 120 V170 H95" fill="none" stroke={LN} strokeWidth="2" />
      <path d="M205 80 V130" fill="none" stroke={LN} strokeWidth="2.4" /><rect x="200" y="100" width="10" height="10" {...thin} />
      <rect x="220" y="125" width="22" height="40" {...s} /><circle cx="231" cy="137" r="5" fill="none" stroke={AC} strokeWidth="1.4" />
      <line x1="224" y1="152" x2="238" y2="152" {...thin} /><line x1="224" y1="158" x2="238" y2="158" {...thin} />
      <B n={1} x={150} y={88} tx={150} ty={34} /><B n={2} x={70} y={170} tx={40} ty={200} />
      <B n={3} x={205} y={90} tx={238} ty={70} /><B n={4} x={236} y={137} tx={258} ty={112} />
      <B n={6} x={231} y={165} tx={231} ty={200} />
      <Dim x1={180} y1={186} x2={205} y2={186} label="" code="ESQ-03" />
      <B n={5} x={192} y={186} tx={170} ty={205} />
    </Frame>
  );
}

function Nr11() {
  return (
    <Frame code="ESQ-04" title="Plano de rigging" legend={["Lança", "Ângulo de operação", "Raio de operação", "Carga e acessórios", "Patolas / apoio", "Área isolada"]}>
      <rect x="26" y="150" width="80" height="20" {...s} /><rect x="80" y="132" width="26" height="18" {...s} />
      <circle cx="42" cy="176" r="7" {...thin} /><circle cx="92" cy="176" r="7" {...thin} />
      <path d="M20 170 V184 H32 M114 170 V184 H102" {...s} />
      <path d="M60 148 L210 52" fill="none" stroke={LN} strokeWidth="3" /><path d="M60 148 L210 52" fill="none" stroke={BG} strokeWidth="1.2" />
      <line x1="210" y1="52" x2="210" y2="112" {...thin} />
      <path d="M210 112 L198 124 M210 112 L222 124" {...thin} />
      <rect x="194" y="124" width="32" height="24" fill="none" stroke={AC} strokeWidth="1.2" />
      <line x1="194" y1="124" x2="226" y2="148" stroke={AC} strokeWidth="0.6" /><line x1="226" y1="124" x2="194" y2="148" stroke={AC} strokeWidth="0.6" />
      <path d="M96 148 A40 40 0 0 0 92 126" {...thin} />
      <rect x="178" y="160" width="64" height="28" fill="none" stroke={AC} strokeWidth="0.9" strokeDasharray="5 3" />
      <Dim x1={60} y1={202} x2={210} y2={202} label="RAIO" code="ESQ-04" />
      <B n={1} x={140} y={97} tx={128} ty={60} /><B n={2} x={95} y={134} tx={120} ty={150} />
      <B n={4} x={226} y={136} tx={252} ty={110} /><B n={5} x={20} y={182} tx={14} ty={150} />
      <B n={6} x={242} y={174} tx={258} ty={190} />
      <B n={3} x={135} y={202} tx={135} ty={218} />
    </Frame>
  );
}

const box = (x: number, y: number, w: number, h: number, t1: string, t2?: string, hl?: boolean) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={hl ? AC : LN} strokeWidth={hl ? 1.3 : 1.1} />
    <text x={x + w / 2} y={y + h / 2 - (t2 ? 2 : -3)} textAnchor="middle" style={{ ...mono, fontSize: 8, fill: hl ? AC : TX, fontWeight: 700 }}>{t1}</text>
    {t2 && <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" style={{ ...mono, fontSize: 7, fill: DIM }}>{t2}</text>}
  </g>
);

function Rt() {
  return (
    <Frame code="ESQ-05" title="Resp. técnica (RT)" legend={["Empresa", "Engenheiro RT", "Registro no CREA", "Serviços executados", "ARTs emitidas", "Acompanhamento"]}>
      {box(20, 30, 80, 38, "EMPRESA", "CNPJ")}
      {box(150, 30, 90, 38, "ENGENHEIRO RT", "CONTRATO", true)}
      {box(150, 120, 90, 38, "CREA", "REGISTRO / ART")}
      {box(20, 120, 80, 38, "SERVIÇOS", "CAMPO")}
      <line x1="100" y1="49" x2="150" y2="49" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-05)" />
      <line x1="195" y1="68" x2="195" y2="120" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-05)" />
      <line x1="60" y1="68" x2="60" y2="120" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-05)" />
      <line x1="150" y1="139" x2="100" y2="139" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-05)" />
      <path d="M195 158 V190 H60 V158" fill="none" stroke={AC} strokeWidth="0.9" strokeDasharray="4 3" markerEnd="url(#a-ESQ-05)" />
      <B n={1} x={20} y={40} tx={12} ty={22} /><B n={2} x={240} y={40} tx={256} ty={22} />
      <B n={3} x={240} y={140} tx={256} ty={120} /><B n={4} x={20} y={140} tx={12} ty={168} />
      <B n={5} x={125} y={139} tx={125} ty={110} /><B n={6} x={128} y={190} tx={128} ty={210} />
    </Frame>
  );
}

function Falhas() {
  const lab = (y: number, t: string) => (<g><rect x="168" y={y} width="84" height="22" fill="none" stroke={LN} strokeWidth="1" /><text x="210" y={y + 14} textAnchor="middle" style={{ ...mono, fontSize: 7, fill: TX, fontWeight: 700 }}>{t}</text></g>);
  return (
    <Frame code="ESQ-07" title="Análise de falhas" legend={["Peça fraturada", "Origem da trinca", "Marcas de fadiga", "Amostra embutida", "Ensaios de laboratório", "Causa raiz"]}>
      <path d="M18 60 H70 L76 52 L82 66 L88 54 L92 60 V100 L86 108 L80 94 L74 106 L70 100 H18 Z" {...s} />
      <line x1="18" y1="80" x2="64" y2="80" stroke={DIM} strokeWidth="0.6" strokeDasharray="6 2 1 2" />
      <ellipse cx="62" cy="160" rx="34" ry="34" {...s} />
      {[9, 17, 25].map((r) => <path key={r} d={`M${62 - r} 194 A${r} ${r} 0 0 1 ${62 + r} 194`} {...thin} />)}
      <circle cx="62" cy="193" r="2.5" fill={AC} />
      <path d="M92 80 Q120 80 120 120 Q120 160 96 160" fill="none" stroke={DIM} strokeWidth="0.8" strokeDasharray="3 2" markerEnd="url(#a-ESQ-07)" />
      <rect x="118" y="60" width="30" height="24" rx="3" {...s} /><rect x="126" y="64" width="14" height="6" fill={AC} opacity="0.7" />
      <line x1="148" y1="72" x2="166" y2="72" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-07)" />
      {lab(30, "METALOGRAFIA")}{lab(58, "COMPOSIÇÃO QUÍMICA")}{lab(86, "DUREZA / TRAÇÃO")}{lab(114, "FLEXÃO / OUTROS")}
      <line x1="210" y1="136" x2="210" y2="168" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-07)" />
      <rect x="168" y="170" width="84" height="26" fill="none" stroke={AC} strokeWidth="1.3" /><text x="210" y="186" textAnchor="middle" style={{ ...mono, fontSize: 8, fill: AC, fontWeight: 700 }}>CAUSA RAIZ</text>
      <B n={1} x={40} y={60} tx={40} ty={38} /><B n={2} x={62} y={193} tx={22} ty={210} />
      <B n={3} x={80} y={176} tx={112} ty={210} /><B n={4} x={133} y={84} tx={133} ty={106} />
      <B n={5} x={252} y={70} tx={262} ty={20} /><B n={6} x={252} y={183} tx={262} ty={210} />
    </Frame>
  );
}

function Projetos() {
  return (
    <Frame code="ESQ-06" title="Projetos com ART" legend={["Treliça / cobertura", "Pilares metálicos", "Central de GLP", "Rede de gás", "Rede de incêndio", "Sprinklers"]}>
      <path d="M20 90 L95 50 L170 90" {...s} />
      <line x1="20" y1="90" x2="170" y2="90" {...s} />
      {[45, 70, 95, 120, 145].map((x, i) => <line key={x} x1={x} y1="90" x2={i < 2 ? x + 12.5 : i === 2 ? 95 : x - 12.5} y2={x < 95 ? 90 - (x + 12.5 - 20) * 0.533 : x === 95 ? 50 : 90 - (170 - x + 12.5) * 0.533} {...thin} />)}
      <line x1="20" y1="90" x2="20" y2="180" {...s} /><line x1="170" y1="90" x2="170" y2="180" {...s} /><line x1="10" y1="180" x2="250" y2="180" {...s} />
      <path d="M40 104 H150" fill="none" stroke="#E06A5A" strokeWidth="1.2" />
      {[60, 95, 130].map((x) => <g key={x}><line x1={x} y1="104" x2={x} y2="112" stroke="#E06A5A" strokeWidth="1" /><path d={`M${x - 5} 116 l5 -4 l5 4`} fill="none" stroke="#E06A5A" strokeWidth="0.9" /></g>)}
      <path d="M150 104 V170 H160" fill="none" stroke="#E06A5A" strokeWidth="1.2" />
      <rect x="200" y="135" width="16" height="40" rx="6" fill="none" stroke={AC} strokeWidth="1.2" /><rect x="222" y="135" width="16" height="40" rx="6" fill="none" stroke={AC} strokeWidth="1.2" />
      <path d="M208 135 V125 H170" fill="none" stroke={AC} strokeWidth="1" strokeDasharray="4 2" />
      <B n={1} x={95} y={50} tx={95} ty={28} /><B n={2} x={20} y={140} tx={10} ty={115} />
      <B n={3} x={230} y={150} tx={252} ty={120} /><B n={4} x={185} y={125} tx={188} ty={100} />
      <B n={5} x={150} y={140} tx={124} ty={150} /><B n={6} x={60} y={116} tx={60} ty={140} />
      <Dim x1={20} y1={200} x2={170} y2={200} label="VÃO" code="ESQ-06" />
    </Frame>
  );
}

function Industrial() {
  return (
    <Frame code="ESQ-08" title="Melhoria industrial" legend={["Dados e visita", "Gargalos e perdas", "Prioridades", "Especificação", "Execução e testes", "Resultado medido"]}>
      {box(16, 46, 66, 38, "PROCESSO", "LEVANTAR")}
      {box(98, 46, 66, 38, "CAUSAS", "ANALISAR")}
      {box(180, 46, 66, 38, "PLANO", "PRIORIZAR")}
      {box(180, 126, 66, 38, "SOLUÇÃO", "ESPECIFICAR")}
      {box(98, 126, 66, 38, "EXECUÇÃO", "ACOMPANHAR")}
      {box(16, 126, 66, 38, "GANHO", "MEDIR", true)}
      <path d="M82 65 H97" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-08)" />
      <path d="M164 65 H179" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-08)" />
      <path d="M213 84 V125" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-08)" />
      <path d="M180 145 H165" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-08)" />
      <path d="M98 145 H83" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-08)" />
      <path d="M49 126 V85" fill="none" stroke={AC} strokeWidth="0.9" strokeDasharray="4 3" markerEnd="url(#a-ESQ-08)" />
      <B n={1} x={49} y={46} tx={49} ty={30} />
      <B n={2} x={131} y={46} tx={131} ty={30} />
      <B n={3} x={213} y={46} tx={213} ty={30} />
      <B n={4} x={213} y={164} tx={213} ty={180} />
      <B n={5} x={131} y={164} tx={131} ty={180} />
      <B n={6} x={49} y={164} tx={49} ty={180} />
      <text x="131" y="212" textAnchor="middle" style={{ ...mono, fontSize: 7, fill: DIM }}>MELHORIA CONTÍNUA</text>
    </Frame>
  );
}

function Manutencao() {
  return (
    <Frame code="ESQ-09" title="Ciclo do PCM" legend={["Cadastro", "Criticidade", "Plano preventivo", "Programação", "Ordem de serviço", "MTBF / MTTR"]}>
      {box(16, 46, 66, 38, "ATIVOS", "CADASTRAR")}
      {box(98, 46, 66, 38, "RISCO", "CLASSIFICAR")}
      {box(180, 46, 66, 38, "PLANO", "PLANEJAR")}
      {box(180, 126, 66, 38, "AGENDA", "PROGRAMAR")}
      {box(98, 126, 66, 38, "SERVIÇO", "EXECUTAR")}
      {box(16, 126, 66, 38, "DADOS", "ANALISAR", true)}
      <path d="M82 65 H97" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-09)" />
      <path d="M164 65 H179" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-09)" />
      <path d="M213 84 V125" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-09)" />
      <path d="M180 145 H165" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-09)" />
      <path d="M98 145 H83" fill="none" stroke={DIM} strokeWidth="0.9" markerEnd="url(#a-ESQ-09)" />
      <path d="M49 126 V85" fill="none" stroke={AC} strokeWidth="0.9" strokeDasharray="4 3" markerEnd="url(#a-ESQ-09)" />
      <B n={1} x={49} y={46} tx={49} ty={30} />
      <B n={2} x={131} y={46} tx={131} ty={30} />
      <B n={3} x={213} y={46} tx={213} ty={30} />
      <B n={4} x={213} y={164} tx={213} ty={180} />
      <B n={5} x={131} y={164} tx={131} ty={180} />
      <B n={6} x={49} y={164} tx={49} ty={180} />
      <text x="131" y="212" textAnchor="middle" style={{ ...mono, fontSize: 7, fill: DIM }}>MELHORIA CONTÍNUA</text>
    </Frame>
  );
}

const BY_AREA: Record<AreaSlug, () => React.JSX.Element> = {
  "/pmoc": Pmoc, "/laudo-nr-13": Nr13, "/laudo-nr-12": Nr12,
  "/icamento-nr-11": Nr11, "/responsavel-tecnico": Rt, "/pericias": Falhas, "/engenharia-industrial": Industrial, "/consultoria-gestao-manutencao": Manutencao,
};
/** Esquema do serviço (usa o da área quando o serviço não tem um próprio). */
export const DIAGRAMS = new Proxy({} as Record<ServiceSlug, () => React.JSX.Element>, { get: (_t, k: string) => k === "/projetos-art" ? Projetos : BY_AREA[areaOf(k as ServiceSlug)] });
