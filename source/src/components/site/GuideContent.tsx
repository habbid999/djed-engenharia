export function PmocGuide() {
  return (
    <>
      <h2>Quem é obrigado</h2>
      <p>A Lei 13.589/2018 determina que todos os edifícios de uso público e coletivo que tenham ambientes climatizados artificialmente mantenham um PMOC (Plano de Manutenção, Operação e Controle) dos sistemas de climatização. A lei também alcança ambientes climatizados de uso restrito, como áreas de processos produtivos, laboratórios e hospitais, que seguem regulamentos específicos.</p>
      <p>Na prática, isso inclui lojas, escritórios, clínicas, escolas, academias, restaurantes, hotéis, bancos e áreas comuns de condomínios com ar-condicionado.</p>
      <h2>O que o PMOC precisa ter</h2>
      <ul>
        <li>Identificação do edifício, do responsável e do engenheiro que assina o plano</li>
        <li>Inventário dos equipamentos e dos ambientes climatizados</li>
        <li>Rotinas de manutenção e a periodicidade de cada uma (limpeza de filtros, bandejas, serpentinas etc.)</li>
        <li>Registro das manutenções executadas</li>
        <li>ART do responsável técnico registrada no CREA</li>
      </ul>
      <h2>Checklist rápido</h2>
      <ul className="checklist">
        <li>Temos a lista atualizada de todos os aparelhos e onde estão instalados?</li>
        <li>Existe um plano escrito com as rotinas e a frequência de manutenção?</li>
        <li>As manutenções estão sendo registradas com data e responsável?</li>
        <li>O plano tem ART de um engenheiro habilitado?</li>
        <li>O plano foi revisado após troca ou instalação de equipamentos?</li>
      </ul>
      <h2>Empresas de ar-condicionado</h2>
      <p>Se a sua empresa faz a manutenção, você pode oferecer o PMOC aos clientes com a Ricap como engenharia parceira: nós assinamos o plano e a ART, e a sua equipe segue com a execução.</p>
    </>
  );
}

export function Nr13Guide() {
  return (
    <>
      <h2>A NR-13 se aplica ao meu equipamento?</h2>
      <p>A NR-13 trata de caldeiras, vasos de pressão, tubulações e tanques metálicos de armazenamento. Reservatórios de ar comprimido de oficinas e indústrias, autoclaves e caldeiras costumam se enquadrar. O enquadramento depende de características como pressão, volume e fluido, e é confirmado na visita técnica.</p>
      <h2>Checklist do equipamento</h2>
      <ul className="checklist">
        <li>Placa de identificação legível, com dados do fabricante e pressão máxima</li>
        <li>Válvula de segurança instalada e sem bloqueio</li>
        <li>Manômetro (indicador de pressão) funcionando</li>
        <li>Sem corrosão, amassados, vazamentos ou soldas improvisadas aparentes</li>
        <li>Equipamento instalado em local adequado, com acesso para inspeção</li>
      </ul>
      <h2>Checklist da documentação</h2>
      <ul className="checklist">
        <li>Prontuário do equipamento (dados de projeto e fabricação)</li>
        <li>Registro de segurança com as ocorrências e inspeções</li>
        <li>Relatório da última inspeção de segurança, dentro do prazo</li>
        <li>Data da próxima inspeção definida</li>
        <li>Profissional habilitado responsável pelas inspeções</li>
      </ul>
      <h2>E se faltar algo?</h2>
      <p>Equipamentos antigos sem prontuário podem ter a documentação reconstituída a partir de dados levantados na inspeção. Itens críticos, como válvula de segurança ou manômetro com defeito, devem ser corrigidos antes de voltar a operar.</p>
    </>
  );
}
