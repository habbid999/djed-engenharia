import { ServicePage } from "@/components/site/ServicePage";

export function EngenhariaIndustrial() {
  return <ServicePage path="/engenharia-industrial"
    metaTitle="Engenharia Industrial: processos e equipamentos | Ricap"
    metaDescription="Diagnóstico de gargalos, paradas e perdas, modernização de máquinas, adequação à NR-12, utilidades e acompanhamento da execução, com ART."
    intro={<>
      <p>Gargalos, paradas e perdas custam caro todos os dias. A Ricap analisa o processo e os equipamentos, mostra onde está o problema e define o que vale a pena melhorar primeiro.</p>
      <p>Depois do diagnóstico, especificamos a solução, apoiamos a contratação dos fornecedores e acompanhamos a execução até o resultado, com ART.</p>
    </>}
    items={["Diagnóstico de gargalos, paradas e perdas", "Adequação e modernização de máquinas, incluindo NR-12", "Melhoria de layout, fluxo e dispositivos de produção", "Eficiência de redes de ar comprimido, vapor e utilidades", "Especificação técnica e apoio na contratação", "Acompanhamento da execução, testes e ART"]}
    faq={[
      { q: "Preciso saber qual é o problema antes de chamar?", a: "Não. O diagnóstico serve para isso: levantamos os dados, visitamos a operação e indicamos as causas e prioridades." },
      { q: "Vocês também acompanham a execução?", a: "Sim. Especificamos o serviço, apoiamos a escolha dos fornecedores e acompanhamos montagem e testes." },
      { q: "Dá para melhorar sem trocar a máquina?", a: "Muitas vezes sim. Avaliamos adequação, modernização e ajustes de processo antes de indicar um equipamento novo." },
      { q: "Atendem empresas pequenas?", a: "Sim. O trabalho pode começar por uma única máquina ou etapa do processo." },
    ]} />;
}

export function GestaoManutencao() {
  return <ServicePage path="/consultoria-gestao-manutencao"
    metaTitle="Consultoria em Gestão de Manutenção e PCM | Ricap"
    metaDescription="Diagnóstico da manutenção, plano preventivo, estruturação do PCM, criticidade de ativos e indicadores como MTBF, MTTR e disponibilidade."
    intro={<>
      <p>Quando a manutenção só reage a quebras, a produção para, o custo sobe e a equipe vive na urgência. A Ricap organiza a gestão da manutenção para que as paradas sejam planejadas.</p>
      <p>Estruturamos o PCM (Planejamento e Controle da Manutenção) conforme o tamanho da sua operação e podemos acompanhar os resultados todo mês com a sua equipe.</p>
    </>}
    items={["Diagnóstico da manutenção atual", "Cadastro e análise de criticidade dos ativos", "Plano de manutenção preventiva e preditiva", "Estruturação do PCM e do fluxo de ordens de serviço", "Indicadores: MTBF, MTTR, disponibilidade e backlog", "Acompanhamento mensal com a sua equipe"]}
    faq={[
      { q: "O que é PCM?", a: "É o Planejamento e Controle da Manutenção: a rotina que define o que fazer, quando, com quem e com quais peças, e mede o resultado." },
      { q: "O que são MTBF e MTTR?", a: "MTBF é o tempo médio entre falhas. MTTR é o tempo médio de reparo. Juntos, mostram a confiabilidade dos equipamentos e a agilidade da manutenção." },
      { q: "Preciso comprar um software?", a: "Não necessariamente. Dá para começar com planilhas bem organizadas e migrar para um sistema quando fizer sentido." },
      { q: "A consultoria é pontual ou mensal?", a: "As duas opções. Podemos entregar o diagnóstico e o plano, ou seguir com acompanhamento mensal dos indicadores." },
    ]} />;
}

