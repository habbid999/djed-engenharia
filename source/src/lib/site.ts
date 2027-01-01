/** Número do WhatsApp com DDI e DDD, só dígitos (ex.: "5511999999999"). Vazio = botões de WhatsApp ocultos. */
export const WHATSAPP_NUMBER = "55XXXXXXXXXXX"; // TODO: trocar pelo número novo
export const WHATSAPP_DISPLAY = "+55 XX XXXXX-XXXX";
/** Vira true sozinho quando o número real (só dígitos) for preenchido acima. */
export const HAS_WA = /^\d{12,13}$/.test(WHATSAPP_NUMBER);

/** Link do WhatsApp; sem número, leva para a página de orçamento. */
export function waLink(message = "Olá! Quero um orçamento com a Ricap Engenharia.") {
  return HAS_WA ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` : `${import.meta.env.BASE_URL}orcamento`;
}
export const waAttrs = HAS_WA ? { target: "_blank", rel: "noopener noreferrer" } : {};

export type AreaSlug = "/pmoc" | "/laudo-nr-13" | "/laudo-nr-12" | "/icamento-nr-11" | "/responsavel-tecnico" | "/pericias" | "/engenharia-industrial" | "/consultoria-gestao-manutencao";
export type SubSlug =
  | "/qualidade-do-ar" | "/projeto-climatizacao-exaustao" | "/plh-nr-13" | "/linha-de-vida-nr-35"
  | "/projetos-art" | "/projeto-maquinas-dispositivos" | "/redes-ar-comprimido-utilidades" | "/modelagem-3d-as-built" | "/analise-de-falhas" | "/ensaios-mecanicos" | "/caracterizacao-de-materiais" | "/selecao-de-materiais";
export type ServiceSlug = AreaSlug | SubSlug;

export interface Service { path: ServiceSlug; short: string; title: string; summary: string; waName: string; parent?: AreaSlug; }

/** As áreas exibidas na página inicial. */
export const SERVICES: Service[] = [
  { path: "/pmoc", short: "Climatização e PMOC", title: "PMOC e responsabilidade técnica em climatização", summary: "PMOC com ART, qualidade do ar e projetos de climatização e exaustão.", waName: "PMOC" },
  { path: "/laudo-nr-13", short: "Vasos de pressão NR-13", title: "Laudo NR-13: vasos de pressão, caldeiras e compressores", summary: "Inspeção, prontuário e laudo com ART.", waName: "laudo NR-13" },
  { path: "/laudo-nr-12", short: "Máquinas NR-12", title: "Laudo NR-12: segurança em máquinas", summary: "Inventário, análise de risco e laudo de conformidade ou adequação.", waName: "laudo NR-12" },
  { path: "/icamento-nr-11", short: "Içamento e altura", title: "Laudo de içamento NR-11 e plano de rigging", summary: "Munck, guindastes, pontes rolantes, rigging e linha de vida NR-35.", waName: "laudo de içamento NR-11" },
  { path: "/responsavel-tecnico", short: "Apoio a empresas técnicas", title: "Apoio a empresas técnicas: RT no CREA, ARTs e licitações", summary: "Engenheiro responsável técnico, ARTs dos contratos e apoio em licitações.", waName: "responsável técnico no CREA" },
  { path: "/pericias", short: "Perícias e análise de falhas", title: "Perícias técnicas e análise de falhas", summary: "Laudos periciais, causa raiz de falhas e ensaios em laboratórios parceiros.", waName: "perícia técnica" },
  { path: "/engenharia-industrial", short: "Engenharia Industrial", title: "Engenharia Industrial: melhoria de processos e equipamentos", summary: "Diagnóstico de gargalos, modernização de máquinas, utilidades e instalações, com ART.", waName: "engenharia industrial" },
  { path: "/consultoria-gestao-manutencao", short: "Gestão de Manutenção", title: "Consultoria em Gestão de Manutenção", summary: "Plano preventivo, PCM, criticidade de ativos e indicadores, com acompanhamento mensal.", waName: "consultoria em gestão de manutenção" },
];

/** Serviços específicos, cada um ligado a uma área. */
export const SUBSERVICES: Service[] = [
  { path: "/qualidade-do-ar", parent: "/pmoc", short: "Qualidade do ar interior", title: "Laudo de qualidade do ar interior", summary: "Avaliação do ar em ambientes climatizados, com laboratório parceiro e ART.", waName: "laudo de qualidade do ar" },
  { path: "/projeto-climatizacao-exaustao", parent: "/pmoc", short: "Projeto de climatização e exaustão", title: "Projeto de climatização, ventilação e exaustão", summary: "Carga térmica, dimensionamento, exaustão de cozinhas e renovação de ar.", waName: "projeto de climatização e exaustão" },
  { path: "/plh-nr-13", parent: "/laudo-nr-13", short: "PLH para empresas de inspeção", title: "PLH e responsável técnico para empresas de inspeção NR-13", summary: "Engenheiro PLH para empresas que já fazem inspeções, ensaios e testes com técnicos próprios.", waName: "PLH para inspeções NR-13" },
  { path: "/linha-de-vida-nr-35", parent: "/icamento-nr-11", short: "Linha de vida NR-35", title: "Linha de vida e pontos de ancoragem NR-35", summary: "Projeto, inspeção e laudo de sistemas de ancoragem para trabalho em altura.", waName: "linha de vida NR-35" },
  { path: "/analise-de-falhas", parent: "/pericias", short: "Análise de falhas", title: "Análise de falhas e caracterização de materiais", summary: "Causa raiz de quebras e trincas, com ensaios em laboratórios parceiros.", waName: "análise de falha" },
  { path: "/ensaios-mecanicos", parent: "/pericias", short: "Ensaios mecânicos", title: "Ensaios mecânicos de materiais", summary: "Dureza, tração, flexão e impacto, com resultados comparados à especificação.", waName: "ensaio mecânico" },
  { path: "/caracterizacao-de-materiais", parent: "/pericias", short: "Caracterização de materiais", title: "Caracterização de materiais: metalografia e composição química", summary: "Microestrutura e composição do material para confirmar o que foi comprado ou fabricado.", waName: "caracterização de material" },
  { path: "/selecao-de-materiais", parent: "/pericias", short: "Seleção de materiais", title: "Consultoria em seleção de materiais", summary: "O material certo para a peça, pesando requisitos, fabricação e custo.", waName: "seleção de material" },
  { path: "/projeto-maquinas-dispositivos", parent: "/engenharia-industrial", short: "Máquinas e dispositivos", title: "Projeto de máquinas e dispositivos", summary: "Máquinas especiais, dispositivos de fabricação e adequações, com memorial de cálculo.", waName: "projeto de máquina ou dispositivo" },
  { path: "/redes-ar-comprimido-utilidades", parent: "/engenharia-industrial", short: "Ar comprimido e utilidades", title: "Projeto de redes de ar comprimido e utilidades", summary: "Ar comprimido, vapor, água industrial, hidráulica e pneumática.", waName: "projeto de rede de utilidades" },
  { path: "/projetos-art", parent: "/engenharia-industrial", short: "Estruturas, gás e incêndio", title: "Projetos e ART: estruturas, gás e incêndio", summary: "Estruturas metálicas, GLP, GNV e sistemas de combate a incêndio.", waName: "projeto com ART" },
  { path: "/modelagem-3d-as-built", parent: "/engenharia-industrial", short: "Modelagem 3D e as built", title: "Modelagem 3D, as built e engenharia reversa", summary: "Levantamento em campo, desenhos atualizados e modelos 3D de peças e instalações.", waName: "modelagem 3D ou as built" },
];

export const ALL_SERVICES: Service[] = [...SERVICES, ...SUBSERVICES];
export const findService = (p: string) => ALL_SERVICES.find((s) => s.path === p);
export const areaOf = (p: ServiceSlug): AreaSlug => (findService(p)?.parent ?? p) as AreaSlug;
export const childrenOf = (area: AreaSlug) => SUBSERVICES.filter((s) => s.parent === area);

export const CITIES: { state: string; cities: string }[] = [
  { state: "Paraíba", cities: "João Pessoa, Campina Grande, Santa Rita, Patos e região" },
  { state: "Rio Grande do Norte", cities: "Natal, Parnamirim, Mossoró, Caicó e região" },
  { state: "Pernambuco", cities: "Recife, Jaboatão, Olinda, Caruaru, Petrolina e região" },
  { state: "São Paulo", cities: "Todo o estado: capital, Grande SP, Campinas, Ribeirão Preto, Sorocaba, São José dos Campos, Santos e interior" },
  { state: "Paraná", cities: "Curitiba, Londrina, Maringá, Ponta Grossa, Cascavel e região" },
  { state: "Santa Catarina", cities: "Florianópolis, Joinville, Blumenau, Chapecó e região" },
  { state: "Goiás", cities: "Goiânia, Aparecida de Goiânia, Anápolis, Rio Verde e região" },
  { state: "Mato Grosso do Sul", cities: "Campo Grande, Dourados, Três Lagoas e região" },
  { state: "Amazonas", cities: "Manaus e região metropolitana" },
  { state: "Rondônia", cities: "Porto Velho, Ji-Paraná, Ariquemes, Vilhena e região" },
];
