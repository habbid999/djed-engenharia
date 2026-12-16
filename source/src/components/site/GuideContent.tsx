import type { ReactNode } from "react";
import { norm } from "@/lib/search";

const base = import.meta.env.BASE_URL;
export const slug = (s: string) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Seção de guia: vira um resultado próprio na busca do site (data-sx) e tem âncora. */
export function S({ t, children }: { t: string; children: ReactNode }) {
  return <section id={slug(t)} data-sx={t} className="scroll-mt-28"><h2>{t}</h2>{children}</section>;
}
/** Link externo para fonte oficial. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-steel underline underline-offset-4 hover:text-navy">{children}</a>;
}
/** Link interno. */
export function In({ to, children }: { to: string; children: ReactNode }) {
  return <a href={base + to.replace(/^\//, "")} className="font-semibold text-steel underline underline-offset-4 hover:text-navy">{children}</a>;
}
function Sources({ items }: { items: [string, string][] }) {
  return (
    <section id="fontes" className="scroll-mt-28">
      <h2>Fontes</h2>
      <ul className="text-base">{items.map(([t, h]) => <li key={h}><Ext href={h}>{t}</Ext></li>)}</ul>
    </section>
  );
}

export const URL = {
  lei13589: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13589.htm",
  port3523: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/1998/prt3523_28_08_1998.html",
  re09: "https://www.legisweb.com.br/legislacao/?id=100103",
  lei6437: "https://www.planalto.gov.br/ccivil_03/leis/l6437.htm",
  nr13: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/arquivos/normas-regulamentadoras/nr-13.pdf",
  nr13faq: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/perguntas-e-respostas-nr13_2023_04_28.pdf",
  nrs: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes",
  lei6496: "https://www.planalto.gov.br/ccivil_03/leis/l6496.htm",
  lei5194: "https://www.planalto.gov.br/ccivil_03/leis/l5194.htm",
  confeaArt: "https://www.confea.org.br/node/232878",
  decSp69118: "https://www.al.sp.gov.br/repositorio/legislacao/decreto/2024/decreto-69118-09.12.2024.html",
  abrava17037: "https://abrava.com.br/wp-content/uploads/2024/08/Comunicado-de-Alteracoes-na-legislacao-brasileira-sobre-qualidade-do-ar-interno-Confira.pdf",
  creaSc17037: "https://portal.crea-sc.org.br/?p=157972",
  abnt: "https://www.abntcatalogo.com.br/",
};

export function PmocGuide() {
  return (
    <>
      <S t="O que diz a lei">
        <p>A <Ext href={URL.lei13589}>Lei 13.589/2018</Ext> determina que todos os edifícios de uso público e coletivo que tenham ambientes climatizados artificialmente mantenham um PMOC (Plano de Manutenção, Operação e Controle) dos sistemas de climatização. A lei também alcança ambientes climatizados de uso restrito, como áreas de processos produtivos, laboratórios e hospitais, que seguem regulamentos específicos.</p>
        <p>O art. 3º da lei manda que os sistemas atendam aos padrões de qualidade do ar da Resolução ANVISA RE 09/2003 e das normas da ABNT. O regulamento técnico de referência é a <Ext href={URL.port3523}>Portaria MS 3.523/1998</Ext>.</p>
      </S>
      <S t="Quem é obrigado">
        <p>Na prática, isso inclui lojas, escritórios, clínicas, escolas, academias, restaurantes, hotéis, bancos e áreas comuns de condomínios com ar-condicionado.</p>
        <p>Pela Portaria 3.523/1998 (art. 6º), quem tem sistemas com capacidade acima de 5 TR (60.000 BTU/h) deve manter um responsável técnico habilitado. É a soma dos aparelhos do imóvel que conta, por isso vários splits pequenos podem passar desse limite.</p>
      </S>
      <S t="O que o PMOC precisa ter">
        <ul>
          <li>Identificação do edifício, do responsável e do engenheiro que assina o plano</li>
          <li>Inventário dos equipamentos e dos ambientes climatizados</li>
          <li>Rotinas de manutenção e a periodicidade de cada uma (limpeza de filtros, bandejas, serpentinas etc.)</li>
          <li>Recomendações para falhas e emergências</li>
          <li>Registro das manutenções executadas, disponível no imóvel</li>
          <li>ART do responsável técnico registrada no CREA</li>
        </ul>
      </S>
      <S t="Checklist rápido do PMOC">
        <ul className="checklist">
          <li>Temos a lista atualizada de todos os aparelhos e onde estão instalados?</li>
          <li>Existe um plano escrito com as rotinas e a frequência de manutenção?</li>
          <li>As manutenções estão sendo registradas com data e responsável?</li>
          <li>O plano tem ART de um engenheiro habilitado?</li>
          <li>O plano foi revisado após troca ou instalação de equipamentos?</li>
          <li>As análises de qualidade do ar estão em dia? Veja o <In to="/guias/qualidade-do-ar-interior">guia de qualidade do ar</In>.</li>
        </ul>
      </S>
      <S t="Quem fiscaliza e quais as penalidades">
        <p>A fiscalização é feita pela vigilância sanitária do estado ou do município. Infrações à legislação sanitária seguem a <Ext href={URL.lei6437}>Lei 6.437/1977</Ext>, que prevê penalidades como advertência, multa e interdição.</p>
      </S>
      <S t="Empresas de ar-condicionado">
        <p>Se a sua empresa faz a manutenção, você pode oferecer o PMOC aos clientes com a Ricap como engenharia parceira: nós assinamos o plano e a ART, e a sua equipe segue com a execução.</p>
      </S>
      <Sources items={[["Lei 13.589/2018 (Planalto)", URL.lei13589], ["Portaria MS 3.523/1998 (Ministério da Saúde)", URL.port3523], ["Lei 6.437/1977, infrações sanitárias (Planalto)", URL.lei6437]]} />
    </>
  );
}

export function QualidadeArGuide() {
  return (
    <>
      <S t="O que é a qualidade do ar interior">
        <p>Qualidade do ar interior (QAI) é a avaliação do ar dentro de ambientes climatizados: fungos, gás carbônico (CO₂), partículas, temperatura, umidade e velocidade do ar. É ela que mostra se o PMOC está funcionando na prática.</p>
        <p>A Lei 13.589/2018 exige que os sistemas atendam aos padrões da Resolução ANVISA <Ext href={URL.re09}>RE 09/2003</Ext> e das normas da ABNT. Em 2023 a ABNT publicou a NBR 17037, que, segundo o <Ext href={URL.creaSc17037}>CREA-SC</Ext> e a <Ext href={URL.abrava17037}>ABRAVA</Ext>, passou a ser a referência de padrões no lugar da RE 09.</p>
      </S>
      <S t="Parâmetros da NBR 17037">
        <p>Resumo publicado pela ABRAVA. Confira sempre o texto da norma antes de usar os valores.</p>
        <ul>
          <li><strong>CO₂:</strong> até 700 ppm acima da concentração do ar externo (antes era um limite fixo de 1.000 ppm)</li>
          <li><strong>Partículas:</strong> PM10 até 50 µg/m³ e PM2,5 até 25 µg/m³</li>
          <li><strong>Temperatura:</strong> de 21 a 26 °C</li>
          <li><strong>Umidade relativa:</strong> de 35 a 65%</li>
          <li><strong>Velocidade do ar:</strong> até 0,20 m/s</li>
          <li><strong>Ar externo:</strong> ao menos uma amostra no mesmo período da coleta interna, para comparação</li>
        </ul>
      </S>
      <S t="Periodicidade e laboratório">
        <p>As análises são semestrais e devem ser feitas por laboratório com sistema de gestão conforme a ABNT NBR ISO/IEC 17025 e acreditado. O laudo leva a assinatura e a ART de um profissional habilitado.</p>
      </S>
      <S t="Checklist de qualidade do ar">
        <ul className="checklist">
          <li>A última análise tem menos de seis meses?</li>
          <li>O laboratório é acreditado (ISO/IEC 17025)?</li>
          <li>Houve coleta de ar externo para comparar com o interno?</li>
          <li>Os resultados fora do padrão geraram ações corretivas registradas no PMOC?</li>
        </ul>
      </S>
      <Sources items={[["Lei 13.589/2018 (Planalto)", URL.lei13589], ["Resolução ANVISA RE 09/2003", URL.re09], ["ABRAVA: mudanças com a NBR 17037", URL.abrava17037], ["CREA-SC: NBR 17037 e PMOC", URL.creaSc17037]]} />
    </>
  );
}

export function VentilacaoGuide() {
  return (
    <>
      <S t="Quando a ventilação e a exaustão entram na conta">
        <p>Todo ambiente climatizado precisa de renovação de ar externo, e cozinhas profissionais precisam de exaustão para retirar calor, fumaça e gordura. A Portaria MS 3.523/1998 já exigia a renovação mínima de ar por ocupante dentro das obrigações de manutenção dos sistemas.</p>
      </S>
      <S t="Normas técnicas de referência">
        <ul>
          <li><strong>ABNT NBR 16401</strong> (partes 1 a 3): projeto de instalações de ar-condicionado. A parte 3 trata da qualidade do ar interior e das vazões mínimas de ar externo.</li>
          <li><strong>ABNT NBR 14518</strong>: sistemas de ventilação para cozinhas industriais (coifas, dutos, filtros de gordura e exaustores).</li>
          <li><strong>ABNT NBR 13971</strong>: manutenção programada de sistemas de refrigeração, ar-condicionado, ventilação e aquecimento.</li>
        </ul>
        <p>As normas ABNT são vendidas pela própria ABNT, no <Ext href={URL.abnt}>catálogo oficial</Ext>.</p>
      </S>
      <S t="Exaustão de cozinhas profissionais">
        <p>A gordura acumulada em coifas e dutos é um risco de incêndio. Por isso a NBR 14518 trata de materiais, acesso para limpeza dos dutos, filtros e manutenção. Restaurantes, hotéis e cozinhas industriais costumam precisar de projeto com ART e de rotina de limpeza registrada.</p>
      </S>
      <S t="Checklist de ventilação e exaustão">
        <ul className="checklist">
          <li>Os ambientes climatizados recebem ar externo, e não só recirculam?</li>
          <li>A tomada de ar externo está longe de exaustões e fontes de poluição?</li>
          <li>Coifas e dutos têm limpeza periódica registrada?</li>
          <li>Os filtros de gordura são limpos ou trocados com frequência?</li>
          <li>Existe projeto com ART para a instalação atual, incluindo reformas?</li>
        </ul>
      </S>
      <Sources items={[["Portaria MS 3.523/1998", URL.port3523], ["Catálogo de normas ABNT", URL.abnt]]} />
    </>
  );
}

export function ArtGuide() {
  return (
    <>
      <S t="O que é a ART">
        <p>A ART (Anotação de Responsabilidade Técnica) é o registro no CREA que identifica o profissional responsável por uma obra ou serviço de engenharia. A <Ext href={URL.lei6496}>Lei 6.496/1977</Ext> determina que todo contrato de obra ou serviço de engenharia fica sujeito à ART.</p>
        <p>As regras atuais estão na Resolução Confea 1.137/2023, atualizada pelo <Ext href={URL.confeaArt}>Confea</Ext> em dezembro de 2025.</p>
      </S>
      <S t="Quando a ART é necessária">
        <ul>
          <li>PMOC e laudos de qualidade do ar</li>
          <li>Inspeções e laudos de NR-13, NR-12, NR-11 e NR-35</li>
          <li>Projetos mecânicos, de climatização, exaustão, gás e incêndio</li>
          <li>Perícias, pareceres e laudos técnicos</li>
          <li>Responsabilidade técnica de empresas (ART de cargo ou função)</li>
        </ul>
      </S>
      <S t="Como conferir uma ART">
        <p>Toda ART tem número e pode ser consultada no site do CREA onde foi registrada. Confira se o nome do profissional, o endereço da obra ou do serviço e a atividade batem com o que foi contratado. O profissional também precisa ter atribuição para aquela atividade e, se atuar em outro estado, visto no CREA local (<Ext href={URL.lei5194}>Lei 5.194/1966</Ext>).</p>
      </S>
      <S t="CAT e CAO em licitações">
        <p>As ARTs formam o acervo técnico do profissional, comprovado pela CAT (Certidão de Acervo Técnico). A Resolução 1.137/2023 criou também a CAO (Certidão de Acervo Operacional), da empresa. Os editais de engenharia costumam pedir esses documentos na habilitação técnica.</p>
      </S>
      <Sources items={[["Lei 6.496/1977 (Planalto)", URL.lei6496], ["Lei 5.194/1966 (Planalto)", URL.lei5194], ["Confea: atualização das regras de ART", URL.confeaArt]]} />
    </>
  );
}

export function AvcbGuide() {
  return (
    <>
      <S t="AVCB e CLCB">
        <p>O AVCB (Auto de Vistoria do Corpo de Bombeiros) atesta, após vistoria, que a edificação atende às medidas de segurança contra incêndio. Em São Paulo, imóveis de menor risco podem obter o CLCB (Certificado de Licença do Corpo de Bombeiros), emitido com base nos documentos apresentados.</p>
        <p>Em São Paulo, as regras estão no <Ext href={URL.decSp69118}>Decreto Estadual 69.118/2024</Ext>, que substituiu o Decreto 63.911/2018. A validade da licença é fixada em Instrução Técnica do Corpo de Bombeiros. Cada estado tem seu próprio regulamento, como Paraíba, Rio Grande do Norte e Pernambuco.</p>
      </S>
      <S t="Onde entra a engenharia mecânica">
        <ul>
          <li>Projetos de hidrantes, sprinklers e outros sistemas de combate</li>
          <li>Instalações de GLP e gás natural, com projeto e ART</li>
          <li>Exaustão de cozinhas profissionais, que concentra gordura inflamável</li>
          <li>Laudos e atestados com ART pedidos no processo de licença</li>
        </ul>
      </S>
      <S t="Checklist antes da vistoria">
        <ul className="checklist">
          <li>A licença do Corpo de Bombeiros está dentro da validade?</li>
          <li>Houve reforma ou mudança de uso desde a última licença?</li>
          <li>Extintores, hidrantes e iluminação de emergência estão revisados?</li>
          <li>As instalações de gás têm projeto e ART?</li>
        </ul>
      </S>
      <Sources items={[["Decreto SP 69.118/2024 (Alesp)", URL.decSp69118]]} />
    </>
  );
}

export function Nr13Guide() {
  return (
    <>
      <S t="A NR-13 se aplica ao meu equipamento?">
        <p>A <Ext href={URL.nr13}>NR-13</Ext> trata de caldeiras, vasos de pressão, tubulações e tanques metálicos de armazenamento. Reservatórios de ar comprimido de oficinas e indústrias, autoclaves e caldeiras costumam se enquadrar.</p>
        <p>Para vasos de pressão, a norma vale quando o produto P×V é maior que 8, com P (pressão máxima de operação) em kPa e V (volume interno) em m³. Vasos com fluido classe A entram independentemente desse valor. O enquadramento é confirmado na visita técnica.</p>
      </S>
      <S t="Prazos de inspeção de vasos de pressão">
        <p>Prazos máximos da inspeção de segurança periódica para empresas sem SPIE (Serviço Próprio de Inspeção de Equipamentos):</p>
        <ul>
          <li>Categoria I: exame externo a cada 1 ano e interno a cada 3 anos</li>
          <li>Categoria II: 2 e 4 anos</li>
          <li>Categoria III: 3 e 6 anos</li>
          <li>Categoria IV: 4 e 8 anos</li>
          <li>Categoria V: 5 e 10 anos</li>
        </ul>
        <p>Caldeiras das categorias A e B têm inspeção periódica em até 12 meses, com exceções previstas na norma. Atrasar a inspeção de caldeira está entre os exemplos de risco grave e iminente da NR-13.</p>
      </S>
      <S t="Checklist do equipamento">
        <ul className="checklist">
          <li>Placa de identificação legível, com fabricante, número de identificação, ano de fabricação, PMTA e código de construção</li>
          <li>Válvula de segurança ajustada em valor igual ou inferior à PMTA, sem bloqueio</li>
          <li>Instrumento indicador de pressão (manômetro) funcionando</li>
          <li>Sem corrosão, amassados, vazamentos ou soldas improvisadas aparentes</li>
          <li>Equipamento instalado em local adequado, com acesso para inspeção</li>
        </ul>
      </S>
      <S t="Checklist da documentação">
        <ul className="checklist">
          <li>Prontuário do equipamento (código de projeto, materiais, PMTA, teste hidrostático, categoria)</li>
          <li>Registro de segurança com as ocorrências e inspeções</li>
          <li>Relatório da última inspeção de segurança, dentro do prazo</li>
          <li>Certificados de calibração dos dispositivos de segurança</li>
          <li>Data da próxima inspeção definida</li>
          <li>Profissional legalmente habilitado (PLH) responsável pelas inspeções</li>
        </ul>
      </S>
      <S t="E se faltar algo?">
        <p>Equipamentos antigos sem prontuário podem ter a documentação reconstituída a partir de dados levantados na inspeção. Itens críticos, como válvula de segurança ou manômetro com defeito, devem ser corrigidos antes de voltar a operar.</p>
      </S>
      <Sources items={[["NR-13 (Ministério do Trabalho e Emprego)", URL.nr13], ["Perguntas e respostas da NR-13 (MTE)", URL.nr13faq]]} />
    </>
  );
}
