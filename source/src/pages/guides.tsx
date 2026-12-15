import { GuideCards, GuideLayout } from "@/components/site/Guide";
import { Nr13Guide, PmocGuide } from "@/components/site/GuideContent";
import { Eyebrow, TechPattern } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";

export function Guias() {
  usePageHead("/guias", "Guias gratuitos de PMOC e NR-13 | Ricap Engenharia", "Guias e checklists gratuitos para empresas: PMOC do ar-condicionado e NR-13 para compressores e vasos de pressão.");
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-36 text-sky">
        <TechPattern />
        <div className="relative mx-auto max-w-6xl px-5">
          <Eyebrow light>Conteúdo</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold text-white md:text-5xl">Guias gratuitos</h1>
          <p className="mt-5 max-w-2xl text-lg">Checklists práticos para você conferir a situação da sua empresa antes da fiscalização. Leia online ou baixe em PDF.</p>
        </div>
      </section>
      <section className="py-16"><div className="mx-auto max-w-6xl px-5"><GuideCards /></div></section>
    </>
  );
}
export function GuiaPmoc() {
  usePageHead("/guias/precisa-de-pmoc", "Minha empresa precisa de PMOC? Guia e checklist | Ricap", "Entenda quem é obrigado a ter PMOC pela Lei 13.589/2018, o que o plano deve conter e um checklist rápido para conferir.");
  return <GuideLayout path="/guias/precisa-de-pmoc"><PmocGuide /></GuideLayout>;
}
export function GuiaNr13() {
  usePageHead("/guias/checklist-nr-13", "Checklist NR-13 para compressores e vasos de pressão | Ricap", "Checklist gratuito da NR-13: equipamento e documentação que a fiscalização costuma verificar em compressores, caldeiras e vasos de pressão.");
  return <GuideLayout path="/guias/checklist-nr-13"><Nr13Guide /></GuideLayout>;
}
