import type { LucideIcon } from "lucide-react";
import { Anchor, Box, Building2, ClipboardCheck, Cog, Factory, Fan, Gauge, Gavel, HardHat, Layers, Microscope, ScanSearch, ShieldCheck, Snowflake, UserCheck, Waypoints, Wind, Wrench, Activity } from "lucide-react";
import type { ServiceSlug } from "./site";

/** Ícone de cada serviço, usado nos cartões. */
export const ICONS: Record<ServiceSlug, LucideIcon> = {
  "/pmoc": Snowflake, "/laudo-nr-13": Gauge, "/laudo-nr-12": ShieldCheck, "/icamento-nr-11": HardHat,
  "/responsavel-tecnico": ClipboardCheck, "/pericias": Gavel, "/engenharia-industrial": Factory, "/consultoria-gestao-manutencao": Wrench,
  "/qualidade-do-ar": Wind, "/projeto-climatizacao-exaustao": Fan, "/plh-nr-13": UserCheck, "/linha-de-vida-nr-35": Anchor,
  "/projetos-art": Building2, "/projeto-maquinas-dispositivos": Cog, "/redes-ar-comprimido-utilidades": Waypoints,
  "/modelagem-3d-as-built": Box, "/analise-de-falhas": ScanSearch, "/ensaios-mecanicos": Activity,
  "/caracterizacao-de-materiais": Microscope, "/selecao-de-materiais": Layers,
};
