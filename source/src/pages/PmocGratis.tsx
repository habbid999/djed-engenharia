import { useState } from "react";
import { CheckCircle2, FileSpreadsheet, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";

const FORM_ENDPOINT = "https://formsubmit.co/0d845f5026b8be221938839254b7579b";
const label = "mb-2 block text-xs font-semibold uppercase tracking-wider text-steel";
const input = "h-12 w-full rounded-md border border-navy/20 bg-white px-3.5 text-navy outline-none focus:border-steel";

/** Página usada nos e-mails de prospecção. O endereço antigo (pmoc-gratis.html) redireciona para cá: ver public/pmoc-gratis.html. */
export function PmocGratis() {
  usePageHead("/pmoc-gratis", "Precificador de contrato PMOC grátis | Ricap Engenharia",
    "Planilha gratuita para calcular o preço de contratos de PMOC, para empresas e técnicos de ar-condicionado. Receba por e-mail.");
  const enviado = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("enviado");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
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
    else setEnviando(true);
  };
  const msg = (k: string) => (erros[k] ? <p className="mt-1.5 text-sm text-red-700">{erros[k]}</p> : null);
  const next = typeof window !== "undefined" ? `${window.location.origin}${import.meta.env.BASE_URL}pmoc-gratis/?enviado=1` : "";

  return (
    <>
      <PageHero crumb="Precificador de PMOC" light="Precificador de contrato" bold="PMOC grátis">
        <p>Planilha que calcula o valor mensal de um contrato de PMOC a partir do número de equipamentos, das horas de visita e dos seus custos. Para empresas e técnicos de ar-condicionado.</p>
      </PageHero>
      <section className="pb-20">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8 text-navy">
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold"><FileSpreadsheet className="h-5 w-5 text-amber" /> O que vem na planilha</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Preço mensal recomendado, preço mínimo e lucro do contrato</li>
                <li>Lista dos equipamentos do cliente, com tempos de visita e de limpeza</li>
                <li>Proposta comercial montada a partir dos dados</li>
                <li>Instruções de uso e um exemplo preenchido</li>
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">A planilha ajuda a formar o preço. Ela não substitui o PMOC nem a responsabilidade do profissional habilitado.</p>
            </div>
            <div className="rounded-2xl bg-[#EDEBE6] p-6">
              <h2 className="font-display text-xl font-extrabold">Precisa de quem assine o PMOC?</h2>
              <p className="mt-2 text-muted-foreground">A Ricap atua como engenharia parceira: elabora o PMOC, emite as ARTs e a sua empresa continua com o cliente.</p>
              <Link to="/pmoc" className="mt-4 inline-block font-semibold underline">Ver o serviço de PMOC</Link>
            </div>
          </div>
          {enviado ? (
            <div className="self-start rounded-md bg-[#EDEBE6] p-10 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-steel" strokeWidth={1.5} />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">Pedido recebido!</h2>
              <p className="mt-2 text-muted-foreground">Vamos enviar a planilha para o e-mail informado.</p>
            </div>
          ) : (
            <form action={FORM_ENDPOINT} method="POST" onSubmit={onSubmit} noValidate className="space-y-4">
              <h2 className="font-display text-xl font-extrabold text-navy">Receba por e-mail</h2>
              <input type="hidden" name="_subject" value="Ricap · Pedido do Precificador de PMOC" />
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
                <span>Autorizo o uso destes dados para receber a planilha e, se eu quiser, conversar sobre PMOC, conforme a <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</span>
              </label>{msg("aceite")}
              <button type="submit" className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 font-semibold text-white transition hover:bg-steel"><Send className="h-5 w-5" /> {enviando ? "Enviando, aguarde…" : "Quero receber a planilha"}</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
