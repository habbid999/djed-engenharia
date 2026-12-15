import type { ReactNode } from "react";
export function Title({ light, bold, as = "h2", className = "", onDark }: { light?: ReactNode; bold?: ReactNode; as?: "h1" | "h2" | "h3"; className?: string; onDark?: boolean }) {
  const T = as;
  const size = as === "h1" ? "text-4xl md:text-6xl" : as === "h2" ? "text-3xl md:text-[2.75rem]" : "text-2xl";
  return (
    <T className={`font-display leading-[1.08] tracking-tight ${size} ${onDark ? "text-white" : "text-navy"} ${className}`}>
      {light && <span className="font-light">{light} </span>}
      {bold && <span className="font-extrabold">{bold}</span>}
    </T>
  );
}
