import { useState } from "react";
import type { ServiceSlug } from "@/lib/site";
import { photoFor } from "@/lib/content";
import { DIAGRAMS } from "./Diagrams";

// Foto do serviço; se não carregar, mostra o esquema técnico no lugar.
export function ServicePhoto({ path, w = 900, className = "", eager }: { path: ServiceSlug; w?: number; className?: string; eager?: boolean }) {
  const [err, setErr] = useState(false);
  const p = photoFor(path);
  const D = DIAGRAMS[path];
  if (err) return <div className={`flex items-center bg-navy ${className}`}><D /></div>;
  return <img src={p.src(w)} srcSet={`${p.src(Math.round(w / 2))} ${Math.round(w / 2)}w, ${p.src(w)} ${w}w`} sizes="(max-width: 640px) 90vw, 33vw" alt={p.alt} loading={eager ? "eager" : "lazy"} onError={() => setErr(true)} className={`object-cover ${className}`} />;
}
