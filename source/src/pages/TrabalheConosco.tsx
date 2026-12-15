import { useState } from "react";
import { Briefcase, CheckCircle2, MapPin, Paperclip, Send, Users } from "lucide-react";
import { Eyebrow, TechPattern } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";

// Formulário enviado por FormSubmit (formsubmit.co): chega por e-mail com o currículo em anexo.
export const FORM_ENDPOINT = "https://formsubmit.co/eng.guilhermedelucena@outlook.com";

const CIDADES: { uf: string; lista: string[] }[] = [
  { uf: "PB", lista: ["João Pessoa", "Campina Grande", "Patos"] },
  { uf: "RN", lista: ["Natal", "Mossoró", "Caicó"] },
  { uf: "PE", lista: ["Recife", "Caruaru", "Petrolina"] },
  { uf: "SP", lista: ["São Paulo e Grande SP", "Campinas", "Ribeirão Preto", "Sorocaba", "São José dos Campos", "Santos", "Outras do interior de SP"] },
  { uf: "PR", lista: ["Curitiba", "Londrina", "Maringá"] },
  { uf: "SC", lista: ["Florianópolis", "Joinville", "Blumenau"] },
  { uf: "GO", lista: ["Goiânia", "Anápolis"] },
  { uf: "MS", lista: ["Campo Grande", "Dourados"] },
  { uf: "AM", lista: ["Manaus"] },
  { uf: "RO", lista: ["Porto Velho", "Ji-Paraná"] },
];
const AREAS = [
  "Engenharia mecânica", "Engenharia elétrica", "Engenharia civil", "Segurança do trabalho",
  "Climatização e refrigeração", "Manutenção industrial", "Inspeção de equipamentos (NR-13, END)",
  "Içamento e rigging", "Projetos e desenho técnico (CAD)", "Comercial / atendimento", "Outra",
];
const MAX_MB = 5;

const label = "mb-2 block text-xs font-semibold uppercase tracking-wider text-steel";
const input = "h-11 w-full border border-border bg-white px-3 text-navy outline-none focus:border-steel";

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={`border px-3 py-1.5 text-sm transition ${on ? "border-navy bg-navy text-white" : "border-border bg-white text-navy hover:border-steel"}`}>
      {children}
    </button>
  );
}

