export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={className} aria-hidden="true">
      {[-82, -44, -6, 32].map((r) => (
        <rect key={r} x="70.75" y="31.5" width="9" height="9" rx="1.2" fill="currentColor" transform={`rotate(${r} 48 36)`} />
      ))}
      <path d="M26 90 V16 H48 A20 20 0 0 1 48 56 H26 M46 56 L70 90" fill="none" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26" cy="90" r="6.5" fill="#E08A1E" />
      <circle cx="26" cy="16" r="6.5" fill="#E08A1E" />
      <circle cx="70" cy="90" r="6.5" fill="#E08A1E" />
    </svg>
  );
}
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${variant === "light" ? "text-white" : "text-navy"}`}>
      <LogoMark />
      <span className="font-display text-2xl font-extrabold leading-none tracking-normal">RICAP</span>
    </span>
  );
}

export function Wordmark({ className = "text-2xl" }: { className?: string }) {
  return <span className={`font-display font-extrabold leading-none tracking-normal ${className}`}>RICAP</span>;
}
