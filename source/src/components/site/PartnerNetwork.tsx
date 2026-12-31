import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Network } from "lucide-react";
import { loadPartners, UF_CENTER, type Partner } from "@/lib/partners";
import { Container } from "./Sections";
import { Title } from "./Title";

const pos = (p: Partner): [number, number] => (p.lat != null && p.lng != null ? [p.lat, p.lng] : UF_CENTER[p.uf] ?? [-14.2, -51.9]);

const esc = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const BRASIL: [[number, number], [number, number]] = [[-33.8, -74], [5.3, -34.7]];

function PartnerMap({ items, zoom }: { items: Partner[]; zoom: boolean }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<import("leaflet").Map | null>(null);
  const layer = useRef<import("leaflet").LayerGroup | null>(null);
  const [L, setL] = useState<typeof import("leaflet") | null>(null);

  useEffect(() => {
    let alive = true;
    Promise.all([import("leaflet"), import("leaflet/dist/leaflet.css")]).then(([mod]) => {
      if (!alive || !el.current) return;
      const Lf = (mod as unknown as { default?: typeof import("leaflet") }).default ?? (mod as typeof import("leaflet"));
      const m = Lf.map(el.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true, zoomSnap: 0.25, minZoom: 3, maxZoom: 8, maxBounds: [[-45, -90], [16, -20]] }).fitBounds(BRASIL);
      m.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
      // Mapa próprio (contornos dos estados, Natural Earth): não depende de serviço externo nem de chave de API.
      fetch(`${import.meta.env.BASE_URL}brasil-estados.json`).then((r) => r.json()).then((g) => {
        if (alive) Lf.geoJSON(g, { interactive: false, style: { color: "#F4F2EE", weight: 1.2, fillColor: "#CFD3D3", fillOpacity: 1 } }).addTo(m).bringToBack();
      }).catch(() => {});
      map.current = m; layer.current = Lf.layerGroup().addTo(m); setL(Lf);
    });
    return () => { alive = false; map.current?.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    if (!L || !layer.current || !map.current) return;
    layer.current.clearLayers();
    const usados: Record<string, number> = {};
    const pts = items.map((p) => {
      const [la, ln] = pos(p);
      const k = `${la},${ln}`, n = (usados[k] = (usados[k] ?? 0) + 1) - 1; // empresas na mesma cidade não ficam sobrepostas
      const ll: [number, number] = [la + 0.25 * Math.sqrt(n) * Math.sin(n * 2.4), ln + 0.25 * Math.sqrt(n) * Math.cos(n * 2.4)];
      L.circleMarker(ll, { radius: 8, color: "#ffffff", weight: 2, fillColor: "#E08A1E", fillOpacity: 1 })
        .bindPopup(`<strong>${esc(p.nome)}</strong><br>${esc(p.cidade)}/${esc(p.uf)}<br><span style="color:#5b6b7b">${esc(p.servicos.join(", "))}</span>`)
        .addTo(layer.current!);
      return ll;
    });
    if (zoom && pts.length) map.current.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 6 });
    else map.current.fitBounds(BRASIL);
  }, [L, items, zoom]);

  return <div ref={el} className="isolate h-[26rem] w-full overflow-hidden rounded-2xl border border-navy/10 !bg-[#EDEBE6] md:h-full md:min-h-[32rem]" aria-label="Mapa da rede de parceiros" />;
}

export function PartnerNetwork({ heading = true }: { heading?: boolean }) {
  const [partners, setPartners] = useState<Partner[]>([]);
  useEffect(() => { let on = true; void loadPartners().then((p) => { if (on) setPartners(p); }); return () => { on = false; }; }, []);
  const [svc, setSvc] = useState("");
  const [uf, setUf] = useState("");
  const services = useMemo(() => [...new Set(partners.flatMap((p) => p.servicos))].sort(), [partners]);
  const ufs = useMemo(() => [...new Set(partners.map((p) => p.uf))].sort(), [partners]);
  const items = useMemo(() => partners.filter((p) => (!svc || p.servicos.includes(svc)) && (!uf || p.uf === uf)), [partners, svc, uf]);
  const sel = "h-11 rounded-full border border-navy/15 bg-white px-4 text-sm font-semibold text-navy outline-none focus:border-steel";

  return (
    <section className={heading ? "py-16 md:py-20" : "pb-16 md:pb-20"}>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          {heading ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">Nossa rede</p>
              <Title light="Parceiros pelo" bold="Brasil" />
            </div>
          ) : <span />}
          {partners.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <select aria-label="Filtrar por serviço" value={svc} onChange={(e) => setSvc(e.target.value)} className={sel}><option value="">Todos os serviços</option>{services.map((s) => <option key={s}>{s}</option>)}</select>
              <select aria-label="Filtrar por estado" value={uf} onChange={(e) => setUf(e.target.value)} className={sel}><option value="">Todos os estados</option>{ufs.map((u) => <option key={u}>{u}</option>)}</select>
            </div>
          )}
        </div>

        <div className={`${heading || partners.length ? "mt-8" : ""} grid gap-5 md:grid-cols-[1.5fr_1fr]`}>
          <div className="relative">
            <PartnerMap items={items} zoom={!!(svc || uf)} />
            {partners.length === 0 && (
              <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center p-6">
                <div className="pointer-events-auto max-w-sm rounded-2xl bg-white/95 p-7 text-center shadow-xl backdrop-blur">
                  <Network className="mx-auto h-8 w-8 text-amber" strokeWidth={1.6} />
                  <p className="mt-3 font-display text-xl font-extrabold text-navy">Rede em formação</p>
                  <p className="mt-1 text-sm text-muted-foreground">Cadastre sua empresa e seja uma das primeiras parceiras na sua região.</p>
                  <a href={`${import.meta.env.BASE_URL}parceiros/cadastro/`} className="mt-5 inline-flex h-11 items-center rounded-full bg-navy px-6 text-sm font-semibold text-white transition hover:bg-steel">Cadastrar minha empresa</a>
                </div>
              </div>
            )}
          </div>
          <div className="flex max-h-[32rem] flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white">
            <div className="flex items-center justify-between border-b border-navy/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-steel">
              <span>Empresas parceiras</span><span className="font-mono text-navy">{items.length}</span>
            </div>
            {items.length ? (
              <ul className="flex-1 divide-y divide-navy/10 overflow-y-auto">
                {items.map((p) => (
                  <li key={p.nome + p.cidade} className="px-5 py-4">
                    <p className="font-display text-lg font-extrabold text-navy">{p.site ? <a href={p.site} target="_blank" rel="noopener noreferrer" className="hover:underline">{p.nome}</a> : p.nome}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {p.cidade}/{p.uf}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">{p.servicos.map((s) => <span key={s} className="rounded-full bg-navy/[0.06] px-2.5 py-1 text-xs font-medium text-navy">{s}</span>)}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-muted-foreground">
                {partners.length ? "Nenhum parceiro com esses filtros." : "As empresas aprovadas aparecem aqui, com cidade e serviços."}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
