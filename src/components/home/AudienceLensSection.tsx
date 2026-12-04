"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Rocket,
  Users,
} from "lucide-react";
import { AUDIENCE_LENSES } from "@/data/interactup";
import { useAppStore } from "@/lib/store";
import type { AudienceId } from "@/types/interactup";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/cn";

const AUDIENCE_ORDER: {
  id: AudienceId;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "students", icon: Users },
  { id: "colleges", icon: GraduationCap },
  { id: "companies", icon: Building2 },
  { id: "founders", icon: Rocket },
];

export function AudienceLensSection() {
  const audienceLens = useAppStore((s) => s.audienceLens);
  const setAudienceLens = useAppStore((s) => s.setAudienceLens);
  const setSelectedGlobeNodeId = useAppStore((s) => s.setSelectedGlobeNodeId);

  const activeConfig = AUDIENCE_LENSES[audienceLens];

  const handleSelect = (id: AudienceId) => {
    setAudienceLens(id);
    setSelectedGlobeNodeId(AUDIENCE_LENSES[id].globeFocusNodeId);
  };

  return (
    <section
      id="audience-lens"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="audience-lens-heading"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-violet)] uppercase">
            Adaptive Ecosystem Lens
          </span>
          <h2
            id="audience-lens-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Built around why you&apos;re here.
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Switch lenses below to tailor InteractUp&apos;s opportunities,
            recommended pathways, and direct actions for your role.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select your audience lens"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5"
        >
          {AUDIENCE_ORDER.map(({ id, icon: Icon }) => {
            const config = AUDIENCE_LENSES[id];
            const active = id === audienceLens;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm",
                  active
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="audience-lens-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-xl bg-[var(--accent-violet)]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{config.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={activeConfig.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="mt-8 grid gap-6 lg:grid-cols-12"
      >
          <div className="surface-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <div>
              <span className="font-mono-code inline-block rounded-full bg-[var(--accent-violet-soft)] px-3 py-1 text-[11px] font-semibold tracking-wider text-[var(--accent-violet)]">
                {activeConfig.badge}
              </span>
              <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeConfig.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {activeConfig.subheadline}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {activeConfig.valuePoints.map((point) => (
                  <div
                    key={point.title}
                    className="surface-elevated rounded-2xl p-4"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <h4 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
                      {point.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-6">
              <MagneticButton href={activeConfig.primaryCta.href}>
                <span>{activeConfig.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href={activeConfig.secondaryCta.href}
                variant="outline"
              >
                {activeConfig.secondaryCta.label}
              </MagneticButton>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {activeConfig.recommendedPaths.map((path, index) => (
              <Link
                key={path.title}
                href={path.href}
                className="surface-card group flex flex-1 flex-col justify-between rounded-2xl p-5 transition hover:border-[var(--accent-violet)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    0{index + 1} / {path.tag}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-violet)]" />
                </div>
                <div className="mt-3">
                  <h4 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-violet)] transition-colors">
                    {path.title}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {path.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
    </section>
  );
}
