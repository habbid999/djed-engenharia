import type { ServiceSlug } from "@/lib/site";

const N = "#0E2236", S = "#2F6F9F", A = "#E08A1E", L = "#9DC1DD", G = "#F4F2EE";
const t = { fontFamily: "Barlow, sans-serif", fontSize: 11, fill: N } as const;
const tb = { ...t, fontWeight: 700 } as const;

function Tag({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return <text x={x} y={y} textAnchor={anchor} style={t}>{children}</text>;
}
function Dot({ x, y }: { x: number; y: number }) { return <circle cx={x} cy={y} r={3} fill={A} />; }

function Pmoc() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="Esquema do PMOC: edifício climatizado, plano de manutenção e registros">
      <rect x="20" y="30" width="120" height="140" fill={G} stroke={N} strokeWidth="2" />
      {[50, 90, 130].map((y) => (
        <g key={y}>
          <rect x="34" y={y} width="44" height="14" rx="2" fill="#fff" stroke={S} strokeWidth="1.5" />
          <path d={`M40 ${y + 20} q4 4 8 0 q4 -4 8 0 q4 4 8 0`} fill="none" stroke={L} strokeWidth="1.5" />
        </g>
      ))}
      <Tag x={82} y={61}>Splits</Tag><Tag x={82} y={101}>Cassete</Tag><Tag x={82} y={141}>Self/VRF</Tag>
      <path d="M145 100 H185" stroke={A} strokeWidth="2" markerEnd="url(#ar)" />
      <rect x="190" y="40" width="70" height="95" fill="#fff" stroke={N} strokeWidth="2" />
      <text x="225" y="58" textAnchor="middle" style={tb}>PMOC</text>
      {[72, 86, 100, 114].map((y) => <line key={y} x1="200" x2="250" y1={y} y2={y} stroke={L} strokeWidth="2" />)}
      <rect x="200" y="140" width="50" height="16" fill={A} /><text x="225" y="152" textAnchor="middle" style={{ ...tb, fill: "#fff" }}>ART</text>
      <path d="M265 90 H290" stroke={A} strokeWidth="2" markerEnd="url(#ar)" />
      <rect x="292" y="62" width="40" height="56" fill={G} stroke={S} strokeWidth="1.5" />
      {[76, 90, 104].map((y) => <path key={y} d={`M298 ${y} l4 4 l8 -8`} fill="none" stroke={S} strokeWidth="1.8" />)}
      <Tag x={312} y={132} anchor="middle">Registros</Tag>
      <Tag x={80} y={185} anchor="middle">Inventário do edifício</Tag>
      <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill={A} /></marker></defs>
    </svg>
  );
}

function Nr13() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="Esquema de vaso de pressão com válvula de segurança, manômetro e placa de identificação">
      <rect x="70" y="70" width="170" height="70" rx="35" fill={G} stroke={N} strokeWidth="2.5" />
      <line x1="95" y1="140" x2="90" y2="165" stroke={N} strokeWidth="3" /><line x1="215" y1="140" x2="220" y2="165" stroke={N} strokeWidth="3" />
      <rect x="40" y="55" width="40" height="30" fill="#fff" stroke={S} strokeWidth="1.5" />
      <rect x="45" y="85" width="30" height="20" fill={S} />
      <Tag x={60} y={48} anchor="middle">Compressor</Tag>
      <line x1="140" y1="70" x2="140" y2="45" stroke={N} strokeWidth="2.5" />
      <rect x="132" y="30" width="16" height="16" fill={A} />
      <Dot x={140} y={30} /><Tag x={152} y={30}>Válvula de segurança</Tag>
      <line x1="195" y1="70" x2="195" y2="52" stroke={N} strokeWidth="2.5" />
      <circle cx="195" cy="44" r="10" fill="#fff" stroke={N} strokeWidth="2" /><line x1="195" y1="44" x2="201" y2="39" stroke={A} strokeWidth="2" />
      <Tag x={210} y={58}>Manômetro</Tag>
      <rect x="140" y="95" width="40" height="22" fill="#fff" stroke={S} strokeWidth="1.5" />
      <line x1="145" y1="102" x2="175" y2="102" stroke={L} strokeWidth="2" /><line x1="145" y1="110" x2="168" y2="110" stroke={L} strokeWidth="2" />
      <Tag x={160} y={132} anchor="middle">Placa de identificação</Tag>
      <rect x="262" y="88" width="68" height="62" fill="#fff" stroke={N} strokeWidth="2" />
      <text x="296" y="104" textAnchor="middle" style={tb}>Prontuário</text>
      {[116, 128, 140].map((y) => <line key={y} x1="270" x2="322" y1={y} y2={y} stroke={L} strokeWidth="2" />)}
      <path d="M244 110 H258" stroke={A} strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

