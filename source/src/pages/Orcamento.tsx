import { useEffect, useState } from "react";
import { CheckCircle2, ClipboardList, MessageCircle, Paperclip, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Sections";
import { childrenOf, SERVICES, waLink, waAttrs, HAS_WA, type AreaSlug } from "@/lib/site";
import { usePageHead } from "@/lib/head";

const FORM_ENDPOINT = "https://formsubmit.co/0d845f5026b8be221938839254b7579b";
const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];
const label = "mb-2 block text-xs font-semibold uppercase tracking-wider text-steel";
const input = "h-12 w-full rounded-md border border-navy/20 bg-white px-3.5 text-navy outline-none focus:border-steel";

export function Orcamento() {
  usePageHead("/orcamento", "Solicitar orçamento | Ricap Engenharia", "Peça um orçamento de PMOC, laudos NR-13, NR-12, NR-11, responsável técnico ou projetos com ART. Resposta rápida.");
  const [enviado, setEnviado] = useState(false);
  const [next, setNext] = useState("");
  const [servico, setServico] = useState("");
  const [arquivo, setArquivo] = useState<string>("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setEnviado(q.has("enviado"));
    const s = q.get("servico"); if (s) setServico(s);
    setNext(`${window.location.origin}${window.location.pathname.replace(/\/?$/, "/")}?enviado=1`);
  }, []);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const fd = new FormData(e.currentTarget); const er: Record<string, string> = {};
    if (String(fd.get("nome") || "").trim().length < 3) er["nome"] = "Informe seu nome";
    if (String(fd.get("whatsapp") || "").replace(/\D/g, "").length < 10) er["whatsapp"] = "Celular com DDD";
    if (!/^\S+@\S+\.\S+$/.test(String(fd.get("email") || ""))) er["email"] = "E-mail inválido";
    if (String(fd.get("cidade") || "").trim().length < 2) er["cidade"] = "Informe a cidade";
    if (!fd.get("uf")) er["uf"] = "UF";
    if (!fd.get("servico")) er["servico"] = "Escolha o serviço";
    if (String(fd.get("descricao") || "").trim().length < 10) er["descricao"] = "Descreva rapidamente a necessidade";
    if (!fd.get("aceite")) er["aceite"] = "É preciso autorizar para enviar";
    if (Object.keys(er).length) { e.preventDefault(); setErros(er); }
    else setEnviando(true);
  };
  const msg = (k: string) => (erros[k] ? <p className="mt-1.5 text-sm text-red-700">{erros[k]}</p> : null);

  return (
    <>
      <PageHero crumb="Orçamento" light="Solicite um" bold="orçamento">
        <p>Conte o que você precisa. Se tiver uma lista de equipamentos, fotos ou o edital, anexe aqui.{HAS_WA && <> Prefere conversar? <a href={waLink()} {...waAttrs} className="font-semibold text-amber underline">Chame no WhatsApp</a>.</>}</p>
      </PageHero>
      <section className="pb-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10 [&>*]:max-w-3xl">
          {enviado ? (
            <div className="rounded-md bg-[#EDEBE6] p-10 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-steel" strokeWidth={1.5} />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">Pedido recebido!</h2>
              <p className="mt-2 text-muted-foreground">{HAS_WA ? "Respondemos pelo WhatsApp ou e-mail informado. Se for urgente, chame direto no WhatsApp." : "Respondemos em breve pelo contato informado."}</p>
              {HAS_WA && <a href={waLink("Olá! Acabei de enviar um pedido de orçamento pelo site.")} {...waAttrs} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-navy px-7 font-semibold text-white"><MessageCircle className="h-5 w-5" /> Falar no WhatsApp</a>}
            </div>
          ) : (
            <form action={FORM_ENDPOINT} method="POST" encType="multipart/form-data" onSubmit={onSubmit} noValidate className="space-y-8">
              <input type="hidden" name="_subject" value="Ricap · Novo pedido de orçamento" />
              <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={next} />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <fieldset className="space-y-4">
                <legend className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-navy"><ClipboardList className="h-5 w-5 text-amber" /> Seus dados</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label htmlFor="o-nome" className={label}>Nome *</label><input id="o-nome" name="nome" autoComplete="name" className={input} />{msg("nome")}</div>
                  <div><label htmlFor="o-emp" className={label}>Empresa</label><input id="o-emp" name="empresa" autoComplete="organization" className={input} /></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label htmlFor="o-wa" className={label}>WhatsApp *</label><input id="o-wa" name="whatsapp" type="tel" inputMode="tel" placeholder="(11) 99999-9999" className={input} />{msg("whatsapp")}</div>
                  <div><label htmlFor="o-em" className={label}>E-mail *</label><input id="o-em" name="email" type="email" autoComplete="email" className={input} />{msg("email")}</div>
                </div>
                <div className="grid grid-cols-[1fr_96px] gap-4">
                  <div><label htmlFor="o-cid" className={label}>Cidade do serviço *</label><input id="o-cid" name="cidade" className={input} />{msg("cidade")}</div>
                  <div><label htmlFor="o-uf" className={label}>UF *</label><select id="o-uf" name="uf" className={input} defaultValue=""><option value="">Selecione</option>{UFS.map((u) => <option key={u}>{u}</option>)}</select>{msg("uf")}</div>
                </div>
              </fieldset>
              <fieldset className="space-y-4">
                <legend className="mb-4 font-display text-xl font-extrabold text-navy">O que você precisa</legend>
                <div>
                  <label htmlFor="o-svc" className={label}>Serviço *</label>
                  <select id="o-svc" name="servico" value={servico} onChange={(e) => setServico(e.target.value)} className={input}>
                    <option value="">Selecione</option>
                    {SERVICES.map((a) => (<optgroup key={a.path} label={a.short}><option>{a.short}</option>{childrenOf(a.path as AreaSlug).map((k) => <option key={k.path}>{k.short}</option>)}</optgroup>))}
                    <option>Outro / não sei</option>
                  </select>{msg("servico")}
                </div>
                <div>
                  <label htmlFor="o-desc" className={label}>Descreva a necessidade *</label>
                  <textarea id="o-desc" name="descricao" rows={5} placeholder="Ex.: 3 compressores de 200 L em uma oficina; PMOC para clínica com 12 splits; RT para empresa de climatização…" className="w-full rounded-md border border-navy/20 bg-white p-3.5 text-navy outline-none focus:border-steel" />{msg("descricao")}
                </div>
                <div>
                  <span className={label}>Anexo (opcional)</span>
                  <label htmlFor="o-arq" className="flex cursor-pointer items-center gap-2 border rounded-md border-2 border-dashed border-navy/20 bg-white px-4 py-5 text-sm text-muted-foreground hover:border-steel">
                    <Paperclip className="h-4 w-4" /> {arquivo || "Lista de equipamentos, fotos, planta ou edital (até 5 MB)"}
                  </label>
                  <input id="o-arq" name="anexo" type="file" className="sr-only" onChange={(e) => setArquivo(e.target.files?.[0]?.name ?? "")} />
                </div>
              </fieldset>
              <div className="space-y-4">
                <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" name="aceite" value="sim" className="mt-1" />
                  <span>Autorizo o uso destes dados para responder ao meu pedido, conforme a <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</span>
                </label>{msg("aceite")}
                <button type="submit" className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 font-semibold text-white transition hover:bg-steel"><Send className="h-5 w-5" /> {enviando ? "Enviando, aguarde…" : "Enviar pedido"}</button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