export function TrabalheConosco() {
  usePageHead("/trabalhe-conosco", "Trabalhe com a gente | Ricap Engenharia",
    "Engenheiros, técnicos e projetistas: envie seu currículo e diga em quais cidades pode atuar presencialmente com a Ricap Engenharia.");
  const enviado = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("enviado");
  const [cidades, setCidades] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [cv, setCv] = useState<File | null>(null);
  const [erros, setErros] = useState<Record<string, string>>({});
  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const onCv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f && !/\.(pdf|docx?)$/i.test(f.name)) { setErros((p) => ({ ...p, cv: "Envie em PDF, DOC ou DOCX" })); e.target.value = ""; return; }
    if (f && f.size > MAX_MB * 1024 * 1024) { setErros((p) => ({ ...p, cv: `Arquivo maior que ${MAX_MB} MB` })); e.target.value = ""; return; }
    setErros((p) => ({ ...p, cv: "" })); setCv(f);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const fd = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (String(fd.get("nome") || "").trim().split(/\s+/).length < 2) er.nome = "Informe nome e sobrenome";
    if (!/^\S+@\S+\.\S+$/.test(String(fd.get("email") || ""))) er.email = "E-mail inválido";
    if (String(fd.get("whatsapp") || "").replace(/\D/g, "").length < 10) er.whatsapp = "Celular com DDD";
    if (!cidades.length && !String(fd.get("outras_cidades") || "").trim()) er.cidades = "Marque ao menos uma cidade ou escreva onde pode atuar";
    if (!areas.length) er.areas = "Escolha ao menos uma área";
    if (!cv) er.cv = "Anexe seu currículo";
    if (String(fd.get("resumo") || "").trim().length < 20) er.resumo = "Conte um pouco mais (mínimo 20 caracteres)";
    if (!fd.get("aceite")) er.aceite = "É preciso autorizar para enviar";
    if (Object.values(er).some(Boolean)) { e.preventDefault(); setErros(er); }
  };
  const msg = (k: string) => (erros[k] ? <p className="mt-1.5 text-sm text-red-700">{erros[k]}</p> : null);
  const next = typeof window !== "undefined" ? `${window.location.origin}${import.meta.env.BASE_URL}trabalhe-conosco/?enviado=1` : "";

  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-36 text-sky">
        <TechPattern />
        <div className="relative mx-auto max-w-6xl px-5">
          <Eyebrow light>Trabalhe com a gente</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">Faça parte da rede de engenharia da Ricap</h1>
          <p className="mt-6 max-w-2xl text-lg">
            Atendemos empresas em vários estados e estamos sempre conhecendo engenheiros, técnicos e projetistas para visitas, inspeções e projetos, de forma pontual ou contínua. Diga onde você pode atuar e envie seu currículo.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-5">
          {enviado ? (
            <div className="border border-border bg-white p-10 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-steel" strokeWidth={1.5} />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">Currículo recebido!</h2>
              <p className="mt-2 text-muted-foreground">Obrigado. Quando surgir uma demanda na sua região e área, entramos em contato pelo WhatsApp ou e-mail.</p>
            </div>
          ) : (
            <form action={FORM_ENDPOINT} method="POST" encType="multipart/form-data" onSubmit={onSubmit} noValidate className="space-y-10">
              <input type="hidden" name="_subject" value="Ricap · Novo currículo (Trabalhe com a gente)" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={next} />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <input type="hidden" name="cidades_presencial" value={cidades.join(", ")} />
              <input type="hidden" name="areas_de_atuacao" value={areas.join(", ")} />

              <fieldset className="space-y-4">
                <legend className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-navy"><Users className="h-5 w-5 text-amber" /> Seus dados</legend>
                <div>
                  <label htmlFor="t-nome" className={label}>Nome completo *</label>
                  <input id="t-nome" name="nome" autoComplete="name" className={input} aria-invalid={!!erros.nome} />{msg("nome")}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="t-email" className={label}>E-mail *</label>
                    <input id="t-email" name="email" type="email" autoComplete="email" className={input} aria-invalid={!!erros.email} />{msg("email")}
                  </div>
                  <div>
                    <label htmlFor="t-wa" className={label}>Celular / WhatsApp *</label>
                    <input id="t-wa" name="whatsapp" type="tel" inputMode="tel" placeholder="(84) 99999-9999" autoComplete="tel" className={input} aria-invalid={!!erros.whatsapp} />{msg("whatsapp")}
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-2 flex items-center gap-2 font-display text-xl font-extrabold text-navy"><MapPin className="h-5 w-5 text-amber" /> Onde pode atuar presencialmente? *</legend>
                <p className="mb-5 text-sm text-muted-foreground">Marque todas as cidades e regiões em que pode fazer visitas e inspeções.</p>
                <div className="space-y-4">
                  {CIDADES.map((g) => (
                    <div key={g.uf} className="flex flex-col gap-2 sm:flex-row sm:items-start">
                      <span className="w-10 shrink-0 pt-1.5 text-sm font-extrabold text-steel">{g.uf}</span>
                      <div className="flex flex-wrap gap-2">
                        {g.lista.map((c) => { const v = `${c}/${g.uf}`; return <Chip key={v} on={cidades.includes(v)} onClick={() => toggle(cidades, setCidades, v)}>{c}</Chip>; })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <label htmlFor="t-outras" className={label}>Outras cidades ou regiões (opcional)</label>
                  <input id="t-outras" name="outras_cidades" placeholder="Ex.: Feira de Santana/BA e região" className={input} />
                </div>
                {msg("cidades")}
              </fieldset>

              <fieldset>
                <legend className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-navy"><Briefcase className="h-5 w-5 text-amber" /> Área de atuação *</legend>
                <div className="flex flex-wrap gap-2">
                  {AREAS.map((a) => <Chip key={a} on={areas.includes(a)} onClick={() => toggle(areas, setAreas, a)}>{a}</Chip>)}
                </div>
                {msg("areas")}
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-navy"><Paperclip className="h-5 w-5 text-amber" /> Currículo e resumo</legend>
                <div>
                  <span className={label}>Currículo *</span>
                  <label htmlFor="t-cv" className={`flex cursor-pointer items-center justify-between gap-3 border px-3 py-4 text-sm ${cv ? "border-steel bg-white text-navy" : "border-dashed border-border bg-white text-muted-foreground hover:border-steel"}`}>
                    <span className="flex min-w-0 items-center gap-2"><Paperclip className="h-4 w-4 shrink-0" /><span className="truncate">{cv ? cv.name : `Anexar currículo em PDF, DOC ou DOCX (até ${MAX_MB} MB)`}</span></span>
                    {cv && <span className="shrink-0 text-xs text-steel">Trocar</span>}
                  </label>
                  <input id="t-cv" name="curriculo" type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={onCv} />
                  {msg("cv")}
                </div>
                <div>
                  <label htmlFor="t-resumo" className={label}>Resumo profissional *</label>
                  <textarea id="t-resumo" name="resumo" rows={5} placeholder="Formação, registro no CREA (se tiver), principais experiências e o tipo de trabalho que procura." className="w-full border border-border bg-white p-3 text-navy outline-none focus:border-steel" aria-invalid={!!erros.resumo} />
                  {msg("resumo")}
                </div>
              </fieldset>

              <div className="space-y-4">
                <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" name="aceite" value="sim" className="mt-1" />
                  <span>Autorizo a Ricap Engenharia a guardar meus dados e currículo por até 12 meses para oportunidades de trabalho (LGPD). Posso pedir a exclusão a qualquer momento pelo WhatsApp. Veja a <a href={`${import.meta.env.BASE_URL}privacidade/`} className="underline">Política de Privacidade</a>.</span>
                </label>
                {msg("aceite")}
                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 bg-amber px-6 py-4 font-semibold text-navy transition hover:brightness-110">
                  <Send className="h-5 w-5" /> Enviar currículo
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
