import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Outlet, RouterProvider, createRootRoute, createRoute, createRouter, Link } from "@tanstack/react-router";
import "./styles.css";
import { Header } from "@/components/site/Header";
import { Footer, WhatsAppFloat } from "@/components/site/Footer";
import { Home } from "@/pages/Home";
import { TrabalheConosco } from "@/pages/TrabalheConosco";
import { Parceiros, ParceirosCadastro } from "@/pages/Parceiros";
import { Orcamento } from "@/pages/Orcamento";
import { PmocGratis } from "@/pages/PmocGratis";
import { Privacidade } from "@/pages/Privacidade";
import { Guias, GuiaPmoc, GuiaNr13, GuiaQualidadeAr, GuiaVentilacao, GuiaArt, GuiaAvcb, Normas, Glossario } from "@/pages/guides";
import { EngenhariaIndustrial, GestaoManutencao, QualidadeAr, ProjetoClimatizacao, PlhNr13, LinhaDeVida, Pericias, AnaliseFalhas, EnsaiosMecanicos, CaracterizacaoMateriais, SelecaoMateriais, ProjetoMaquinas, RedesUtilidades, Modelagem3d } from "@/pages/extra";
import { Pmoc, Nr13, Nr12, Nr11, Rt, Projetos } from "@/pages/services";

function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-background px-4 pt-16">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-extrabold text-navy">404</h1>
        <p className="mt-4 text-muted-foreground">Página não encontrada.</p>
        <Link to="/" className="mt-6 inline-flex bg-amber px-5 py-2.5 font-semibold text-navy">Voltar ao início</Link>
      </div>
    </section>
  );
}

const rootRoute = createRootRoute({
  component: () => (<><Header /><main><Outlet /></main><Footer /><WhatsAppFloat /></>),
  notFoundComponent: NotFound,
});
const r = (path: string, component: () => JSX.Element) => createRoute({ getParentRoute: () => rootRoute, path, component });
const routeTree = rootRoute.addChildren([
  r("/", Home), r("/pmoc", Pmoc), r("/laudo-nr-13", Nr13), r("/laudo-nr-12", Nr12),
  r("/icamento-nr-11", Nr11), r("/responsavel-tecnico", Rt), r("/projetos-art", Projetos), r("/trabalhe-conosco", TrabalheConosco), r("/parceiros", Parceiros), r("/parceiros/cadastro", ParceirosCadastro),
  r("/orcamento", Orcamento), r("/pmoc-gratis", PmocGratis),
  r("/engenharia-industrial", EngenhariaIndustrial), r("/consultoria-gestao-manutencao", GestaoManutencao), r("/qualidade-do-ar", QualidadeAr), r("/projeto-climatizacao-exaustao", ProjetoClimatizacao), r("/plh-nr-13", PlhNr13), r("/linha-de-vida-nr-35", LinhaDeVida), r("/pericias", Pericias), r("/analise-de-falhas", AnaliseFalhas), r("/ensaios-mecanicos", EnsaiosMecanicos), r("/caracterizacao-de-materiais", CaracterizacaoMateriais), r("/selecao-de-materiais", SelecaoMateriais), r("/projeto-maquinas-dispositivos", ProjetoMaquinas), r("/redes-ar-comprimido-utilidades", RedesUtilidades), r("/modelagem-3d-as-built", Modelagem3d), r("/privacidade", Privacidade), r("/guias", Guias), r("/guias/precisa-de-pmoc", GuiaPmoc), r("/guias/checklist-nr-13", GuiaNr13), r("/guias/qualidade-do-ar-interior", GuiaQualidadeAr), r("/guias/ventilacao-e-exaustao", GuiaVentilacao), r("/guias/o-que-e-art", GuiaArt), r("/guias/avcb-e-incendio", GuiaAvcb), r("/guias/normas-e-legislacao", Normas), r("/guias/glossario", Glossario),
]);
const basepath = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
const router = createRouter({ routeTree, basepath, scrollRestoration: true, trailingSlash: "preserve" });
declare module "@tanstack/react-router" { interface Register { router: typeof router } }

const el = document.getElementById("root")!;
createRoot(el).render(<StrictMode><RouterProvider router={router} /></StrictMode>);
