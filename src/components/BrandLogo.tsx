import { cn } from "@/lib/utils";

// Served from public/brand so the logo works on every host, including Vercel.
const LOGO_URL = "/brand/azmera_jobs_logo.jpg";
const SYMBOL_URL = "/brand/azmera_jobs_symbol.jpg";

export function BrandLogo({ full = false, className }: { full?: boolean; className?: string }) {
  if (full) return <img src={LOGO_URL} alt="Azmera Jobs — Your trusted partner in jobs" width={960} height={960} className={cn("mx-auto h-48 w-48 object-contain", className)} />;
  return (
    <span className={cn("flex shrink-0 items-center gap-2", className)}>
      <img src={SYMBOL_URL} alt="" width={478} height={319} className="h-10 w-14 object-contain sm:h-12 sm:w-16" />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold text-primary sm:text-xl">AZMERA</span>
        <span className="mt-1 text-sm font-extrabold text-brand-gold">JOBS</span>
      </span>
    </span>
  );
}
