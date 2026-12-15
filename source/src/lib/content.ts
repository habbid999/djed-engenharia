import type { ServiceSlug } from "./site";

export interface ServiceExtra {
  benefits: string[];
  steps: { t: string; d: string }[];
  deliverables: string[];
}

export const SERVICE_EXTRA: Record<ServiceSlug, ServiceExtra> = {
  "/pmoc": {
    benefits: [
      "Atende a Lei 13.589/2018 e evita autuação da vigilância sanitária",
      "Melhora a qualidade do ar para clientes, pacientes e funcionários",
      "Aumenta a vida útil dos equipamentos e reduz paradas",
      "Documentação pronta para contratos, auditorias e licitações",
    ],
    steps: [
      { t: "Levantamento", d: "Inventário dos equipamentos, capacidades e ambientes climatizados." },
      { t: "Elaboração do plano", d: "Rotinas de manutenção, periodicidade e responsáveis definidos." },
      { t: "ART e entrega", d: "PMOC assinado, com ART registrada no CREA." },
      { t: "Acompanhamento", d: "Atualização do plano e dos registros quando houver mudanças." },
    ],
    deliverables: [
      "PMOC completo em PDF, assinado",
      "ART registrada no CREA",
      "Inventário dos equipamentos e ambientes",
      "Modelo de registro das manutenções",
    ],
  },
  "/laudo-nr-13": {
    benefits: [
      "Cumpre a NR-13 e reduz o risco de multa e interdição",
      "Mais segurança para quem trabalha perto do equipamento",
      "Prontuário organizado para fiscalização, seguradora e clientes",
      "Planejamento das próximas inspeções sem surpresas",
    ],
    steps: [
      { t: "Enquadramento", d: "Identificação dos equipamentos e da categoria de cada um na norma." },
      { t: "Inspeção", d: "Exames, verificação de dispositivos de segurança e registro fotográfico." },
      { t: "Relatório", d: "Resultados, não conformidades e recomendações por equipamento." },
      { t: "ART e prazos", d: "Entrega com ART e data da próxima inspeção de cada item." },
    ],
    deliverables: [
      "Relatório de inspeção com registro fotográfico",
      "Prontuário e registro de segurança",
      "Lista de itens conformes e recomendações",
      "ART e calendário das próximas inspeções",
    ],
  },
  "/laudo-nr-12": {
    benefits: [
      "Cumpre a NR-12 e reduz o risco de autuação",
      "Menos acidentes com máquinas e afastamentos",
      "Atende exigências de clientes e auditorias de fornecedores",
      "Plano claro de adequação, com prioridades",
    ],
    steps: [
      { t: "Inventário", d: "Levantamento das máquinas e equipamentos do local." },
      { t: "Análise de risco", d: "Avaliação de cada máquina conforme a norma." },
      { t: "Laudo", d: "Não conformidades, correções e prioridades por máquina." },
      { t: "ART", d: "Entrega do laudo com ART e orientação para a adequação." },
    ],
    deliverables: [
      "Laudo por máquina com registro fotográfico",
      "Análise de risco documentada",
      "Plano de adequação com prioridades",
      "ART do laudo",
    ],
  },
  "/icamento-nr-11": {
    benefits: [
      "Equipamento liberado para operar em obras e indústrias",
      "Operações de içamento planejadas e mais seguras",
      "Documentação que locadoras e contratantes exigem",
      "Atendimento para frota e para operações pontuais",
    ],
    steps: [
      { t: "Dados do equipamento", d: "Documentos, capacidade e histórico de manutenção." },
      { t: "Inspeção", d: "Verificação estrutural, de componentes e de dispositivos de segurança." },
      { t: "Laudo ou plano", d: "Laudo do equipamento ou plano de rigging da operação." },
      { t: "ART", d: "Entrega com ART, pronta para apresentar ao contratante." },
    ],
    deliverables: [
      "Laudo do equipamento com registro fotográfico",
      "Plano de rigging com cálculos, quando aplicável",
      "ART registrada no CREA",
      "Recomendações de manutenção",
    ],
  },
  "/responsavel-tecnico": {
    benefits: [
      "Empresa regular no CREA e apta a participar de licitações",
      "Sem o custo de um engenheiro no quadro",
      "ARTs dos serviços emitidas com agilidade",
      "Apoio técnico quando surgir uma dúvida ou fiscalização",
    ],
    steps: [
      { t: "Diagnóstico", d: "Situação da empresa no CREA e atividades que executa." },
      { t: "Assunção da RT", d: "Contrato e registro da responsabilidade técnica." },
      { t: "Acompanhamento", d: "Visitas e orientação técnica conforme o combinado." },
      { t: "ARTs", d: "Emissão das ARTs dos serviços executados." },
    ],
    deliverables: [
      "Registro da RT no CREA",
      "Contrato de prestação de serviço",
      "ARTs dos serviços executados",
      "Canal direto com o engenheiro responsável",
    ],
  },
  "/projetos-art": {
    benefits: [
      "Projeto pronto para aprovação no Corpo de Bombeiros e órgãos",
      "Memorial de cálculo que dá segurança ao cliente e à obra",
      "ART para atender contrato, fiscalização e licitação",
      "Um parceiro só para estrutura, gás, incêndio e máquinas",
    ],
    steps: [
      { t: "Briefing", d: "Necessidade, local, normas aplicáveis e prazos." },
      { t: "Levantamento", d: "Visita ou dados do local e do equipamento." },
      { t: "Projeto e cálculos", d: "Desenhos, memorial de cálculo e especificações." },
      { t: "ART e aprovação", d: "Entrega com ART e apoio no processo de aprovação." },
    ],
    deliverables: [
      "Projeto em PDF e arquivo editável",
      "Memorial descritivo e de cálculo",
      "ART registrada no CREA",
      "Apoio nas exigências de aprovação",
    ],
  },
};

