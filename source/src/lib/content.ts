import { areaOf, type ServiceSlug } from "./site";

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
  "/engenharia-industrial": {
    benefits: ["Menos paradas, perdas e retrabalho na produção", "Equipamentos existentes mais seguros e produtivos", "Prioridades claras antes de investir", "Um parceiro só, do diagnóstico ao acompanhamento da execução"],
    steps: [{ t: "Diagnóstico", d: "Visita, dados de produção e conversa com a equipe." }, { t: "Plano de melhoria", d: "Alternativas, prioridades e estimativa de investimento." }, { t: "Solução técnica", d: "Especificações, cálculos e documentação do que será feito." }, { t: "Execução e ART", d: "Acompanhamento de fornecedores, testes e entrega com ART." }],
    deliverables: ["Relatório de diagnóstico com registro fotográfico", "Plano de melhorias com prioridades", "Especificação técnica para cotação e execução", "ART registrada no CREA"],
  },
  "/consultoria-gestao-manutencao": {
    benefits: ["Menos paradas não planejadas e menos corretiva", "Custos e prioridades de manutenção visíveis", "Peças e serviços planejados com antecedência", "Decisões baseadas em indicadores, e não em urgências"],
    steps: [{ t: "Diagnóstico", d: "Situação atual da manutenção, dos ativos e dos registros." }, { t: "Estruturação", d: "Cadastro e criticidade dos ativos, planos e fluxo de ordens de serviço." }, { t: "Implantação", d: "Programação em uso e orientação da equipe." }, { t: "Acompanhamento", d: "Reunião mensal de indicadores e ajuste dos planos." }],
    deliverables: ["Relatório de diagnóstico da manutenção", "Cadastro de ativos com matriz de criticidade", "Plano de manutenção preventiva e cronograma", "Painel de indicadores e relatório mensal, no acompanhamento"],
  },
  "/qualidade-do-ar": {
    benefits: ["Comprova a qualidade do ar para vigilância sanitária e clientes", "Complementa o PMOC com dados medidos", "Identifica problemas de renovação de ar e contaminação", "Documento valorizado em clínicas, escolas e escritórios"],
    steps: [{ t: "Plano de amostragem", d: "Definição dos pontos internos e externos conforme a área." }, { t: "Coleta", d: "Medições e coleta de amostras com laboratório parceiro." }, { t: "Análise", d: "Resultados comparados com os parâmetros de referência." }, { t: "Laudo e ART", d: "Conclusões e recomendações de correção." }],
    deliverables: ["Laudo de qualidade do ar interior", "Resultados por ponto de coleta", "Recomendações de correção", "ART do laudo"],
  },
  "/projeto-climatizacao-exaustao": {
    benefits: ["Equipamentos bem dimensionados, sem sobra nem falta", "Menor consumo de energia", "Renovação de ar adequada à ocupação", "Projeto pronto para aprovação e execução"],
    steps: [{ t: "Levantamento", d: "Ambientes, ocupação, cargas internas e uso." }, { t: "Carga térmica", d: "Cálculo e definição do sistema mais adequado." }, { t: "Projeto", d: "Plantas, dutos, exaustão e especificações." }, { t: "ART", d: "Entrega com ART e apoio ao instalador." }],
    deliverables: ["Memorial de carga térmica", "Plantas de climatização e dutos", "Projeto de exaustão (quando houver)", "Especificação de equipamentos e ART"],
  },
  "/plh-nr-13": {
    benefits: ["Sua equipe técnica continua executando, com a assinatura que o cliente exige", "Relatórios e prontuários com ART e responsabilidade de engenheiro", "Empresa regular no CREA para atender indústrias e licitações", "Procedimentos e modelos padronizados, sem retrabalho"],
    steps: [{ t: "Diagnóstico", d: "Serviços, métodos, equipe e equipamentos da sua empresa." }, { t: "Procedimentos", d: "Plano de inspeção, critérios e modelos de relatório." }, { t: "Análise", d: "Avaliação dos resultados enviados pela sua equipe de campo." }, { t: "Assinatura e ART", d: "Relatório, prontuário e ART emitidos pelo PLH." }],
    deliverables: ["RT da sua empresa registrada no CREA", "Relatórios de inspeção revisados e assinados", "Prontuários e PMTA calculados", "ART de cada serviço"],
  },
  "/linha-de-vida-nr-35": {
    benefits: ["Trabalho em altura com sistema de proteção adequado", "Atende fiscalização, contratantes e seguradoras", "Projeto compatível com a estrutura existente", "Inspeções periódicas documentadas"],
    steps: [{ t: "Avaliação", d: "Estrutura, tarefas em altura e número de usuários." }, { t: "Projeto", d: "Traçado, pontos de ancoragem e cálculos." }, { t: "Acompanhamento", d: "Apoio na instalação e nos testes." }, { t: "Laudo e ART", d: "Liberação do sistema e prazo da próxima inspeção." }],
    deliverables: ["Projeto da linha de vida e ancoragens", "Memorial de cálculo", "Laudo de inspeção", "ART"],
  },
  "/pericias": {
    benefits: ["Parecer técnico independente e fundamentado", "Apoio em sinistros, garantias e disputas", "Linguagem clara para advogados, seguradoras e juízes", "Engenheiro com experiência em equipamentos e processos"],
    steps: [{ t: "Entendimento", d: "Contexto, documentos e perguntas a responder." }, { t: "Vistoria", d: "Inspeção do equipamento, instalação ou local." }, { t: "Análise", d: "Causas prováveis, normas e evidências." }, { t: "Laudo", d: "Laudo pericial ou parecer técnico com ART." }],
    deliverables: ["Laudo pericial ou parecer técnico", "Registro fotográfico e evidências", "Respostas aos quesitos, quando houver", "ART"],
  },
  "/analise-de-falhas": {
    benefits: ["Causa raiz identificada com evidências", "Evita que a mesma falha se repita", "Ensaios em laboratórios parceiros especializados", "Base técnica para garantia, seguradora ou fornecedor"],
    steps: [{ t: "Histórico", d: "Condições de operação, manutenção e como a falha ocorreu." }, { t: "Inspeção", d: "Exame visual, fratura, desgaste e coleta de amostras." }, { t: "Ensaios", d: "Plano de ensaios executado em laboratório parceiro." }, { t: "Laudo", d: "Causa raiz, recomendações e ART." }],
    deliverables: ["Laudo de análise de falha", "Relatórios dos ensaios de laboratório", "Causa raiz e ações recomendadas", "ART"],
  },
  "/ensaios-mecanicos": {
    benefits: ["Laboratórios parceiros especializados", "Ensaio certo para a dúvida certa", "Resultados interpretados por engenheiro", "Comparação com norma, desenho ou contrato"],
    steps: [{ t: "Objetivo", d: "O que precisa ser comprovado e qual a referência." }, { t: "Plano", d: "Ensaios, corpos de prova e quantidades." }, { t: "Execução", d: "Ensaios feitos em laboratório parceiro." }, { t: "Parecer", d: "Resultados comparados e conclusão técnica." }],
    deliverables: ["Relatórios do laboratório", "Parecer técnico com conclusão", "Comparação com o requisito especificado", "ART, quando aplicável"],
  },
  "/caracterizacao-de-materiais": {
    benefits: ["Confirma se o material é o especificado", "Revela tratamento térmico e defeitos internos", "Base para reclamação com fornecedor", "Apoio direto à análise de falhas"],
    steps: [{ t: "Amostra", d: "Escolha e retirada do ponto a analisar." }, { t: "Preparação", d: "Corte, embutimento e polimento no laboratório." }, { t: "Análises", d: "Metalografia, composição e outras técnicas." }, { t: "Interpretação", d: "O que o resultado significa para a sua peça." }],
    deliverables: ["Micrografias e relatório do laboratório", "Composição química do material", "Interpretação técnica dos resultados", "Recomendações"],
  },
  "/selecao-de-materiais": {
    benefits: ["Peça que dura mais", "Custo menor sem perder desempenho", "Alternativas a materiais importados ou em falta", "Decisão documentada e justificada"],
    steps: [{ t: "Requisitos", d: "Esforços, temperatura, ambiente e vida esperada." }, { t: "Alternativas", d: "Materiais, tratamentos e revestimentos possíveis." }, { t: "Comparação", d: "Desempenho, fabricação, prazo e custo." }, { t: "Recomendação", d: "Escolha justificada e especificação para compra." }],
    deliverables: ["Matriz comparativa de materiais", "Especificação do material escolhido", "Recomendação de tratamento ou revestimento", "Relatório técnico"],
  },
  "/projeto-maquinas-dispositivos": {
    benefits: ["Máquina feita para o seu processo", "Mais produtividade e menos retrabalho", "Segurança já prevista no projeto (NR-12)", "Documentação para fabricar e manter"],
    steps: [{ t: "Requisitos", d: "Processo, produção, espaço e restrições." }, { t: "Concepção", d: "Soluções e escolha da melhor alternativa." }, { t: "Detalhamento", d: "Modelo 3D, cálculos e desenhos de fabricação." }, { t: "ART e suporte", d: "Entrega com ART e apoio na fabricação." }],
    deliverables: ["Modelo 3D e desenhos de fabricação", "Memorial de cálculo", "Lista de materiais e componentes", "ART"],
  },
  "/redes-ar-comprimido-utilidades": {
    benefits: ["Menos perda de pressão e vazamentos", "Economia de energia no compressor", "Rede preparada para ampliações", "Documentação para manutenção e NR-13"],
    steps: [{ t: "Levantamento", d: "Pontos de consumo, demanda e rede existente." }, { t: "Dimensionamento", d: "Diâmetros, materiais e equipamentos." }, { t: "Projeto", d: "Isométricos, plantas e especificações." }, { t: "ART", d: "Entrega com ART e apoio à montagem." }],
    deliverables: ["Plantas e isométricos da rede", "Memorial de dimensionamento", "Lista de materiais", "ART"],
  },
  "/modelagem-3d-as-built": {
    benefits: ["Desenhos fiéis ao que existe hoje", "Base confiável para reformas e ampliações", "Reposição de peças sem desenho original", "Arquivos prontos para fabricação"],
    steps: [{ t: "Levantamento", d: "Medições em campo e registro fotográfico." }, { t: "Modelagem", d: "Modelo 3D da peça, equipamento ou instalação." }, { t: "Desenhos", d: "Detalhamento 2D para fabricação ou documentação." }, { t: "Entrega", d: "Arquivos nativos, PDF e ART quando aplicável." }],
    deliverables: ["Modelo 3D (STEP e nativo)", "Desenhos 2D detalhados", "Relatório de levantamento", "ART, quando aplicável"],
  },
};

