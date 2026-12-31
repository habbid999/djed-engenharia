/**
 * Os parceiros exibidos em /parceiros ficam em public/parceiros.json, lido pelo site ao abrir a página.
 * Para aprovar ou remover um parceiro use `python3 parceiro.py` (veja o topo do arquivo): não precisa refazer o build.
 * Só inclua empresas que marcaram a autorização de divulgação no cadastro.
 */
export type Partner = { nome: string; cidade: string; uf: string; servicos: string[]; site?: string; lat?: number; lng?: number };

export async function loadPartners(): Promise<Partner[]> {
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}parceiros.json`, { cache: "no-cache" });
    const d: unknown = r.ok ? await r.json() : [];
    if (!Array.isArray(d)) return [];
    return (d as Partner[]).filter((p) => p && p.nome && p.cidade && p.uf && Array.isArray(p.servicos))
      .map(({ site, ...p }) => (site && /^https?:\/\//i.test(site) ? { ...p, site } : p));
  } catch { return []; }
}

/** Capitais (lat, lng) usadas quando o parceiro não tem coordenada própria. */
export const UF_CENTER: Record<string, [number, number]> = {
  AC: [-9.97, -67.81], AL: [-9.67, -35.74], AM: [-3.12, -60.02], AP: [0.03, -51.07], BA: [-12.97, -38.5],
  CE: [-3.73, -38.53], DF: [-15.79, -47.88], ES: [-20.32, -40.34], GO: [-16.69, -49.26], MA: [-2.53, -44.3],
  MG: [-19.92, -43.94], MS: [-20.47, -54.62], MT: [-15.6, -56.1], PA: [-1.46, -48.5], PB: [-7.12, -34.86],
  PE: [-8.05, -34.88], PI: [-5.09, -42.8], PR: [-25.43, -49.27], RJ: [-22.91, -43.17], RN: [-5.79, -35.21],
  RO: [-8.76, -63.9], RR: [2.82, -60.67], RS: [-30.03, -51.23], SC: [-27.6, -48.55], SE: [-10.91, -37.07],
  SP: [-23.55, -46.63], TO: [-10.18, -48.33],
};
