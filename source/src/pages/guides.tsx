import { GuideCards, GuideLayout } from "@/components/site/Guide";
import { Nr13Guide, PmocGuide } from "@/components/site/GuideContent";
import { PageHero } from "@/components/site/Sections";
import { usePageHead } from "@/lib/head";

export function Guias() {
  usePageHead("/guias", "Guias gratuitos de PMOC e NR-13 | Ricap Engenharia", "Guias e checklists gratuitos para empresas: PMOC do ar-condicionado e NR-13 para compressores e vasos de pressão.");
  return (
    <>
      <PageHero crumb="Guias" light="Guias" bold="gratuitos">
        <p>Checklists práticos para você conferir a situação da sua empresa antes da fiscalização. Leia online ou baixe em PDF.</p>
      </PageHero>
      <section className="pb-20"><div className="mx-auto max-w-6xl px-5"><GuideCards /></div></section>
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
