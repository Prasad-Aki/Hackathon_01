import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import {
  CORE_COMMITTEE_MEMBERS,
  SITE_META,
  VERIFIED_IMPACT_METRICS,
} from "@/data/interactup";

export const metadata: Metadata = {
  title: "Ecosystem, Leadership & Brand Partners",
  description:
    "Explore InteractUp's NGO mission, National Core Committee, Blueprint Syndicate startup track, and corporate brand partnership pathways.",
};

const PARTNERSHIP_MODELS = [
  {
    title: "Co-Hosted Case & Strategy Competitions",
    description:
      "Put real business briefs in front of students across 45+ colleges through structured formats like STRAT-X, AdMack, and soft-skill casing sprints.",
  },
  {
    title: "Executive Leader Talks & Masterclasses",
    description:
      "Join leaders from organizations like Bain & Company, Paytm, and Volvo India in sharing career blueprints and industry problem-solving.",
  },
  {
    title: "Proof-of-Work Talent & Sponsorships",
    description:
      "Support national youth summits, hackathons, or immersion cohorts while discovering articulate, action-tested young builders.",
  },
];

export default function EcosystemPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <section className="max-w-3xl">
        <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-violet)] uppercase">
          NGO • Leadership • Brands • Startups
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          The people &amp; partners behind InteractUp.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          {SITE_META.ngoSummary}
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VERIFIED_IMPACT_METRICS.map((m) => (
          <div key={m.label} className="surface-card rounded-2xl p-6">
            <div className="font-display text-3xl font-bold text-[var(--text-primary)]">
              {m.value}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
              {m.label}
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{m.detail}</p>
          </div>
        ))}
      </section>

      <section className="surface-card rounded-3xl p-7 sm:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-amber)] uppercase">
              <Building2 className="h-4 w-4" />
              Companies, Brands &amp; Partners
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Built for high-trust brand collaboration.
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              InteractUp has already hosted speakers from{" "}
              <strong className="text-[var(--text-primary)]">
                Bain &amp; Company, Paytm, and Volvo India
              </strong>
              . Our reimagined partner portal turns ad-hoc outreach into clear
              collaboration pathways.
            </p>
          </div>

          <Link
            href="/apply?track=corporate"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-violet)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <span>Submit Partnership Inquiry</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PARTNERSHIP_MODELS.map((model) => (
            <div key={model.title} className="surface-elevated rounded-2xl p-5">
              <Sparkles className="h-4 w-4 text-[var(--accent-amber)]" />
              <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                {model.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {model.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="surface-card rounded-3xl p-7 lg:col-span-7">
          <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-violet)] uppercase">
            <Rocket className="h-4 w-4" />
            Startup Launch &amp; Mind Nutrients
          </span>
          <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
            From raw ideas to co-led ventures.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Through <strong className="text-[var(--text-primary)]">Blueprint Syndicate Partners</strong>,
            aspiring entrepreneurs apply to co-create business concepts and
            co-lead startup projects—supported by weekly peer skill swaps in{" "}
            <strong className="text-[var(--text-primary)]">Mind Nutrients</strong> and
            sessions like <em>StartUp to ScaleUp</em>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/apply?track=event"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg-canvas)]"
            >
              <span>Apply to Blueprint Syndicate</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <span>Explore Mind Nutrients</span>
            </Link>
          </div>
        </div>

        <div className="surface-elevated flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-emerald)] uppercase">
              <Globe className="h-4 w-4" />
              <span className="font-mono-code">Global Pathways</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
              International Youth Summit &amp; Winners&apos; Arena
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Standout student builders and top competition performers unlock
              cross-university pathways to the International Youth Summit (Dec
              Edition) and Special Winners&apos; Arena.
            </p>
          </div>
          <div className="mt-5">
            <Link
              href="/immersion#pathways"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-violet)] hover:underline"
            >
              <span>Explore Post-Immersion Pathways</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-violet)] uppercase">
          <Users className="h-4 w-4" />
          <span className="font-mono-code">National Core Committee</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Student &amp; Youth Leadership Roster
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {CORE_COMMITTEE_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="surface-card flex items-center gap-3.5 rounded-2xl p-4"
            >
              <div className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-violet-soft)] text-base font-bold text-[var(--accent-violet)]">
                {member.firstName.slice(0, 1)}
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {member.firstName}
                </div>
                <div className="truncate text-xs font-medium text-[var(--accent-amber)]">
                  {member.displayRole}
                </div>
                <div className="truncate text-[11px] text-[var(--text-muted)]">
                  {member.focusArea}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
