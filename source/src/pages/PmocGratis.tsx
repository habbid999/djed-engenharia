import { useState } from "react";
import { CheckCircle2, Download, ExternalLink, FileSpreadsheet, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";

const FORM_ENDPOINT = "https://formsubmit.co/0d845f5026b8be221938839254b7579b";
/** Só a versão simples é grátis. A planilha completa é paga, na Hotmart. */
const PLANILHA = `${import.meta.env.BASE_URL}downloads/Calculadora-simples-PMOC-Ricap.xlsx`;
const HOTMART = "https://pay.hotmart.com/V108552482X";
const label = "mb-2 block text-xs font-semibold uppercase tracking-wider text-steel";
const input = "h-12 w-full rounded-md border border-navy/20 bg-white px-3.5 text-navy outline-none focus:border-steel";

/** Página usada nos e-mails de prospecção. O endereço antigo (pmoc-gratis.html) redireciona para cá: ver public/pmoc-gratis.html. */
export function PmocGratis() {
  usePageHead("/pmoc-gratis", "Calculadora simples de contrato PMOC, grátis | Ricap Engenharia",
    "Planilha simples e gratuita para calcular o preço de contratos de PMOC, para empresas e técnicos de ar-condicionado.");
  const [erros, setErros] = useState<Record<string, string>>({});
  // O pedido segue num iframe oculto: o FormSubmit leva cerca de um minuto e o download não espera por ele.
  const [enviado, setEnviado] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) || "").trim();
    const er: Record<string, string> = {};
    if (v("nome").length < 3) er["nome"] = "Informe seu nome";
    if (v("empresa").length < 2) er["empresa"] = "Informe a empresa";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) er["email"] = "E-mail inválido";
    if (v("cidade").length < 2) er["cidade"] = "Informe a cidade e o estado";
    if (!fd.get("aceite")) er["aceite"] = "É preciso autorizar para enviar";
    if (Object.keys(er).length) { e.preventDefault(); setErros(er); }
    else setEnviado(true);
  };
  const msg = (k: string) => (erros[k] ? <p className="mt-1.5 text-sm text-red-700">{erros[k]}</p> : null);
  const next = typeof window !== "undefined" ? `${window.location.origin}${import.meta.env.BASE_URL}favicon.svg` : "";

  return (
    <>
      <PageHero crumb="Calculadora de PMOC" light="Calculadora simples de" bold="contrato PMOC">
        <p>Planilha gratuita, de uma página só, que estima o valor mensal de um contrato de PMOC a partir do número de equipamentos, do tempo de visita e dos seus custos. Para empresas e técnicos de ar-condicionado.</p>
      </PageHero>
      <section className="pb-20">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8 text-navy">
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold"><FileSpreadsheet className="h-5 w-5 text-amber" /> O que vem na versão grátis</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Nove campos para preencher com os seus números</li>
                <li>Custo total, preço mínimo e preço mensal sugerido</li>
                <li>Lucro estimado por mês</li>
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">A planilha ajuda a formar o preço. Ela não substitui o PMOC nem a responsabilidade do profissional habilitado.</p>
            </div>
            <div className="rounded-2xl border-2 border-navy/15 p-6">
              <h2 className="font-display text-xl font-extrabold">Versão completa</h2>
              <p className="mt-2 text-muted-foreground">O Precificador de Contrato PMOC traz tempos por tipo de equipamento, inventário do cliente, cálculo detalhado e proposta comercial pronta. É pago e vendido pela Hotmart.</p>
              <a href={HOTMART} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold underline">Ver a versão completa na Hotmart <ExternalLink className="h-4 w-4" /></a>
            </div>
            <div className="rounded-2xl bg-[#EDEBE6] p-6">
              <h2 className="font-display text-xl font-extrabold">Precisa de quem assine o PMOC?</h2>
              <p className="mt-2 text-muted-foreground">A Ricap atua como engenharia parceira: elabora o PMOC, emite as ARTs e a sua empresa continua com o cliente.</p>
              <Link to="/pmoc" className="mt-4 inline-block font-semibold underline">Ver o serviço de PMOC</Link>
            </div>
          </div>
          <div>
          {enviado && (
            <div className="rounded-md bg-[#EDEBE6] p-10 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-steel" strokeWidth={1.5} />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">Sua planilha está pronta</h2>
              <p className="mt-2 text-muted-foreground">Baixe a versão simples no botão abaixo.</p>
              <a href={PLANILHA} download className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-navy px-7 font-semibold text-white transition hover:bg-steel"><Download className="h-5 w-5" /> Baixar a planilha</a>
            </div>
          )}
            <iframe name="envio-pmoc" title="Envio do formulário" className="hidden" tabIndex={-1} aria-hidden="true" />
            <form action={FORM_ENDPOINT} method="POST" target="envio-pmoc" onSubmit={onSubmit} noValidate className={enviado ? "hidden" : "space-y-4"}>
              <h2 className="font-display text-xl font-extrabold text-navy">Baixe a versão grátis</h2>
              <input type="hidden" name="_subject" value="Ricap · Download da calculadora simples de PMOC" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={next} />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <div><label htmlFor="g-nome" className={label}>Nome *</label><input id="g-nome" name="nome" autoComplete="name" className={input} />{msg("nome")}</div>
              <div><label htmlFor="g-emp" className={label}>Empresa *</label><input id="g-emp" name="empresa" autoComplete="organization" className={input} />{msg("empresa")}</div>
              <div><label htmlFor="g-em" className={label}>E-mail *</label><input id="g-em" name="email" type="email" autoComplete="email" className={input} />{msg("email")}</div>
              <div><label htmlFor="g-cid" className={label}>Cidade e estado *</label><input id="g-cid" name="cidade" placeholder="Ex.: Campinas/SP" className={input} />{msg("cidade")}</div>
              <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                <input type="checkbox" name="aceite" value="sim" className="mt-1" />
                <span>Autorizo o uso destes dados para baixar a planilha e, se eu quiser, conversar sobre PMOC, conforme a <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</span>
              </label>{msg("aceite")}
              <button type="submit" className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 font-semibold text-white transition hover:bg-steel"><Send className="h-5 w-5" /> Continuar para o download</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