export const SECTORS: { t: string; d: string; services: ServiceSlug[] }[] = [
  { t: "Indústria", d: "Compressores, caldeiras, máquinas, pontes rolantes e estruturas. Documentação para fiscalização, seguradora e auditorias de clientes.", services: ["/engenharia-industrial", "/consultoria-gestao-manutencao", "/laudo-nr-13", "/laudo-nr-12", "/icamento-nr-11", "/projetos-art", "/analise-de-falhas"] },
  { t: "Saúde", d: "Clínicas, hospitais e laboratórios: ar-condicionado com PMOC em dia e autoclaves dentro da NR-13.", services: ["/pmoc", "/laudo-nr-13"] },
  { t: "Comércio e escritórios", d: "Lojas, supermercados, shoppings, escritórios e condomínios com climatização e projetos aprovados.", services: ["/pmoc", "/projetos-art"] },
  { t: "Food service", d: "Restaurantes, padarias e cozinhas industriais: exaustão, gás, máquinas e climatização.", services: ["/laudo-nr-12", "/projetos-art", "/pmoc"] },
  { t: "Construção e locação", d: "Munck, guindastes, plataformas e estruturas metálicas liberados para operar.", services: ["/icamento-nr-11", "/projetos-art"] },
  { t: "Residências e pequenos negócios", d: "Para a sua casa, loja, restaurante ou consultório: climatização bem dimensionada, gás, coberturas metálicas, food trucks e vistorias, com ART.", services: ["/projeto-climatizacao-exaustao", "/projetos-art", "/pericias", "/icamento-nr-11"] },
  { t: "Empresas de climatização", d: "RT no CREA, PMOC e ARTs dos seus contratos, inclusive licitações, para a sua equipe focar na execução.", services: ["/responsavel-tecnico", "/pmoc"] },
];