function Nr12() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="Esquema de máquina com proteções, parada de emergência e zona de perigo">
      <rect x="60" y="60" width="160" height="80" fill={G} stroke={N} strokeWidth="2.5" />
      <circle cx="140" cy="100" r="24" fill="#fff" stroke={N} strokeWidth="2" />
      {[0, 45, 90, 135].map((r) => <line key={r} x1="140" y1="80" x2="140" y2="120" stroke={S} strokeWidth="2" transform={`rotate(${r} 140 100)`} />)}
      <rect x="104" y="64" width="72" height="72" fill="none" stroke={A} strokeWidth="2" strokeDasharray="5 4" />
      <Tag x={140} y={54} anchor="middle">Zona de perigo</Tag>
      <rect x="40" y="50" width="200" height="100" fill="none" stroke={S} strokeWidth="1.5" />
      <Tag x={40} y={165}>Proteção fixa / móvel com intertravamento</Tag>
      <circle cx="270" cy="80" r="16" fill="#C62828" stroke={N} strokeWidth="2" />
      <rect x="258" y="96" width="24" height="18" fill="#F2C200" stroke={N} strokeWidth="1.5" />
      <Tag x={270} y={130} anchor="middle">Parada de</Tag><Tag x={270} y={143} anchor="middle">emergência</Tag>
      <path d="M240 82 H252" stroke={A} strokeWidth="2" />
      <rect x="230" y="20" width="95" height="24" fill="#fff" stroke={N} strokeWidth="1.5" />
      <text x="277" y="36" textAnchor="middle" style={tb}>Análise de risco</text>
    </svg>
  );
}

function Nr11() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="Esquema de içamento com guindaste, raio de operação, carga e área isolada">
      <rect x="30" y="140" width="90" height="24" fill={S} />
      <circle cx="50" cy="168" r="8" fill={N} /><circle cx="100" cy="168" r="8" fill={N} />
      <line x1="75" y1="140" x2="230" y2="40" stroke={N} strokeWidth="5" />
      <line x1="230" y1="40" x2="230" y2="105" stroke={N} strokeWidth="1.5" />
      <rect x="212" y="105" width="36" height="28" fill={A} />
      <path d="M230 105 L216 118 M230 105 L244 118" stroke={N} strokeWidth="1.5" />
      <Tag x={254} y={118}>Carga e</Tag><Tag x={254} y={131}>acessórios</Tag>
      <path d="M75 175 H230" stroke={L} strokeWidth="1.5" />
      <line x1="230" y1="170" x2="230" y2="180" stroke={L} strokeWidth="1.5" />
      <Tag x={152} y={188} anchor="middle">Raio de operação</Tag>
      <path d="M140 60 A90 90 0 0 1 200 100" fill="none" stroke={A} strokeWidth="1.5" strokeDasharray="4 4" />
      <Tag x={120} y={52}>Ângulo da lança</Tag>
      <rect x="196" y="140" width="80" height="28" fill="none" stroke="#C62828" strokeWidth="1.5" strokeDasharray="6 4" />
      <Tag x={282} y={158}>Área isolada</Tag>
      <rect x="242" y="16" width="94" height="26" fill="#fff" stroke={N} strokeWidth="1.5" />
      <text x="289" y="33" textAnchor="middle" style={tb}>Plano de rigging</text>
    </svg>
  );
}

