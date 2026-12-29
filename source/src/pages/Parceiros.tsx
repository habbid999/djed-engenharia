import { useState } from "react";
import { ArrowRight, Building2, CheckCircle2, Handshake, ClipboardList, FileCheck2, MapPin, Paperclip, Send, ShieldCheck, UserRound, Wrench } from "lucide-react";
import { usePageHead } from "@/lib/head";
import { FORM_ENDPOINT } from "./TrabalheConosco";
import { PartnerNetwork } from "@/components/site/PartnerNetwork";

const UFS = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
const TIPOS = [
  "Caldeiraria", "Serralheria e estruturas metálicas", "Usinagem", "Soldagem", "Inspeção de equipamentos (NR-13)",
  "Ensaios não destrutivos (END)", "Laboratório de ensaios", "Climatização e refrigeração", "Manutenção industrial",
  "Montagem mecânica", "Instalações elétricas", "Pintura e revestimentos", "Içamento e movimentação de cargas",
  "Linha de vida e trabalho em altura", "Calibração e metrologia", "Ar comprimido e utilidades", "Outro",
];
const CERTS = ["ISO 9001", "ISO 14001", "ISO 45001", "ISO/IEC 17025", "SNQC / Abendi", "Soldadores qualificados (ASME/AWS)", "Registro no CREA", "Registro no CFT/CRT"];
const PORTES = ["MEI", "Microempresa (ME)", "Pequeno porte (EPP)", "Médio porte", "Grande porte"];
const MAX_MB = 5;

const label = "mb-2 block text-xs font-semibold uppercase tracking-wider text-steel";
const input = "h-12 w-full rounded-md border border-navy/20 bg-white px-3.5 text-navy outline-none focus:border-steel";
const area = "w-full rounded-md border border-navy/20 bg-white p-3.5 text-navy outline-none focus:border-steel";

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={`rounded-full border-2 px-4 py-2 text-sm transition ${on ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy hover:border-navy"}`}>
      {children}
    </button>
  );
}
function Legend({ icon: Icon, n, children }: { icon: typeof Building2; n: number; children: React.ReactNode }) {
  return (
    <legend className="mb-5 flex w-full items-center gap-3 border-b border-navy/10 pb-3 font-display text-xl font-extrabold text-navy">
      <span className="font-mono text-xs font-normal text-steel">0{n}</span><Icon className="h-5 w-5 text-amber" /> {children}
    </legend>
  );
}
function Field({ id, l, req, err, className = "", ...p }: { id: string; l: string; req?: boolean; err?: string | undefined; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className={label}>{l}{req && " *"}</label>
      <input id={id} className={input} aria-invalid={!!err} {...p} />
      {err ? <p className="mt-1.5 text-sm text-red-700">{err}</p> : null}
    </div>
  );
}

export const CADASTRO_URL = `${import.meta.env.BASE_URL}parceiros/cadastro/`;

export function Parceiros() {
  usePageHead("/parceiros", "Nossos parceiros | Ricap Engenharia",
    "Caldeirarias, serralherias, empresas de inspeção, END, manutenção e outras empresas técnicas parceiras da Ricap Engenharia, no mapa e em lista.");
  return (
    <>
      <section className="pb-8 pt-28 md:pt-36">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-8 px-5 md:px-10">
          <div className="max-w-2xl">
            <nav aria-label="Trilha" className="text-sm text-muted-foreground"><a href={import.meta.env.BASE_URL} className="hover:text-navy">Início</a> <span className="mx-1.5">/</span> <span className="text-navy">Nossos parceiros</span></nav>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-navy md:text-6xl"><span className="font-light">Nossos </span><span className="font-extrabold">parceiros</span></h1>
            <p className="mt-4 text-lg text-muted-foreground">Empresas técnicas que trabalham com a Ricap: caldeirarias, serralherias, inspeção, END e manutenção. Encontre um parceiro na sua região.</p>
          </div>
          <a href={CADASTRO_URL} className="group relative flex max-w-xs items-center gap-3 rounded-2xl rounded-br-sm bg-navy px-5 py-4 text-left text-white shadow-lg transition hover:bg-steel">
            <Handshake className="h-8 w-8 shrink-0 text-amber" strokeWidth={1.5} />
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight">Seja nosso parceiro</span>
              <span className="block text-sm text-white/75">Cadastre sua empresa</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" />
          </a>
        </div>
      </section>
      <PartnerNetwork heading={false} />
    </>
  );
}