export function QualidadeAr() {
  return <ServicePage path="/qualidade-do-ar"
    metaTitle="Laudo de qualidade do ar interior | Ricap Engenharia"
    metaDescription="Avaliação da qualidade do ar interior em ambientes climatizados, com coleta por laboratório parceiro, laudo e ART. Complemento ao PMOC."
    intro={<>
      <p>Ambientes climatizados de uso coletivo precisam manter o ar dentro de padrões de qualidade. A avaliação mede parâmetros físicos, químicos e microbiológicos e mostra se o sistema de climatização e a renovação de ar estão funcionando como deveriam.</p>
      <p>A Ricap planeja a amostragem, coordena a coleta com laboratório parceiro e emite o laudo com ART, integrado ao seu PMOC.</p>
    </>}
    items={["Plano de amostragem por área e ocupação", "Coleta de amostras e medições em campo", "Análise de parâmetros como CO₂, temperatura, umidade e microbiológicos", "Comparação com os parâmetros de referência vigentes", "Recomendações de correção e ART"]}
    faq={[
      { q: "Qual a diferença entre PMOC e laudo de qualidade do ar?", a: "O PMOC é o plano de manutenção do sistema. O laudo mede o ar e comprova se o resultado está dentro dos padrões." },
      { q: "Com que frequência fazer?", a: "Depende do tipo de ambiente e das exigências do órgão de vigilância ou do contrato. Definimos isso no plano." },
      { q: "O que acontece se algum parâmetro estiver fora?", a: "O laudo indica as causas prováveis e as correções, como limpeza, ajuste de renovação de ar ou troca de filtros." },
    ]} />;
}

export function ProjetoClimatizacao() {
  return <ServicePage path="/projeto-climatizacao-exaustao"
    metaTitle="Projeto de climatização, ventilação e exaustão | Ricap"
    metaDescription="Cálculo de carga térmica, projeto de climatização, dutos, renovação de ar e exaustão de cozinhas profissionais, com ART."
    intro={<>
      <p>Um bom projeto evita aparelho subdimensionado, conta de energia alta e ambientes abafados. Calculamos a carga térmica, definimos o sistema e detalhamos dutos, renovação de ar e exaustão.</p>
      <p>Atendemos residências, lojas, escritórios, clínicas, restaurantes e indústrias, e também empresas de climatização que precisam de projeto e ART para os seus clientes.</p>
    </>}
    items={["Cálculo de carga térmica", "Escolha e dimensionamento do sistema (split, VRF, self, chiller)", "Projeto de dutos, difusores e renovação de ar", "Exaustão de cozinhas profissionais e coifas", "Ventilação de áreas técnicas e garagens", "Especificação de equipamentos e ART"]}
    faq={[
      { q: "Preciso de projeto para instalar ar-condicionado?", a: "Para ambientes comerciais e de uso coletivo, o projeto garante o dimensionamento correto e costuma ser exigido em obras e contratos." },
      { q: "Fazem projeto de exaustão para restaurante?", a: "Sim, incluindo coifas, dutos, ventilador e reposição de ar." },
      { q: "Trabalham junto com o instalador?", a: "Sim. Apoiamos o instalador durante a execução." },
    ]} />;
}

export function PlhNr13() {
  return <ServicePage path="/plh-nr-13"
    metaTitle="PLH e responsável técnico para empresas de inspeção NR-13 | Ricap"
    metaDescription="Engenheiro PLH e RT no CREA para empresas que executam inspeções, ensaios não destrutivos, testes hidrostáticos e manutenção de compressores com técnicos próprios."
    intro={<>
      <p>Pela NR-13, a inspeção de segurança é executada sob a responsabilidade técnica de um Profissional Legalmente Habilitado (PLH), que define os exames e testes necessários. Muitas empresas têm técnicos qualificados e equipamentos de ensaio, mas não têm engenheiro no quadro.</p>
      <p>A Ricap atua como PLH e responsável técnico da sua empresa: sua equipe executa em campo e a Ricap define os critérios, analisa os resultados, assina relatórios e prontuários e emite a ART.</p>
    </>}
    items={["Responsabilidade técnica da sua empresa no CREA", "Plano de inspeção e definição dos exames por equipamento", "Análise dos resultados de ensaios, medição de espessura e testes", "Cálculo de PMTA e definição da próxima inspeção", "Revisão e assinatura de relatórios e prontuários", "Procedimentos e modelos de relatório padronizados"]}
    faq={[
      { q: "A Ricap executa os ensaios?", a: "Não. Os ensaios e testes são executados pela equipe técnica da sua empresa, qualificada para cada método. A Ricap atua como engenheiro PLH e responsável técnico." },
      { q: "O engenheiro precisa ir a todas as inspeções?", a: "A participação em campo é definida pelo PLH caso a caso, conforme o equipamento, o risco e o tipo de inspeção, e fica combinada em contrato." },
      { q: "Para que tipo de empresa é?", a: "Empresas de inspeção e ensaios não destrutivos, manutenção de compressores e caldeiras, e assistências técnicas que atendem equipamentos da NR-13." },
    ]} />;
}

