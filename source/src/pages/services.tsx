import { ServicePage } from "@/components/site/ServicePage";

export function Pmoc() {
  return <ServicePage path="/pmoc"
    metaTitle="PMOC e RT em climatização com ART | Ricap Engenharia"
    metaDescription="Elaboração de PMOC com ART conforme a Lei 13.589/2018 e responsabilidade técnica para empresas de climatização. Orçamento pelo WhatsApp."
    intro={<>
      <p>O PMOC (Plano de Manutenção, Operação e Controle) é exigido pela Lei 13.589/2018 para ar-condicionado em ambientes de uso público e coletivo: lojas, escritórios, clínicas, escolas e condomínios.</p>
      <p>A Ricap elabora o PMOC com ART. Atendemos tanto a empresa de ar-condicionado que presta o serviço quanto o próprio edifício.</p>
    </>}
    items={["Levantamento dos equipamentos e ambientes climatizados", "Plano de manutenção com rotinas e periodicidade", "ART no CREA", "Responsabilidade técnica mensal para empresas de climatização", "Projeto e ART de exaustão de cozinhas e coifas"]}
    faq={[
      { q: "Quem é obrigado a ter PMOC?", a: "Edificações de uso público e coletivo que possuem ar-condicionado, como lojas, escritórios, clínicas, escolas e condomínios." },
      { q: "Sou empresa de ar-condicionado, posso oferecer PMOC aos meus clientes?", a: "Sim. Com a Ricap como engenharia parceira, sua empresa oferece o PMOC com ART enquanto a sua equipe cuida da execução." },
      { q: "O PMOC precisa ser atualizado?", a: "Sim. O plano deve ser mantido em dia, junto com os registros das manutenções realizadas." },
    ]} />;
}

export function Nr13() {
  return <ServicePage path="/laudo-nr-13"
    metaTitle="Laudo NR-13: vasos de pressão, caldeiras e compressores | Ricap"
    metaDescription="Inspeção de segurança NR-13, prontuário e laudo de vasos de pressão, caldeiras e reservatórios de compressores, com ART."
    intro={<>
      <p>A NR-13 estabelece regras de segurança para caldeiras, vasos de pressão e tubulações. Reservatórios de ar comprimido, autoclaves e caldeiras de lavanderias, laticínios, oficinas e indústrias precisam de inspeção, prontuário e relatório assinados por profissional habilitado.</p>
      <p>A Ricap faz a inspeção e a documentação com ART.</p>
    </>}
    items={["Inspeção de segurança inicial, periódica e extraordinária", "Prontuário e livro de registro de segurança", "Laudo de vasos de pressão e reservatórios de compressores", "Laudo de caldeiras", "ART de todos os serviços"]}
    faq={[
      { q: "Compressor de oficina precisa de laudo NR-13?", a: "Muitas vezes sim, quando o reservatório se enquadra na norma. A categoria do equipamento é verificada na visita técnica." },
      { q: "O que acontece sem o laudo?", a: "A empresa fica sujeita a multa da fiscalização do trabalho e à responsabilização em caso de acidente." },
      { q: "Tenho um equipamento antigo sem prontuário. E agora?", a: "Reconstituímos o prontuário a partir dos dados levantados na inspeção." },
    ]} />;
}

export function Nr12() {
  return <ServicePage path="/laudo-nr-12"
    metaTitle="Laudo NR-12: segurança em máquinas com ART | Ricap Engenharia"
    metaDescription="Laudo NR-12 de máquinas e equipamentos: inventário, análise de risco, laudo de conformidade ou adequação, com ART."
    intro={<p>A NR-12 trata da segurança no trabalho em máquinas e equipamentos. Padarias, marcenarias, serralherias e indústrias costumam precisar do laudo por fiscalização ou exigência de clientes.</p>}
    items={["Inventário de máquinas", "Apreciação e análise de risco", "Laudo de conformidade ou de adequação", "Orientação sobre proteções e dispositivos de segurança", "ART do laudo"]}
    faq={[
      { q: "Precisa parar a produção?", a: "Normalmente não. A inspeção é feita com as máquinas operando ou em uma parada curta combinada." },
      { q: "O laudo diz o que adequar?", a: "Sim. Ele lista as não conformidades e as correções necessárias para cada máquina." },
      { q: "Vocês avaliam máquinas novas, usadas e importadas?", a: "Sim, avaliamos os três casos." },
    ]} />;
}

