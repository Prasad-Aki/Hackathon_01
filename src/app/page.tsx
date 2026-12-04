import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Mic,
  Sparkles,
} from "lucide-react";
import {
  GALLERY_HIGHLIGHTS,
  GROWTH_PILLARS,
  SITE_META,
  VERIFIED_IMPACT_METRICS,
} from "@/data/interactup";
import { NexusGlobeExperience } from "@/components/three/NexusGlobeExperience";
import { AudienceLensSection } from "@/components/home/AudienceLensSection";
import { EcosystemJourneySection } from "@/components/home/EcosystemJourneySection";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function HomePage() {
  const featuredTalks = GALLERY_HIGHLIGHTS.slice(0, 4);

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-nexus-grid pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <section className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
            <span>National-Level Youth NGO</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Where ambitious youth{" "}
            <span className="font-serif-editorial italic font-medium text-gradient-nexus">
              speak, build,
            </span>{" "}
            and lead across India.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {SITE_META.ngoSummary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <MagneticButton href="/discover">
              <Compass className="h-4 w-4" />
              <span>Explore Opportunities</span>
            </MagneticButton>
            <MagneticButton href="/speak-booth" variant="outline">
              <Mic className="h-4 w-4 text-[var(--accent-amber)]" />
              <span>Try 30s Speak Booth</span>
            </MagneticButton>
            <Link
              href="/immersion"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              <span>For Colleges &amp; Partners</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12">
          <NexusGlobeExperience />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="surface-card rounded-2xl p-6"
            >
              <div className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                {metric.label}
              </div>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {GROWTH_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="surface-elevated rounded-2xl p-6"
            >
              <Sparkles className="h-4 w-4 text-[var(--accent-amber)]" />
              <h2 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <AudienceLensSection />

      <EcosystemJourneySection />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-violet)] uppercase">
              Real Sessions & Proof
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              From Bain &amp; Paytm talks to Mock Press arenas.
            </h2>
          </div>
          <Link
            href="/discover#gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-violet)] hover:underline"
          >
            <span>Browse all 14 gallery highlights</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTalks.map((item) => (
            <Link
              key={item.id}
              href="/discover#gallery"
              className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition hover:border-[var(--accent-violet)]"
            >
              <div>
                <span className="font-mono-code inline-block rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent-amber)] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-3 text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-violet)] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs font-medium text-[var(--text-muted)]">
                <span>{item.organization ?? "InteractUp Archive"}</span>
                <ArrowUpRight className="h-3.5 w-3.5 group-hover:text-[var(--accent-violet)]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="surface-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),transparent_70%)]"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-amber)] uppercase">
                Reimagine • Build • Compete
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Ready to join a circle, host an immersion cohort, or partner with InteractUp?
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Use our unified, server-validated application hub—no scattered dead ends.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href="/apply">
                <span>Open Application Hub</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href={SITE_META.whatsappOfficialUrl}
                external
                variant="outline"
              >
                <span>Join Official WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