export function ParceirosCadastro() {
  usePageHead("/parceiros/cadastro", "Seja nosso parceiro: cadastro | Ricap Engenharia",
    "Cadastre sua empresa técnica na rede de parceiros da Ricap Engenharia para receber indicações e subcontratações na sua região.");
  const enviado = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("enviado");
  const [tipos, setTipos] = useState<string[]>([]);
  const [ufs, setUfs] = useState<string[]>([]);
  const [certs, setCerts] = useState<string[]>([]);
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const onFile = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f && f.size > MAX_MB * 1024 * 1024) { setErros((p) => ({ ...p, [k]: `Arquivo maior que ${MAX_MB} MB` })); e.target.value = ""; return; }
    setErros((p) => ({ ...p, [k]: "" })); setFiles((p) => ({ ...p, [k]: f }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) || "").trim();
    const er: Record<string, string> = {};
    if (v("razao_social").length < 3) er["razao_social"] = "Informe a razão social";
    if (v("cnpj").replace(/\D/g, "").length !== 14) er["cnpj"] = "CNPJ com 14 dígitos";
    if (v("cidade").length < 2) er["cidade"] = "Informe a cidade";
    if (!v("uf")) er["uf"] = "Escolha o estado";
    if (v("responsavel").split(/\s+/).length < 2) er["responsavel"] = "Nome e sobrenome";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) er["email"] = "E-mail inválido";
    if (v("telefone").replace(/\D/g, "").length < 10) er["telefone"] = "Telefone com DDD";
    if (!tipos.length) er["tipos"] = "Escolha ao menos um tipo de serviço";
    if (!ufs.length) er["ufs"] = "Marque ao menos um estado";
    if (v("servicos").length < 30) er["servicos"] = "Descreva os serviços (mínimo 30 caracteres)";
    if (!fd.get("declaracao")) er["declaracao"] = "Confirme a declaração";
    if (!fd.get("aceite_lgpd")) er["aceite_lgpd"] = "É preciso autorizar para enviar";
    if (Object.values(er).some(Boolean)) { e.preventDefault(); setErros(er); document.querySelector("[aria-invalid=true], .text-red-700")?.scrollIntoView({ behavior: "smooth", block: "center" }); }
    else setEnviando(true);
  };
  const msg = (k: string) => (erros[k] ? <p className="mt-1.5 text-sm text-red-700">{erros[k]}</p> : null);
  const next = typeof window !== "undefined" ? `${window.location.origin}${import.meta.env.BASE_URL}parceiros/cadastro/?enviado=1` : "";

  // Chamado como função, não como <Upload />: definido aqui dentro, como componente ele seria remontado e perderia o arquivo.
  const upload = ({ k, l, hint }: { k: string; l: string; hint: string }) => (
    <div>
      <span className={label}>{l}</span>
      <label htmlFor={`c-${k}`} className={`flex cursor-pointer items-center justify-between gap-3 rounded-md border px-3 py-4 text-sm ${files[k] ? "border-steel bg-white text-navy" : "border-dashed border-navy/20 bg-white text-muted-foreground hover:border-navy"}`}>
        <span className="flex min-w-0 items-center gap-2"><Paperclip className="h-4 w-4 shrink-0" /><span className="truncate">{files[k]?.name ?? hint}</span></span>
        {files[k] && <span className="shrink-0 text-xs text-steel">Trocar</span>}
      </label>
      <input id={`c-${k}`} name={k} type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" className="sr-only" onChange={onFile(k)} />
      {msg(k)}
    </div>
  );

  return (
    <>
      <section id="cadastro" className="pb-20 pt-28 md:pt-36">
        <div className="mx-auto mb-10 max-w-[90rem] px-5 md:px-10">
          <nav aria-label="Trilha" className="text-sm text-muted-foreground"><a href={import.meta.env.BASE_URL} className="hover:text-navy">Início</a> <span className="mx-1.5">/</span> <a href={`${import.meta.env.BASE_URL}parceiros/`} className="hover:text-navy">Nossos parceiros</a> <span className="mx-1.5">/</span> <span className="text-navy">Cadastro</span></nav>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-steel">Seja nosso parceiro</p>
          <h1 className="mt-2 font-display text-4xl font-light leading-[1.08] tracking-tight text-navy md:text-6xl">Cadastre sua <span className="font-extrabold">empresa</span></h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Cadastre sua empresa para ser indicada aos nossos clientes ou subcontratada nos serviços que captamos na sua região.</p>
          <a href={`${import.meta.env.BASE_URL}parceiros/`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-steel hover:text-navy">← Voltar para o mapa de parceiros</a>
        </div>
        <div id="cadastro-form" className="mx-auto max-w-[90rem] px-5 md:px-10 [&>*]:max-w-3xl">
          {enviado ? (
            <div className="rounded-md bg-[#EDEBE6] p-10 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-steel" strokeWidth={1.5} />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">Cadastro recebido!</h2>
              <p className="mt-2 text-muted-foreground">Vamos analisar as informações. Se precisarmos de algum documento, entramos em contato.</p>
            </div>
          ) : (
            <>
              <ol className="mb-12 grid gap-3 sm:grid-cols-3">
                {[["Cadastro", "Preencha os dados e anexe documentos."], ["Análise", "Avaliamos qualificação e documentação."], ["Parceria", "Indicamos ou subcontratamos sua empresa quando houver demanda."]].map(([t, d], i) => (
                  <li key={t} className="rounded-2xl border border-navy/10 bg-white p-5">
                    <span className="font-mono text-xs text-amber">0{i + 1}</span>
                    <p className="mt-1 font-display text-lg font-extrabold text-navy">{t}</p>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </li>
                ))}
              </ol>

              <form action={FORM_ENDPOINT} method="POST" encType="multipart/form-data" onSubmit={onSubmit} noValidate className="space-y-12">
                <input type="hidden" name="_subject" value="Ricap · Novo cadastro na rede de parceiros" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value={next} />
                <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
                <input type="hidden" name="tipos_de_servico" value={tipos.join(", ")} />
                <input type="hidden" name="estados_atendidos" value={ufs.join(", ")} />
                <input type="hidden" name="certificacoes" value={certs.join(", ")} />

                <fieldset className="space-y-4">
                  <Legend icon={Building2} n={1}>Dados da empresa</Legend>
                  <Field id="c-razao" name="razao_social" l="Razão social" req err={erros["razao_social"]} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="c-fantasia" name="nome_fantasia" l="Nome fantasia" />
                    <Field id="c-cnpj" name="cnpj" l="CNPJ" req inputMode="numeric" placeholder="00.000.000/0000-00" err={erros["cnpj"]} />
                    <Field id="c-ie" name="inscricao_estadual" l="Inscrição estadual" />
                    <Field id="c-im" name="inscricao_municipal" l="Inscrição municipal" />
                    <Field id="c-ano" name="ano_fundacao" l="Ano de fundação" inputMode="numeric" />
                    <div>
                      <label htmlFor="c-porte" className={label}>Porte</label>
                      <select id="c-porte" name="porte" className={input} defaultValue=""><option value="" disabled>Selecione</option>{PORTES.map((p) => <option key={p}>{p}</option>)}</select>
                    </div>
                    <Field id="c-func" name="funcionarios" l="Nº de funcionários" inputMode="numeric" />
                    <Field id="c-site" name="site" l="Site ou Instagram" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
                    <Field id="c-cep" name="cep" l="CEP" inputMode="numeric" />
                    <Field id="c-end" name="endereco" l="Endereço" placeholder="Rua, número, bairro" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
                    <Field id="c-cidade" name="cidade" l="Cidade" req err={erros["cidade"]} />
                    <div>
                      <label htmlFor="c-uf" className={label}>Estado *</label>
                      <select id="c-uf" name="uf" className={input} defaultValue="" aria-invalid={!!erros["uf"]}><option value="" disabled>UF</option>{UFS.map((u) => <option key={u}>{u}</option>)}</select>{msg("uf")}
                    </div>
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <Legend icon={UserRound} n={2}>Contato comercial</Legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="c-resp" name="responsavel" l="Responsável" req autoComplete="name" err={erros["responsavel"]} />
                    <Field id="c-cargo" name="cargo" l="Cargo" />
                    <Field id="c-email" name="email" type="email" l="E-mail" req autoComplete="email" err={erros["email"]} />
                    <Field id="c-tel" name="telefone" type="tel" l="Telefone / WhatsApp" req inputMode="tel" placeholder="(11) 99999-9999" err={erros["telefone"]} />
                  </div>
                </fieldset>

                <fieldset>
                  <Legend icon={Wrench} n={3}>Serviços que a empresa executa *</Legend>
                  <div className="flex flex-wrap gap-2">{TIPOS.map((t) => <Chip key={t} on={tipos.includes(t)} onClick={() => toggle(tipos, setTipos, t)}>{t}</Chip>)}</div>
                  {msg("tipos")}
                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="c-serv" className={label}>Descrição dos serviços *</label>
                      <textarea id="c-serv" name="servicos" rows={4} className={area} placeholder="O que vocês fazem, para quais setores e de que porte são os trabalhos." aria-invalid={!!erros["servicos"]} />{msg("servicos")}
                    </div>
                    <div>
                      <label htmlFor="c-equip" className={label}>Principais equipamentos e capacidade</label>
                      <textarea id="c-equip" name="equipamentos" rows={3} className={area} placeholder="Ex.: guindaste 40 t, ultrassom phased array, dobradeira 3 m, capacidade de 20 t/mês de estrutura." />
                    </div>
                    <div>
                      <label htmlFor="c-clientes" className={label}>Principais clientes ou obras de referência</label>
                      <textarea id="c-clientes" name="referencias" rows={3} className={area} />
                    </div>
                  </div>
                </fieldset>

                <fieldset>
                  <Legend icon={MapPin} n={4}>Onde atende *</Legend>
                  <div className="flex flex-wrap gap-2">
                    <Chip on={ufs.length === UFS.length} onClick={() => setUfs(ufs.length === UFS.length ? [] : [...UFS])}>Todo o Brasil</Chip>
                    {UFS.map((u) => <Chip key={u} on={ufs.includes(u)} onClick={() => toggle(ufs, setUfs, u)}>{u}</Chip>)}
                  </div>
                  {msg("ufs")}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <Field id="c-regioes" name="cidades_regioes" l="Cidades ou regiões principais" />
                    <div>
                      <label htmlFor="c-emerg" className={label}>Atende emergências?</label>
                      <select id="c-emerg" name="atende_emergencia" className={input} defaultValue=""><option value="" disabled>Selecione</option><option>Sim, 24 h</option><option>Sim, em horário comercial</option><option>Não</option></select>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <Legend icon={FileCheck2} n={5}>Qualificação técnica</Legend>
                  <div>
                    <span className={label}>Certificações e registros</span>
                    <div className="flex flex-wrap gap-2">{CERTS.map((c) => <Chip key={c} on={certs.includes(c)} onClick={() => toggle(certs, setCerts, c)}>{c}</Chip>)}</div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="c-rt" name="responsavel_tecnico" l="Responsável técnico (nome e título)" />
                    <Field id="c-rtreg" name="registro_rt" l="Registro do RT (CREA/CFT)" />
                    <Field id="c-qtec" name="equipe_tecnica" l="Equipe técnica (qtd. e funções)" placeholder="Ex.: 2 inspetores N2, 4 soldadores" />
                    <Field id="c-nrs" name="treinamentos_nr" l="Treinamentos NR da equipe" placeholder="Ex.: NR-10, NR-12, NR-33, NR-35" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-sst" className={label}>Documentação de SST (PGR e PCMSO)</label>
                      <select id="c-sst" name="documentacao_sst" className={input} defaultValue=""><option value="" disabled>Selecione</option><option>Em dia</option><option>Em atualização</option><option>Não possui</option></select>
                    </div>
                    <div>
                      <label htmlFor="c-seg" className={label}>Seguro de responsabilidade civil</label>
                      <select id="c-seg" name="seguro_rc" className={input} defaultValue=""><option value="" disabled>Selecione</option><option>Possui</option><option>Não possui</option></select>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <Legend icon={ClipboardList} n={6}>Documentos (opcional)</Legend>
                  <p className="text-sm text-muted-foreground">PDF, imagem ou Word, até {MAX_MB} MB cada. Podemos pedir outros documentos na análise.</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {upload({ k: "cartao_cnpj", l: "Cartão CNPJ", hint: "Anexar cartão CNPJ" })}
                    {upload({ k: "apresentacao", l: "Apresentação ou portfólio", hint: "Anexar apresentação" })}
                    {upload({ k: "certificados", l: "Certificados e registros", hint: "Anexar em um único PDF" })}
                    {upload({ k: "documentos_sst", l: "Documentos de SST", hint: "PGR, PCMSO ou ASOs (opcional)" })}
                  </div>
                </fieldset>

                <div className="space-y-5">
                  <div className="flex gap-3 rounded-2xl bg-[#EDEBE6] p-5 text-sm text-navy/80">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-steel" />
                    <p><strong className="text-navy">Proteção de dados (LGPD).</strong> Usamos estes dados só para cadastrar, avaliar e contatar sua empresa sobre oportunidades de parceria. Quando sua empresa for indicada ou subcontratada para um trabalho, nome, contato e qualificação podem ser apresentados ao cliente. Nome, cidade e serviços só aparecem no mapa público do site se você autorizar abaixo. Os dados ficam guardados por até 24 meses ou até você pedir a exclusão, e não são vendidos nem cedidos para outros fins.</p>
                  </div>
                  <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" name="declaracao" value="sim" className="mt-1" />
                    <span>Declaro que as informações são verdadeiras e entendo que o cadastro não gera vínculo nem garantia de indicação ou contratação.</span>
                  </label>
                  {msg("declaracao")}
                  <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" name="aceite_lgpd" value="sim" className="mt-1" />
                    <span>Autorizo a Ricap Engenharia a tratar os dados da empresa e de seus representantes conforme acima e a <a href={`${import.meta.env.BASE_URL}privacidade/`} className="underline">Política de Privacidade</a> (Lei 13.709/2018).</span>
                  </label>
                  {msg("aceite_lgpd")}
                  <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" name="autoriza_divulgacao_publica" value="sim" className="mt-1" />
                    <span>Autorizo exibir o nome da empresa, a cidade e os serviços no mapa público da rede de parceiros (opcional).</span>
                  </label>
                  <button type="submit" className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 font-semibold text-white transition hover:bg-steel">
                    <Send className="h-5 w-5" /> {enviando ? "Enviando, aguarde…" : "Enviar cadastro"}</button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
