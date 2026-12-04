import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
  showTagline?: boolean;
}

export function BrandMark({ className, showTagline = false }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
        INTERACT<span className="text-[var(--accent-violet)]">UP</span>
      </span>
      {showTagline && (
        <span className="font-mono-code mt-0.5 text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
          Accelerating Potential
        </span>
      )}
    </span>
  );
}