export function Nr11() {
  return <ServicePage path="/icamento-nr-11"
    metaTitle="Laudo de içamento NR-11 e plano de rigging | Ricap Engenharia"
    metaDescription="Laudos NR-11 de munck, guindastes, pontes rolantes, talhas, plataformas e empilhadeiras, plano de rigging e laudos para o DETRAN, com ART."
    intro={<p>Equipamentos de içamento e movimentação de cargas precisam de laudo e ART para operar com segurança e atender obras, indústrias e fiscalização. A Ricap faz os laudos, o plano de rigging e os laudos de veículos modificados para o DETRAN.</p>}
    items={["Laudos de caminhão munck e guindastes", "Laudos de pontes rolantes, pórticos e talhas", "Laudos de plataformas elevatórias e empilhadeiras", "Plano de rigging com ART", "Laudos com RT de veículos desmontados e modificados para o DETRAN"]}
    faq={[
      { q: "Locadora de guindaste precisa de laudo?", a: "Sim. Obras e indústrias costumam exigir laudo e ART antes da operação." },
      { q: "Vocês fazem plano de rigging para uma operação específica?", a: "Sim, com ART." },
      { q: "Fazem laudo de food truck e trailer modificado?", a: "Sim, com ART." },
    ]} />;
}

export function Rt() {
  return <ServicePage path="/responsavel-tecnico"
    metaTitle="Responsável técnico no CREA para empresas | Ricap Engenharia"
    metaDescription="Engenheiro como responsável técnico da sua empresa no CREA, com acompanhamento mensal e ART dos serviços, sem contratar no quadro."
    intro={<>
      <p>Empresas que executam serviços de engenharia, como climatização, refrigeração, manutenção industrial, gás e serralheria, precisam de registro no CREA e de um engenheiro responsável técnico.</p>
      <p>Com a Ricap, um engenheiro habilitado assume a RT da sua empresa, com acompanhamento mensal e ART dos serviços, sem precisar contratar engenheiro no quadro.</p>
    </>}
    items={["Assunção de RT no CREA", "Apoio no registro da empresa ou troca de RT", "Visitas técnicas e acompanhamento", "ART dos serviços executados", "Resposta a notificações do CREA por falta de RT"]}
    faq={[
      { q: "Minha empresa foi notificada pelo CREA. Vocês resolvem?", a: "Sim. Assumimos a RT e orientamos a regularização." },
      { q: "Preciso contratar o engenheiro como funcionário?", a: "Não. A responsabilidade técnica pode ser feita por contrato de prestação de serviço." },
      { q: "Vocês atendem empresas de ar-condicionado e refrigeração?", a: "Sim. Elas estão entre os nossos principais clientes." },
    ]} />;
}

export function Projetos() {
  return <ServicePage path="/projetos-art"
    metaTitle="Projetos e ART: estruturas, gás e incêndio | Ricap Engenharia"
    metaDescription="ART de estruturas metálicas, projetos de GLP, GNV, combate a incêndio para o Corpo de Bombeiros e máquinas sob medida com memorial de cálculo."
    intro={<><p>Projetos e ARTs de obras, instalações e equipamentos, com memorial de cálculo e documentação pronta para cliente, fiscalização, Corpo de Bombeiros e licitações.</p>
      <p>Atendemos também residências e pequenos negócios: cobertura metálica, central de gás, food truck e outras instalações que precisam de ART.</p></>}
    items={["ART e laudo de estruturas metálicas, coberturas e mezaninos", "Projeto e ART de central de GLP e redes de gás", "ART de instalações de GNV", "Projetos de combate a incêndio (hidrantes e sprinklers) para aprovação no Corpo de Bombeiros", "Projeto de máquinas e dispositivos sob medida com memorial de cálculo"]}
    faq={[
      { q: "Quando preciso de ART de cobertura metálica?", a: "Quando o cliente, a fiscalização ou a licitação exigir." },
      { q: "Vocês fazem projeto de incêndio e gás para aprovação?", a: "Sim, cuidamos dos projetos e da ART para o processo de aprovação." },
      { q: "Projetam máquinas sob medida?", a: "Sim, com memorial de cálculo e ART." },
    ]} />;
}