function Rt() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="Esquema da responsabilidade técnica: empresa, engenheiro responsável e CREA">
      <rect x="20" y="60" width="90" height="70" fill={G} stroke={N} strokeWidth="2" />
      <text x="65" y="90" textAnchor="middle" style={tb}>Sua empresa</text>
      <Tag x={65} y={106} anchor="middle">executa os</Tag><Tag x={65} y={119} anchor="middle">serviços</Tag>
      <circle cx="170" cy="78" r="16" fill="#fff" stroke={N} strokeWidth="2" />
      <path d="M146 128 q24 -36 48 0z" fill={S} />
      <rect x="160" y="58" width="20" height="6" fill={A} />
      <text x="170" y="148" textAnchor="middle" style={tb}>Engenheiro RT</text>
      <rect x="250" y="60" width="70" height="70" fill="#fff" stroke={N} strokeWidth="2" />
      <text x="285" y="100" textAnchor="middle" style={tb}>CREA</text>
      <path d="M112 95 H140" stroke={A} strokeWidth="2" markerEnd="url(#ar2)" />
      <path d="M200 95 H246" stroke={A} strokeWidth="2" markerEnd="url(#ar2)" />
      <Tag x={223} y={88} anchor="middle">registro</Tag>
      <path d="M170 160 v14 H65 v-40" fill="none" stroke={S} strokeWidth="1.5" strokeDasharray="4 3" />
      <Tag x={118} y={186} anchor="middle">ARTs e acompanhamento mensal</Tag>
      <defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill={A} /></marker></defs>
    </svg>
  );
}

function Projetos() {
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label="Esquema de projetos: estrutura metálica, rede de gás e combate a incêndio">
      <path d="M20 150 L20 80 L80 50 L140 80 L140 150" fill="none" stroke={N} strokeWidth="2.5" />
      {[40, 60, 80, 100, 120].map((x) => <line key={x} x1={x} y1="150" x2={x} y2={x < 80 ? 80 - (80 - x) * 0.5 : 80 - (x - 80) * 0.5 + 0} stroke={L} strokeWidth="1.5" />)}
      <path d="M20 80 L140 80" stroke={S} strokeWidth="2" />
      <Tag x={80} y={170} anchor="middle">Estrutura metálica</Tag>
      <rect x="165" y="95" width="26" height="50" rx="10" fill={A} stroke={N} strokeWidth="1.5" />
      <path d="M191 110 H230 V70" fill="none" stroke={A} strokeWidth="3" />
      <Tag x={178} y={170} anchor="middle">Central GLP</Tag>
      <path d="M250 150 V60 H320" fill="none" stroke="#C62828" strokeWidth="3" />
      {[270, 295, 318].map((x) => <g key={x}><line x1={x} y1="60" x2={x} y2="72" stroke="#C62828" strokeWidth="2" /><path d={`M${x - 6} 78 l6 -6 l6 6`} fill="none" stroke="#C62828" strokeWidth="1.5" /></g>)}
      <rect x="240" y="140" width="20" height="20" fill="#fff" stroke="#C62828" strokeWidth="2" />
      <Tag x={285} y={170} anchor="middle">Hidrantes e sprinklers</Tag>
      <rect x="150" y="20" width="90" height="24" fill="#fff" stroke={N} strokeWidth="1.5" />
      <text x="195" y="36" textAnchor="middle" style={tb}>Memorial + ART</text>
    </svg>
  );
}

export const DIAGRAMS: Record<ServiceSlug, () => JSX.Element> = {
  "/pmoc": Pmoc, "/laudo-nr-13": Nr13, "/laudo-nr-12": Nr12,
  "/icamento-nr-11": Nr11, "/responsavel-tecnico": Rt, "/projetos-art": Projetos,
};