export function LinhaDeVida() {
  return <ServicePage path="/linha-de-vida-nr-35"
    metaTitle="Linha de vida e ancoragem NR-35: projeto e laudo | Ricap"
    metaDescription="Projeto, inspeção e laudo de linhas de vida e pontos de ancoragem para trabalho em altura, conforme NR-35, com ART."
    intro={<>
      <p>Trabalho em telhados, coberturas, fachadas e plataformas exige sistema de proteção contra quedas dimensionado para a estrutura e para o número de usuários.</p>
      <p>A Ricap projeta a linha de vida e os pontos de ancoragem, acompanha a instalação e emite o laudo com ART, com o prazo da próxima inspeção.</p>
    </>}
    items={["Avaliação da estrutura e das atividades em altura", "Projeto de linha de vida horizontal ou vertical", "Cálculo dos pontos de ancoragem", "Acompanhamento da instalação e dos testes", "Laudo de inspeção periódica e ART"]}
    faq={[
      { q: "Já tenho linha de vida instalada. Vocês fazem só o laudo?", a: "Sim. Inspecionamos o sistema existente e emitimos o laudo, ou indicamos as correções necessárias." },
      { q: "A estrutura do telhado aguenta?", a: "É o primeiro ponto que verificamos. O projeto considera a estrutura existente e indica reforços quando preciso." },
      { q: "Vocês instalam?", a: "A instalação é feita por empresa parceira ou pela sua equipe, com o nosso acompanhamento." },
    ]} />;
}

export function Pericias() {
  return <ServicePage path="/pericias"
    metaTitle="Perícias técnicas e análise de falhas | Ricap"
    metaDescription="Laudos periciais e pareceres técnicos para sinistros, seguradoras, garantias, disputas contratuais e processos judiciais."
    intro={<>
      <p>Quando um equipamento quebra, um serviço dá problema ou existe uma disputa, é preciso um parecer técnico claro e bem fundamentado.</p>
      <p>A Ricap faz vistorias, analisa causas e emite laudos periciais e pareceres para empresas e pessoas físicas, atuando também como assistente técnico em processos.</p>
    </>}
    items={["Análise de falhas com ensaios em laboratórios parceiros", "Vistorias para condomínios, comércios e residências", "Laudos para seguradoras e sinistros", "Pareceres sobre serviços, fornecimentos e garantias", "Assistência técnica em processos judiciais", "Vistorias cautelares antes de obras e reformas"]}
    faq={[
      { q: "Vocês atuam como perito do juiz?", a: "Atuamos como assistente técnico de uma das partes e em perícias extrajudiciais. A nomeação de perito judicial depende do juízo." },
      { q: "Em quanto tempo sai o laudo?", a: "Depende da complexidade. Informamos o prazo depois da análise dos documentos." },
      { q: "Atendem casos fora da área mecânica?", a: "Avaliamos cada caso e, quando necessário, montamos a equipe com especialistas parceiros." },
    ]} />;
}