/** Serviços de consultoria: não há exigência legal, então o título da lista muda. */
export const whenLabel = (p: ServiceSlug) => p === "/engenharia-industrial" || p === "/consultoria-gestao-manutencao" ? "indicado" : "exigido";

export const WHEN: Record<ServiceSlug, string[]> = {
  "/pmoc": ["Edifício de uso público ou coletivo com ar-condicionado", "Exigência da vigilância sanitária ou de contrato", "Empresa de climatização que precisa oferecer PMOC ao cliente"],
  "/laudo-nr-13": ["Empresa com compressor, autoclave, caldeira ou vaso de pressão", "Inspeção periódica vencendo ou equipamento sem prontuário", "Notificação da fiscalização do trabalho ou exigência da seguradora"],
  "/laudo-nr-12": ["Máquinas operadas por funcionários", "Fiscalização, auditoria de cliente ou compra de máquina usada", "Adequação após acidente ou quase acidente"],
  "/icamento-nr-11": ["Munck, guindaste, ponte rolante, talha, plataforma ou empilhadeira", "Obra ou indústria exigindo laudo antes de liberar o equipamento", "Operação de içamento crítica que precisa de plano de rigging"],
  "/responsavel-tecnico": ["Empresa que executa serviços técnicos e precisa de registro no CREA", "Troca de RT ou notificação por falta de responsável", "Participação em licitações que exigem RT e atestados"],
  "/projetos-art": ["Aprovação no Corpo de Bombeiros ou na prefeitura", "Estrutura, cobertura, mezanino, gás ou GNV sem ART", "Máquina ou dispositivo sob medida que precisa de cálculo"],
  "/engenharia-industrial": ["Gargalo, parada frequente ou perda na produção", "Máquina antiga que precisa de adequação ou modernização", "Ampliação da fábrica ou mudança de layout"],
  "/consultoria-gestao-manutencao": ["Equipe que vive apagando incêndio, com muita corretiva", "Falta de plano preventivo, histórico ou indicadores", "Empresa em crescimento sem um setor de PCM estruturado"],
  "/qualidade-do-ar": ["Exigência da vigilância sanitária ou de contrato", "Queixas de ocupantes sobre o ar ou odores", "Clínicas, escolas, escritórios e ambientes com muita ocupação"],
  "/projeto-climatizacao-exaustao": ["Obra nova, reforma ou mudança de uso do ambiente", "Equipamentos que não dão conta do calor", "Cozinha profissional que precisa de exaustão"],
  "/plh-nr-13": ["Empresa de inspeção, END ou manutenção de compressores sem engenheiro no quadro", "Cliente exigindo relatório assinado por PLH e ART", "Notificação do CREA por falta de responsável técnico"],
  "/linha-de-vida-nr-35": ["Trabalho em telhados, coberturas, fachadas ou plataformas", "Exigência de contratante, seguradora ou fiscalização", "Sistema instalado sem projeto ou com inspeção vencida"],
  "/analise-de-falhas": ["Eixo, engrenagem, solda ou estrutura que trincou ou quebrou", "Falha que se repete mesmo após trocar a peça", "Dúvida sobre o material ou o tratamento térmico do fornecedor"],
  "/ensaios-mecanicos": ["Comprovar a especificação de um lote ou fornecedor", "Qualificar solda, peça ou processo", "Peça que falhou e precisa de evidências"],
  "/caracterizacao-de-materiais": ["Suspeita de material diferente do comprado", "Dúvida sobre tratamento térmico ou solda", "Investigação de trinca, corrosão ou desgaste"],
  "/selecao-de-materiais": ["Peça que desgasta ou quebra antes do esperado", "Material caro, importado ou difícil de encontrar", "Projeto novo em ambiente agressivo ou alta temperatura"],
  "/pericias": ["Quebra, acidente ou sinistro com equipamento", "Disputa sobre serviço, fornecimento ou garantia", "Processo judicial que precisa de assistente técnico"],
  "/projeto-maquinas-dispositivos": ["Processo manual que precisa ser automatizado", "Dispositivo de fixação, montagem ou teste", "Máquina que precisa de adequação ou melhoria"],
  "/redes-ar-comprimido-utilidades": ["Instalação nova ou ampliação da fábrica", "Queda de pressão ou consumo alto de energia", "Rede antiga sem projeto ou documentação"],
  "/modelagem-3d-as-built": ["Instalação sem desenhos atualizados", "Peça de reposição sem desenho original", "Reforma ou ampliação que precisa de medidas exatas"],
};

