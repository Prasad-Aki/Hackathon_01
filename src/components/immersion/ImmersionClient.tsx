"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Compass,
  Landmark,
  Layers,
  MapPin,
  SlidersHorizontal,
} from "lucide-react";
import {
  DELHI_LANDMARKS,
  IMMERSION_COMPETENCIES,
  IMMERSION_ITINERARY,
  IMMERSION_MIND_GAMES,
  IMMERSION_PEDAGOGY,
} from "@/data/interactup";
import { cn } from "@/lib/cn";

const GAME_FILTERS = [
  "All",
  "Strategy & Logic",
  "Technical & Market",
  "Leadership & Ethics",
] as const;

const COVERAGE_ITEMS = [
  "Student accommodation arrangements",
  "Meals throughout the programme",
  "Structured immersion & market challenges",
  "Expert-led workshops & facilitators",
  "Behavioural tracking & InteractUp Credits",
  "Curated mind games & technical sprints",
  "Guided Delhi sightseeing itinerary",
  "On-ground coordination & all materials",
];

export function ImmersionClient() {
  const [gameFilter, setGameFilter] =
    useState<(typeof GAME_FILTERS)[number]>("All");
  const [selectedDayId, setSelectedDayId] = useState(
    IMMERSION_ITINERARY[0]?.id ?? "day-1"
  );
  const [cohortSize, setCohortSize] = useState(30);
  const [durationDays, setDurationDays] = useState(3);

  const filteredGames = useMemo(() => {
    if (gameFilter === "All") return IMMERSION_MIND_GAMES;
    return IMMERSION_MIND_GAMES.filter((g) => g.category === gameFilter);
  }, [gameFilter]);

  const activeDay =
    IMMERSION_ITINERARY.find((d) => d.id === selectedDayId) ??
    IMMERSION_ITINERARY[0]!;

  const perStudentStarting = durationDays * 3000;
  const totalCohortStarting = cohortSize * perStudentStarting;

  const formatINR = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="surface-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.22),transparent_70%)]"
        />
        <div className="relative max-w-3xl">
          <span className="font-mono-code inline-flex items-center gap-2 rounded-full bg-[var(--accent-amber-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-amber)] uppercase">
            <MapPin className="h-3.5 w-3.5" />
            Institutional Experiential Learning • New Delhi
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Where academic theory meets{" "}
            <span className="font-serif-editorial italic font-medium text-[var(--accent-amber)]">
              real-world execution.
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            InteractUp partners with universities, Deans, IQAC teams, and
            Placement Cells to deliver customizable 2–7 day immersion
            programmes in New Delhi—combining live market sprints, strategic
            mind games, and structured 360° behavioural observation.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="surface-elevated rounded-2xl p-4">
              <div className="font-mono-code text-[10px] text-[var(--text-muted)] uppercase">
                Duration
              </div>
              <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                2–7 Days (Flexible)
              </div>
            </div>
            <div className="surface-elevated rounded-2xl p-4">
              <div className="font-mono-code text-[10px] text-[var(--text-muted)] uppercase">
                Cohort Size
              </div>
              <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                20+ Students
              </div>
            </div>
            <div className="surface-elevated rounded-2xl p-4">
              <div className="font-mono-code text-[10px] text-[var(--text-muted)] uppercase">
                Location
              </div>
              <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                New Delhi
              </div>
            </div>
            <div className="surface-elevated rounded-2xl p-4">
              <div className="font-mono-code text-[10px] text-[var(--text-muted)] uppercase">
                Starting From
              </div>
              <div className="mt-1 text-sm font-bold text-[var(--accent-amber)]">
                ₹3,000 / student / day
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/apply?track=immersion&cohort=${cohortSize}&days=${durationDays}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-violet)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <span>Request Institutional Proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#estimator"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-amber)]"
            >
              <SlidersHorizontal className="h-4 w-4 text-[var(--accent-amber)]" />
              <span>Estimate Cohort Investment</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-violet)] uppercase">
          01 — Pedagogical Architecture
        </span>
        <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Designed for Deans, IQAC &amp; Placement Cells
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {IMMERSION_PEDAGOGY.map((stage) => (
            <div key={stage.step} className="surface-card rounded-2xl p-6">
              <span className="font-mono-code text-xs font-bold text-[var(--accent-amber)]">
                {stage.step}
              </span>
              <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {stage.description}
              </p>
            </div>
          ))}
        </div>

        <div className="surface-elevated mt-6 rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              12 Core Competencies &amp; Capabilities Observed
            </h3>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              Calibrated for Management, Engineering, Law &amp; Liberal Arts
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {IMMERSION_COMPETENCIES.map((comp) => (
              <span
                key={comp}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
              >
                {comp}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-12">
        <div className="surface-card rounded-3xl p-7 lg:col-span-7">
          <span className="font-mono-code text-xs font-semibold text-[var(--accent-amber)] uppercase">
            02 — Workshops &amp; Performance Arenas
          </span>
          <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
            High-Accountability Stages
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              {
                name: "Personality & Leadership Workshops",
                desc: "Expert-led sessions with external trainers on self-awareness and executive presence.",
              },
              {
                name: "AdMack",
                desc: "Transform an unexpected product brief into a persuasive advertising campaign.",
              },
              {
                name: "Business Pitch",
                desc: "Convert a raw concept into a structured, defensible pitch under time constraints.",
              },
              {
                name: "Spotlight Arena & Creative Showdown",
                desc: "Spontaneous stage speaking paired with unconventional team execution sprints.",
              },
            ].map((arena) => (
              <div
                key={arena.name}
                className="surface-elevated rounded-2xl p-4"
              >
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {arena.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {arena.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-violet)] uppercase">
              <Award className="h-4 w-4" />
              <span className="font-mono-code">Assessment System</span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
              Individual Tracking &amp; InteractUp Credits
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Performance across every challenge earns{" "}
              <strong className="text-[var(--text-primary)]">InteractUp Credits</strong>
              —InteractUp&apos;s bespoke fictional currency driving strategic
              resource allocation, team accountability, and final awards.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
            <div className="font-mono-code text-[11px] font-semibold text-[var(--accent-amber)] uppercase">
              03 — Flagship Field Simulation
            </div>
            <div className="mt-1 text-base font-bold text-[var(--text-primary)]">
              The Real Delhi Market Challenge
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Teams receive a starting seed amount and multiply its value in a
              live Delhi market environment using unit economics, customer
              discovery, and live stakeholder negotiation.
            </p>
          </div>
        </div>
      </section>

      <section id="simulations" className="mt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono-code text-xs font-semibold text-[var(--accent-violet)] uppercase">
              Strategic &amp; Technical Competitions
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Curated Mind Games &amp; Applied Arenas (10 Formats)
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Mind game filter">
            {GAME_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={gameFilter === filter}
                onClick={() => setGameFilter(filter)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  gameFilter === filter
                    ? "bg-[var(--accent-violet)] text-white"
                    : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs font-bold text-[var(--accent-amber)]">
                    {game.number}
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {game.fit}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[var(--text-primary)]">
                  {game.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--accent-violet)]">
                  {game.focus}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {game.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-12">
        <div className="surface-card rounded-3xl p-7 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-violet)] uppercase">
            <Layers className="h-4 w-4" />
            <span className="font-mono-code">05 — Modular Schedule</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
            Flexible &amp; Extendable Programme Structure
          </h2>

          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Immersion schedule day">
            {IMMERSION_ITINERARY.map((day) => (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={day.id === activeDay.id}
                onClick={() => setSelectedDayId(day.id)}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-xs font-semibold transition",
                  day.id === activeDay.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                    : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {day.tabLabel}
              </button>
            ))}
          </div>

          <div className="surface-elevated mt-5 rounded-2xl p-5">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {activeDay.title}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {activeDay.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="pathways" className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-amber)] uppercase">
              <Landmark className="h-4 w-4" />
              <span className="font-mono-code">04 — Delhi Exposure &amp; Beyond</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              Heritage &amp; Post-Immersion Pathways
            </h3>
            <ul className="mt-4 space-y-3">
              {DELHI_LANDMARKS.map((lm) => (
                <li
                  key={lm.name}
                  className="border-b border-[var(--border-hairline)] pb-2.5 last:border-none"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {lm.name}
                    </span>
                    <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                      {lm.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {lm.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-2xl bg-[var(--accent-violet-soft)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-violet)] uppercase">
              <Compass className="h-4 w-4" />
              <span>Beyond Immersion</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Standout participants unlock pathways to the{" "}
              <strong className="text-[var(--text-primary)]">
                International Youth Summit (Dec Edition)
              </strong>{" "}
              and the{" "}
              <strong className="text-[var(--text-primary)]">
                Special Winners&apos; Arena
              </strong>{" "}
              (subject to eligibility &amp; selection).
            </p>
          </div>
        </div>
      </section>

      <section
        id="estimator"
        className="surface-card mt-16 rounded-3xl p-7 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono-code text-xs font-semibold text-[var(--accent-amber)] uppercase">
                06 — Institutional Investment Estimator
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Cohort Budget Estimator
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                All-inclusive programmes starting from ₹3,000 per student per day.
                Adjust cohort size and days to preview starting estimates.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="cohort-size-range" className="text-[var(--text-primary)]">
                    Cohort Size
                  </label>
                  <span className="font-mono-code text-[var(--accent-violet)]">
                    {cohortSize} students
                  </span>
                </div>
                <input
                  id="cohort-size-range"
                  type="range"
                  min={15}
                  max={120}
                  step={5}
                  value={cohortSize}
                  onChange={(e) => setCohortSize(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--accent-violet)]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[var(--text-muted)]">
                  <span>15 students</span>
                  <span>60 students</span>
                  <span>120 students</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="duration-days-range" className="text-[var(--text-primary)]">
                    Immersion Duration
                  </label>
                  <span className="font-mono-code text-[var(--accent-amber)]">
                    {durationDays} days
                  </span>
                </div>
                <input
                  id="duration-days-range"
                  type="range"
                  min={2}
                  max={7}
                  step={1}
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--accent-amber)]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[var(--text-muted)]">
                  <span>2 Days</span>
                  <span>4 Days</span>
                  <span>7 Days</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {COVERAGE_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-elevated rounded-3xl p-6 lg:col-span-5 space-y-5">
            <div>
              <div className="font-mono-code text-xs text-[var(--text-muted)] uppercase">
                Starting Rate Per Student
              </div>
              <div className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)]">
                {formatINR(perStudentStarting)}
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <div className="font-mono-code text-xs text-[var(--text-muted)] uppercase">
                Estimated Cohort Total (Starting)
              </div>
              <div className="font-display mt-1 text-4xl font-bold text-gradient-nexus">
                {formatINR(totalCohortStarting)}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Final institutional quotes scale with accommodation tier,
                custom technical workshops, and extended Delhi/NCR industry visits.
              </p>
            </div>

            <Link
              href={`/apply?track=immersion&cohort=${cohortSize}&days=${durationDays}`}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent-violet)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <span>Request Tailored Proposal ({cohortSize} × {durationDays}d)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
