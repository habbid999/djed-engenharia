export const WHATSAPP_NUMBER = "5584994747898";
export const WHATSAPP_DISPLAY = "+55 84 99474-7898";

export function waLink(message = "Olá! Quero um orçamento com a Ricap Engenharia.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type ServiceSlug = "/pmoc" | "/laudo-nr-13" | "/laudo-nr-12" | "/icamento-nr-11" | "/responsavel-tecnico" | "/projetos-art";

export interface Service { path: ServiceSlug; short: string; title: string; summary: string; waName: string; }

export const SERVICES: Service[] = [
  { path: "/pmoc", short: "PMOC e RT em climatização", title: "PMOC e responsabilidade técnica em climatização", summary: "Plano de Manutenção, Operação e Controle com ART, conforme a Lei 13.589/2018.", waName: "PMOC" },
  { path: "/laudo-nr-13", short: "Laudo NR-13", title: "Laudo NR-13: vasos de pressão, caldeiras e compressores", summary: "Inspeção de segurança, prontuário e laudo com ART.", waName: "laudo NR-13" },
  { path: "/laudo-nr-12", short: "Laudo NR-12", title: "Laudo NR-12: segurança em máquinas", summary: "Inventário, análise de risco e laudo de conformidade ou adequação.", waName: "laudo NR-12" },
  { path: "/icamento-nr-11", short: "Içamento NR-11 e rigging", title: "Laudo de içamento NR-11 e plano de rigging", summary: "Munck, guindastes, pontes rolantes, talhas, empilhadeiras e plano de rigging.", waName: "laudo de içamento NR-11" },
  { path: "/responsavel-tecnico", short: "Responsável técnico no CREA", title: "Responsável técnico no CREA", summary: "Um engenheiro assume a RT da sua empresa, com acompanhamento mensal.", waName: "responsável técnico no CREA" },
  { path: "/projetos-art", short: "Projetos e ART", title: "Projetos e ART", summary: "Estruturas metálicas, gás, GNV, combate a incêndio e máquinas sob medida.", waName: "projeto com ART" },
];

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