// Fotos do Unsplash (licença gratuita, uso comercial permitido), carregadas direto do CDN.
const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?fm=jpg&q=70&w=${w}&auto=format&fit=crop`;
// Fotos editadas e hospedadas no próprio site (public/img).
const local = (name: string, w = 1600) => `${import.meta.env.BASE_URL}img/${name}-${w <= 800 ? 800 : w <= 1600 ? 1600 : 2400}.jpg`;
export const PHOTOS = {
  "/pmoc": { src: (w) => U("photo-1792799881226-e841c0f9c125", w), alt: "Técnico fazendo manutenção em unidade de ar-condicionado", credit: "Joel Muniz" },
  "/laudo-nr-13": { src: (w) => U("photo-1787939060968-2a385b670fa1", w), alt: "Compressor de ar industrial com manômetro", credit: "Bambang Prasetyo" },
  "/laudo-nr-12": { src: (w) => U("photo-1637296001304-4a098990b084", w), alt: "Máquina industrial em galpão", credit: "Jonathan Cooper" },
  "/icamento-nr-11": { src: (w) => U("photo-1751054554594-85de2fe63e6b", w), alt: "Guindaste içando painel de concreto em obra", credit: "John Kakuk" },
  "/responsavel-tecnico": { src: (w) => local("responsavel-tecnico", w), alt: "Engenheiro inspecionando equipamento industrial", credit: "TECNIC Bioprocess Solutions (editada)" },
  "/pericias": { src: (w) => U("photo-1764835711461-117d67799a7d", w), alt: "Laboratório com equipamentos de ensaio", credit: "xing bowen" },
  "/engenharia-industrial": { src: (w) => U("photo-1610891015188-5369212db097", w), alt: "Linha de produção com máquinas e tubulações industriais", credit: "Lalit Kumar" },
  "/consultoria-gestao-manutencao": { src: (w) => U("photo-1595856898575-9d187bd32fd6", w), alt: "Técnico de manutenção preparando ferramentas ao lado do equipamento", credit: "Антон Дмитриев" },
} as Partial<Record<ServiceSlug, { src: (w?: number) => string; alt: string; credit: string }>>;

/** Foto do serviço; serviços sem foto própria usam a da área. */
export const photoFor = (p: ServiceSlug) => PHOTOS[p] ?? PHOTOS[areaOf(p)]!;
