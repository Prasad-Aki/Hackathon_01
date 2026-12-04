"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Globe, Mic2, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_STAGES = [
  {
    step: "STAGE 01",
    title: "Speak & Conquer Stage Fear",
    detail:
      "Start inside the 30-Second Speak Booth, weekly Impromptu Debates, or 10–12 peer Connect Circles—zero ego, immediate confidence.",
    track: "Speak Booth • Certified Fluency • Connect Circles",
    icon: Mic2,
  },
  {
    step: "STAGE 02",
    title: "Compete & Solve Real Briefs",
    detail:
      "Step into national case sprints, Turncoat rounds, AdMack challenges, and the InteractUp Nexus National Hackathon.",
    track: "Casing Challenges • Orator's Arena • Nexus Hackathon",
    icon: Flame,
  },
  {
    step: "STAGE 03",
    title: "Build Ventures & Lead Teams",
    detail:
      "Co-create startups in Blueprint Syndicate Partners, exchange hard skills in Mind Nutrients, or serve on National Core teams.",
    track: "Blueprint Syndicate • Mind Nutrients • Core Committee",
    icon: Rocket,
  },
  {
    step: "STAGE 04",
    title: "Institutional & Global Summits",
    detail:
      "Experience New Delhi University Immersions with 360° observation, earn InteractUp Credits, and advance to the International Youth Summit.",
    track: "Delhi Immersion • Special Winners' Arena • Dec Summit",
    icon: Globe,
  },
] as const;

export function EcosystemJourneySection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".journey-stage-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20"
      aria-labelledby="journey-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-amber)] uppercase">
            The InteractUp Progression
          </span>
          <h2
            id="journey-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            From first 30-second speech to national leadership.
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Every initiative connects into a coherent growth arc for students,
            institutions, founders, and industry mentors.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="journey-stage-card surface-elevated flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent-violet)]">
                      {stage.step}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-amber)] ring-1 ring-[var(--border-hairline)]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {stage.detail}
                  </p>
                </div>

                <div className="font-mono-code mt-6 border-t border-[var(--border-hairline)] pt-3 text-[11px] text-[var(--text-muted)]">
                  {stage.track}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
