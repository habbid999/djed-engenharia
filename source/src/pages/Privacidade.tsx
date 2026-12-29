import { PageHero } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";

export function Privacidade() {
  usePageHead("/privacidade", "Política de Privacidade | Ricap Engenharia", "Como a Ricap Engenharia coleta, usa e protege os dados enviados pelo site, conforme a LGPD.");
  return (
    <>
      <PageHero crumb="Privacidade" light="Política de" bold="Privacidade" />
      <article className="guide mx-auto max-w-[90rem] px-5 pb-20 text-lg text-navy md:px-10 [&>*]:max-w-3xl">
        <p>Esta política explica como a Ricap Engenharia trata os dados pessoais enviados por este site, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
        <h2>Quais dados coletamos</h2>
        <ul>
          <li><strong>Pedidos de orçamento:</strong> nome, empresa, WhatsApp, e-mail, cidade, descrição da necessidade e anexos que você enviar.</li>
          <li><strong>Planilha gratuita de PMOC:</strong> nome, empresa, e-mail e cidade, usados para liberar o material e responder a dúvidas sobre ele.</li>
          <li><strong>Trabalhe conosco:</strong> nome, e-mail, WhatsApp, cidades e áreas de atuação, resumo profissional e currículo.</li>
          <li><strong>Rede de parceiros:</strong> dados da empresa e de seus representantes, serviços, qualificação, áreas atendidas e documentos enviados. São usados para avaliar, indicar ou subcontratar a empresa em serviços, podendo ser apresentados ao cliente final, e guardados por até 24 meses.</li>
          <li><strong>Contato pelo WhatsApp:</strong> as informações que você mesmo compartilhar na conversa.</li>
        </ul>
        <p>O site não usa cookies de publicidade nem ferramentas de rastreamento.</p>
        <h2>Para que usamos</h2>
        <ul>
          <li>Responder pedidos de orçamento e prestar os serviços contratados.</li>
          <li>Avaliar candidatos para oportunidades de trabalho na sua região e área.</li>
        </ul>
        <p>Não vendemos nem compartilhamos seus dados para fins de marketing.</p>
        <h2>Como os dados chegam até nós</h2>
        <p>Os formulários são enviados por meio do serviço FormSubmit, que encaminha as mensagens ao e-mail da Ricap. Os dados ficam guardados na caixa de e-mail da empresa.</p>
        <h2>Por quanto tempo guardamos</h2>
        <ul>
          <li>Pedidos de orçamento: pelo tempo necessário para o atendimento e as obrigações legais do serviço.</li>
          <li>Currículos: por até 12 meses, salvo pedido de exclusão antes disso.</li>
        </ul>
        <h2>Seus direitos</h2>
        <p>Você pode pedir a qualquer momento acesso, correção ou exclusão dos seus dados, ou revogar a autorização dada. Basta enviar o pedido pela nossa <a href={`${import.meta.env.BASE_URL}orcamento/`}>página de contato</a>.</p>
        <h2>Atualizações</h2>
        <p>Esta política pode ser atualizada. A versão vigente está sempre nesta página. Última atualização: dezembro de 2026.</p>
      </article>
    </>
  );
}