export function AnaliseFalhas() {
  return <ServicePage path="/analise-de-falhas"
    metaTitle="Análise de falhas e caracterização de materiais | Ricap"
    metaDescription="Análise de falhas em peças e equipamentos, com metalografia, composição química, dureza, flexão e outros ensaios em laboratórios parceiros."
    intro={<>
      <p>Descobrimos por que uma peça quebrou, trincou ou desgastou antes da hora.</p>
      <p>Os ensaios são feitos em laboratórios parceiros especializados, e a Ricap conduz a investigação, interpreta os resultados e emite o laudo.</p>
    </>}
    items={["Análise de fratura, fadiga, desgaste e corrosão", "Metalografia e análise microestrutural", "Composição química do material", "Ensaios de dureza, tração e flexão", "Caracterização e verificação de materiais", "Avaliação de soldas e tratamentos térmicos"]}
    faq={[
      { q: "Vocês fazem os ensaios?", a: "Os ensaios são feitos em laboratórios parceiros especializados. A Ricap define o plano de ensaios, acompanha e interpreta os resultados." },
      { q: "Preciso enviar a peça?", a: "Sim, na maioria dos casos. Orientamos como retirar, identificar e enviar a amostra sem perder evidências." },
      { q: "O laudo serve para garantia ou seguradora?", a: "Sim. O laudo traz evidências, causa raiz e ART, e pode apoiar pedidos de garantia, sinistros e perícias." },
    ]} />;
}

export function EnsaiosMecanicos() {
  return <ServicePage path="/ensaios-mecanicos"
    metaTitle="Ensaios mecânicos de materiais | Ricap"
    metaDescription="Ensaios de dureza, tração, flexão, impacto e dobramento em laboratórios parceiros, com parecer técnico comparando os resultados à especificação."
    intro={<>
      <p>Medimos as propriedades do material e dizemos se ele atende ao que foi especificado.</p>
      <p>Os ensaios são feitos em laboratórios parceiros. A Ricap define o plano, acompanha e emite o parecer.</p>
    </>}
    items={["Dureza Brinell, Rockwell e Vickers", "Tração: resistência, escoamento e alongamento", "Flexão e dobramento", "Impacto Charpy", "Ensaios em juntas soldadas", "Perfil de dureza em peças tratadas"]}
    faq={[
      { q: "Vocês executam os ensaios?", a: "Não. Os ensaios são feitos em laboratórios parceiros especializados. A Ricap planeja, acompanha e interpreta." },
      { q: "Preciso fazer os corpos de prova?", a: "Orientamos a retirada das amostras. A usinagem dos corpos de prova pode ser feita pelo laboratório." },
    ]} />;
}

export function CaracterizacaoMateriais() {
  return <ServicePage path="/caracterizacao-de-materiais"
    metaTitle="Caracterização de materiais: metalografia e composição química | Ricap"
    metaDescription="Metalografia, composição química e análise microestrutural em laboratórios parceiros, com interpretação técnica para a sua peça."
    intro={<>
      <p>Descobrimos do que a peça é feita e como o material foi processado.</p>
      <p>As análises são feitas em laboratórios parceiros, e a Ricap traduz os resultados em conclusões práticas.</p>
    </>}
    items={["Metalografia: macro e microestrutura", "Composição química por espectrometria", "Tamanho de grão e inclusões", "Verificação de tratamento térmico e camadas", "Microscopia eletrônica (MEV/EDS), quando necessário", "Análise de soldas, corrosão e desgaste"]}
    faq={[
      { q: "Serve para provar que o fornecedor errou o material?", a: "Sim. A composição e a microestrutura mostram se o material e o tratamento batem com o especificado." },
      { q: "Quanto material preciso enviar?", a: "Normalmente uma pequena amostra. Orientamos onde e como cortar." },
    ]} />;
}

export function SelecaoMateriais() {
  return <ServicePage path="/selecao-de-materiais"
    metaTitle="Consultoria em seleção de materiais | Ricap"
    metaDescription="Escolha do material, tratamento térmico ou revestimento ideal para a peça, comparando desempenho, fabricação, prazo e custo."
    intro={<>
      <p>Ajudamos a escolher o material certo antes de fabricar, ou a trocar o que não está funcionando.</p>
    </>}
    items={["Aços, inox, ferros fundidos, não ferrosos e polímeros", "Tratamentos térmicos e superficiais", "Revestimentos contra desgaste e corrosão", "Substituição de materiais importados ou em falta", "Redução de custo mantendo o desempenho", "Especificação técnica para compra"]}
    faq={[
      { q: "Vocês fornecem o material?", a: "Não. Indicamos e especificamos. A compra fica livre com o fornecedor que você preferir." },
    ]} />;
}

