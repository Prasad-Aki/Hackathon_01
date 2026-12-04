"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Flame,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { GALLERY_HIGHLIGHTS, INITIATIVES } from "@/data/interactup";
import type {
  AudienceId,
  GalleryCategory,
  GalleryHighlight,
  OpportunityCategory,
} from "@/types/interactup";
import { cn } from "@/lib/cn";

const OPPORTUNITY_CATEGORIES: ("All" | OpportunityCategory)[] = [
  "All",
  "Competitions",
  "Speaking & Wellness",
  "Leadership & Coaching",
  "Entrepreneurship",
  "Professional Networks",
  "Institutional",
];

const AUDIENCE_FILTERS: { id: "all" | AudienceId; label: string }[] = [
  { id: "all", label: "All Audiences" },
  { id: "students", label: "Students" },
  { id: "colleges", label: "Colleges" },
  { id: "companies", label: "Companies" },
  { id: "founders", label: "Founders" },
];

const GALLERY_CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Leader Talks",
  "Debates & Battles",
  "Workshops & Meetups",
  "Reels & Mock Press",
];

export function DiscoverClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | OpportunityCategory
  >("All");
  const [selectedAudience, setSelectedAudience] = useState<"all" | AudienceId>(
    "all"
  );

  const [galleryCategory, setGalleryCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [activeGalleryItem, setActiveGalleryItem] =
    useState<GalleryHighlight | null>(null);

  const filteredInitiatives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesAudience =
        selectedAudience === "all" || item.audiences.includes(selectedAudience);
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesAudience && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedAudience]);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === "All") return GALLERY_HIGHLIGHTS;
    return GALLERY_HIGHLIGHTS.filter((g) => g.category === galleryCategory);
  }, [galleryCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-violet)] uppercase">
          Opportunity Discovery Hub
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Initiatives, circles, competitions &amp; live archives.
        </h1>
        <p className="mt-4 text-base text-[var(--text-secondary)]">
          Every verified InteractUp program organized in one searchable hub—with
          in-app onboarding alongside official external community channels.
        </p>
      </div>

      <div className="surface-card mt-10 rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search initiatives (e.g. Debates, Connect Circle, Blueprint Syndicate, Immersion)..."
              aria-label="Search initiatives"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-violet)] focus:outline-none"
            />
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter by audience"
          >
            {AUDIENCE_FILTERS.map((aud) => (
              <button
                key={aud.id}
                type="button"
                onClick={() => setSelectedAudience(aud.id)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  selectedAudience === aud.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                    : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-violet)]"
                )}
              >
                {aud.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4"
          role="tablist"
          aria-label="Filter by initiative category"
        >
          {OPPORTUNITY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                selectedCategory === category
                  ? "bg-[var(--accent-violet)] text-white"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {filteredInitiatives.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center">
            <p className="text-base font-semibold text-[var(--text-primary)]">
              No initiatives matched your current filters.
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Reset filters or clear your search query to browse all InteractUp programs.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedAudience("all");
              }}
              className="mt-4 rounded-full bg-[var(--accent-violet)] px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredInitiatives.map((item) => {
              const applyHref =
                item.applicationTrack === "immersion"
                  ? "/immersion"
                  : `/apply?track=${item.applicationTrack}`;

              return (
                <article
                  key={item.id}
                  className="surface-card flex flex-col justify-between rounded-3xl p-6 transition hover:border-[var(--accent-violet)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent-violet)] uppercase">
                        {item.category}
                      </span>
                      <span className="font-mono-code text-[11px] font-medium text-[var(--accent-emerald)]">
                        {item.costLabel}
                      </span>
                    </div>

                    <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      {item.format}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={applyHref}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-violet)] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <span>
                          {item.applicationTrack === "immersion"
                            ? "Configure Cohort"
                            : "Apply In-App"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)]"
                          title={item.externalLabel ?? "Official external link"}
                        >
                          <span>External Link</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <div className="surface-elevated rounded-3xl p-6">
          <div className="flex items-center gap-2.5 text-[var(--accent-amber)]">
            <Bell className="h-4 w-4" />
            <span className="font-mono-code text-xs font-semibold uppercase">
              Announcements &amp; Cohort Intakes
            </span>
          </div>
          <h2 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
            Stay synced with weekly battles &amp; new cohorts.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Weekend impromptu debates, Connect Circle openings, and national
            challenge announcements are shared directly across InteractUp&apos;s
            official WhatsApp community and registration portal.
          </p>
        </div>

        <div className="surface-elevated rounded-3xl p-6">
          <div className="flex items-center gap-2.5 text-[var(--accent-violet)]">
            <Flame className="h-4 w-4" />
            <span className="font-mono-code text-xs font-semibold uppercase">
              Streak Arena &amp; InteractUp Credits
            </span>
          </div>
          <h2 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
            Accountability built on real participation.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Across debates, workshops, and University Immersions, participants
            earn <strong className="text-[var(--text-primary)]">InteractUp Credits</strong>{" "}
            recognizing leadership, composure, teamwork, and analytical clarity.
          </p>
        </div>
      </div>

      <section id="gallery" className="mt-20 border-t border-[var(--border-hairline)] pt-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[var(--accent-amber)] uppercase">
              Event &amp; Speaker Archive
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              The Live Experience Gallery
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              Verified sessions from InteractUp&apos;s archive—spanning executive talks,
              speaking battles, mock press simulations, and city meetups.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Gallery category filter">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={galleryCategory === cat}
                onClick={() => setGalleryCategory(cat)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  galleryCategory === cat
                    ? "bg-[var(--accent-amber)] text-white"
                    : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveGalleryItem(item)}
              className="surface-card group flex flex-col justify-between rounded-2xl p-5 text-left transition hover:border-[var(--accent-amber)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-amber)] uppercase">
                    {item.category}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-amber)]" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-muted)]">
                <span>
                  {item.speakerOrHost
                    ? `${item.speakerOrHost}${item.organization ? ` • ${item.organization}` : ""}`
                    : "InteractUp Community"}
                </span>
                <span className="font-semibold text-[var(--text-primary)]">
                  Inspect
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeGalleryItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGalleryItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card w-full max-w-lg rounded-3xl p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono-code rounded-full bg-[var(--accent-amber-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-amber)]">
                  {activeGalleryItem.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGalleryItem(null)}
                  aria-label="Close session detail modal"
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
                {activeGalleryItem.title}
              </h3>

              {(activeGalleryItem.speakerOrHost ||
                activeGalleryItem.organization) && (
                <p className="mt-1 text-sm font-medium text-[var(--accent-violet)]">
                  {[
                    activeGalleryItem.speakerOrHost,
                    activeGalleryItem.organization,
                  ]
                    .filter(Boolean)
                    .join(" — ")}
                </p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeGalleryItem.summary}
              </p>

              {activeGalleryItem.externalPreviewNote && (
                <p className="mt-3 rounded-xl bg-[var(--bg-elevated)] p-3 text-xs text-[var(--text-muted)]">
                  {activeGalleryItem.externalPreviewNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-5">
                <Link
                  href="/apply?track=event"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-violet)] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Join Upcoming Sessions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/apply?track=corporate"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <span>Host a Speaker Talk</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
