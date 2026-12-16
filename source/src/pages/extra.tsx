import { ServicePage } from "@/components/site/ServicePage";

export function ProjetosMecanicos() {
  return <ServicePage path="/projetos-mecanicos"
    metaTitle="Projetos mecânicos com ART | Ricap Engenharia"
    metaDescription="Projetos de máquinas e dispositivos, redes de ar comprimido e utilidades, climatização e exaustão, estruturas, gás, incêndio e modelagem 3D, com ART."
    intro={<>
      <p>Da máquina especial à rede de ar comprimido, a Ricap desenvolve projetos mecânicos completos, com memorial de cálculo, desenhos de detalhamento e ART.</p>
      <p>Atendemos indústrias, construtoras, fabricantes e empresas de manutenção que precisam de engenharia pontual ou contínua, sem montar um setor de projetos interno.</p>
    </>}
    items={["Projeto de máquinas especiais e dispositivos", "Redes de ar comprimido, vapor e utilidades", "Climatização, ventilação e exaustão", "Estruturas metálicas, coberturas e mezaninos", "Centrais de GLP, GNV e sistemas de combate a incêndio", "Modelagem 3D, as built e engenharia reversa"]}
    faq={[
      { q: "Vocês fazem só o projeto ou também acompanham a fabricação?", a: "Os dois. Entregamos o projeto com ART e podemos acompanhar fabricação, montagem e testes." },
      { q: "Em que formato recebo os arquivos?", a: "PDF para aprovação e arquivos editáveis (DWG, STEP ou nativos), conforme combinado." },
      { q: "Atendem projetos pequenos?", a: "Sim. De um dispositivo simples a uma instalação completa." },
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
      <p>Atendemos lojas, escritórios, clínicas, restaurantes e indústrias, e também empresas de climatização que precisam de projeto e ART para os seus clientes.</p>
    </>}
    items={["Cálculo de carga térmica", "Escolha e dimensionamento do sistema (split, VRF, self, chiller)", "Projeto de dutos, difusores e renovação de ar", "Exaustão de cozinhas profissionais e coifas", "Ventilação de áreas técnicas e garagens", "Especificação de equipamentos e ART"]}
    faq={[
      { q: "Preciso de projeto para instalar ar-condicionado?", a: "Para ambientes comerciais e de uso coletivo, o projeto garante o dimensionamento correto e costuma ser exigido em obras e contratos." },
      { q: "Fazem projeto de exaustão para restaurante?", a: "Sim, incluindo coifas, dutos, ventilador e reposição de ar." },
      { q: "Trabalham junto com o instalador?", a: "Sim. Apoiamos o instalador durante a execução." },
    ]} />;
}

export function EnsaiosNr13() {
  return <ServicePage path="/ensaios-nr-13"
    metaTitle="Ensaios e testes NR-13: hidrostático, espessura e END | Ricap"
    metaDescription="Teste hidrostático, medição de espessura por ultrassom, ensaios não destrutivos e calibração de válvulas de segurança para inspeção NR-13."
    intro={<>
      <p>Uma inspeção NR-13 bem feita depende de dados. Conforme o equipamento e o tipo de inspeção, podem ser necessários ensaios e testes para avaliar a integridade e definir a pressão máxima de trabalho com segurança.</p>
      <p>A Ricap planeja e acompanha os ensaios, com equipe própria ou parceira, e integra os resultados ao relatório e ao prontuário.</p>
    </>}
    items={["Teste hidrostático", "Medição de espessura por ultrassom", "Ensaios não destrutivos (visual, líquido penetrante, partículas magnéticas)", "Calibração e teste de válvulas de segurança", "Reconstituição de prontuário a partir de medições"]}
    faq={[
      { q: "Todo vaso precisa de teste hidrostático?", a: "Não necessariamente. A necessidade depende da norma, do histórico e da avaliação do profissional habilitado." },
      { q: "Vocês calibram a válvula de segurança?", a: "Coordenamos a calibração com bancada certificada e registramos no prontuário." },
      { q: "Precisa parar o equipamento?", a: "Para alguns ensaios, sim. Planejamos para coincidir com paradas programadas." },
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
    metaTitle="Perícias e assistência técnica em engenharia | Ricap"
    metaDescription="Laudos periciais e pareceres técnicos para sinistros, seguradoras, garantias, disputas contratuais e processos judiciais."
    intro={<>
      <p>Quando um equipamento quebra, um serviço dá problema ou existe uma disputa, é preciso um parecer técnico claro e bem fundamentado.</p>
      <p>A Ricap faz vistorias, analisa causas e emite laudos periciais e pareceres, atuando também como assistente técnico em processos.</p>
    </>}
    items={["Análise de falhas e quebras de equipamentos", "Laudos para seguradoras e sinistros", "Pareceres sobre serviços, fornecimentos e garantias", "Assistência técnica em processos judiciais", "Vistorias cautelares antes de obras e reformas"]}
    faq={[
      { q: "Vocês atuam como perito do juiz?", a: "Atuamos como assistente técnico de uma das partes e em perícias extrajudiciais. A nomeação de perito judicial depende do juízo." },
      { q: "Em quanto tempo sai o laudo?", a: "Depende da complexidade. Informamos o prazo depois da análise dos documentos." },
      { q: "Atendem casos fora da área mecânica?", a: "Avaliamos cada caso e, quando necessário, montamos a equipe com especialistas parceiros." },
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
