import { Link } from "@tanstack/react-router";
import { useStore } from "@/store/store";

export function BrandMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 48 48" className={className ?? "h-10 w-10"} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="var(--forest)" />
      <path d="M15 20h18v13a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5V20Z" fill="var(--turmeric)" />
      <rect x="13" y="15" width="22" height="5" rx="2" fill="var(--cream)" />
      <path d="M24 34c-4-2-5-6-3-10 4 1 6 5 3 10Z" fill="var(--forest)" />
    </svg>
  );
}

export function Brand({ light }: { light?: boolean }) {
  const { db } = useStore();
  const s = db.settings;
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${s.siteName} home`}>
      {s.logo ? <img src={s.logo} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover" /> : <BrandMark className="h-10 w-10 shrink-0" />}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-serif text-lg font-semibold tracking-wide ${light ? "text-primary-foreground" : "text-forest"}`}>{s.siteName}</span>
        <span className={`block truncate text-[11px] uppercase tracking-[0.18em] ${light ? "text-primary-foreground/70" : "text-sage"}`}>{s.tagline}</span>
      </span>
    </Link>
  );
}