export const SECTORS = [
  { t: "Indústria", d: "Compressores, caldeiras, máquinas e pontes rolantes." },
  { t: "Saúde", d: "Clínicas, hospitais e laboratórios: PMOC e autoclaves." },
  { t: "Comércio e varejo", d: "Lojas, supermercados e shoppings." },
  { t: "Condomínios e escritórios", d: "Climatização e PMOC de áreas comuns." },
  { t: "Food service", d: "Restaurantes, padarias e cozinhas industriais." },
  { t: "Construção e locação", d: "Munck, guindastes, plataformas e estruturas." },
  { t: "Oficinas e serviços", d: "Compressores, elevadores automotivos e máquinas." },
  { t: "Empresas de climatização", d: "RT, ARTs e PMOC dos seus contratos." },
];

export const WHEN: Record<ServiceSlug, string[]> = {
  "/pmoc": ["Edifício de uso público ou coletivo com ar-condicionado", "Exigência da vigilância sanitária ou de contrato", "Empresa de climatização que precisa oferecer PMOC ao cliente"],
  "/laudo-nr-13": ["Empresa com compressor, autoclave, caldeira ou vaso de pressão", "Inspeção periódica vencendo ou equipamento sem prontuário", "Notificação da fiscalização do trabalho ou exigência da seguradora"],
  "/laudo-nr-12": ["Máquinas operadas por funcionários", "Fiscalização, auditoria de cliente ou compra de máquina usada", "Adequação após acidente ou quase acidente"],
  "/icamento-nr-11": ["Munck, guindaste, ponte rolante, talha, plataforma ou empilhadeira", "Obra ou indústria exigindo laudo antes de liberar o equipamento", "Operação de içamento crítica que precisa de plano de rigging"],
  "/responsavel-tecnico": ["Empresa que executa serviços técnicos e precisa de registro no CREA", "Troca de RT ou notificação por falta de responsável", "Participação em licitações que exigem RT e atestados"],
  "/projetos-art": ["Aprovação no Corpo de Bombeiros ou na prefeitura", "Estrutura, cobertura, mezanino, gás ou GNV sem ART", "Máquina ou dispositivo sob medida que precisa de cálculo"],
};