export function ProjetoMaquinas() {
  return <ServicePage path="/projeto-maquinas-dispositivos"
    metaTitle="Projeto de máquinas especiais e dispositivos | Ricap"
    metaDescription="Projeto de máquinas especiais, dispositivos de fixação, montagem e teste, e adequações, com modelo 3D, memorial de cálculo e ART."
    intro={<>
      <p>Quando o mercado não tem a máquina certa para o seu processo, a gente projeta. Desenvolvemos máquinas especiais, dispositivos de fixação, montagem e teste, e melhorias em equipamentos existentes.</p>
      <p>A segurança da NR-12 já entra no projeto, e a entrega inclui desenhos de fabricação, memorial de cálculo e ART.</p>
    </>}
    items={["Máquinas especiais e automação de processos manuais", "Dispositivos de fixação, montagem, solda e teste", "Adequação e melhoria de máquinas existentes", "Seleção de componentes (motores, redutores, pneumática)", "Modelo 3D, desenhos de fabricação e lista de materiais"]}
    faq={[
      { q: "Vocês fabricam a máquina?", a: "Projetamos e indicamos fabricantes parceiros. Também acompanhamos a fabricação e a montagem." },
      { q: "O projeto já atende a NR-12?", a: "Sim. Proteções, intertravamentos e dispositivos de segurança são previstos desde a concepção." },
      { q: "A propriedade do projeto fica com quem?", a: "Com o cliente, conforme combinado em contrato." },
    ]} />;
}

export function RedesUtilidades() {
  return <ServicePage path="/redes-ar-comprimido-utilidades"
    metaTitle="Projeto de redes de ar comprimido e utilidades | Ricap"
    metaDescription="Projeto de redes de ar comprimido, vapor, água industrial, hidráulica e pneumática, com dimensionamento, isométricos e ART."
    intro={<>
      <p>Uma rede de ar comprimido mal dimensionada desperdiça energia todos os dias. Projetamos redes novas e ampliações, e diagnosticamos redes existentes com queda de pressão ou consumo alto.</p>
      <p>Atendemos também vapor, água industrial e linhas hidráulicas e pneumáticas.</p>
    </>}
    items={["Levantamento de pontos de consumo e demanda", "Dimensionamento de compressores, reservatórios e tubulações", "Redes de vapor e condensado", "Água industrial, hidráulica e pneumática", "Isométricos, plantas e lista de materiais", "Diagnóstico de vazamentos e eficiência"]}
    faq={[
      { q: "Vale a pena revisar uma rede que já funciona?", a: "Muitas vezes sim. Vazamentos e perda de pressão aumentam a conta de energia e o desgaste do compressor." },
      { q: "O reservatório entra na NR-13?", a: "Normalmente sim. Podemos já incluir o enquadramento e a documentação no projeto." },
      { q: "Fazem a montagem?", a: "A montagem é feita por empresa parceira ou pela sua equipe, com o nosso acompanhamento." },
    ]} />;
}

export function Modelagem3d() {
  return <ServicePage path="/modelagem-3d-as-built"
    metaTitle="Modelagem 3D, as built e engenharia reversa | Ricap"
    metaDescription="Levantamento em campo, desenhos as built, modelagem 3D e engenharia reversa de peças, equipamentos e instalações."
    intro={<>
      <p>Muitas instalações não têm desenhos atualizados, e muitas peças de reposição não têm desenho original. Fazemos o levantamento em campo e entregamos modelos 3D e desenhos fiéis ao que existe hoje.</p>
      <p>A base serve para reformas, ampliações, fabricação de peças e documentação técnica.</p>
    </>}
    items={["Levantamento dimensional em campo", "Desenhos as built de instalações e layouts", "Engenharia reversa de peças e componentes", "Modelagem 3D de equipamentos e conjuntos", "Desenhos 2D para fabricação"]}
    faq={[
      { q: "Em que formatos entregam?", a: "STEP, DWG, PDF e formatos nativos, conforme a necessidade." },
      { q: "Conseguem copiar uma peça desgastada?", a: "Sim. Medimos, reconstruímos a geometria original e indicamos material e tolerâncias." },
      { q: "Fazem levantamento de instalações grandes?", a: "Sim. Planejamos o levantamento por áreas para não atrapalhar a operação." },
    ]} />;
}
