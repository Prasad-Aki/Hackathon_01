"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  Globe2,
  GraduationCap,
  Mic,
  Rocket,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { AudienceId } from "@/types/interactup";

interface CommandAction {
  id: string;
  label: string;
  description: string;
  group: "Pages" | "Audience Lens" | "Actions";
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  perform: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const open = useAppStore((s) => s.commandPaletteOpen);
  const setOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setAudienceLens = useAppStore((s) => s.setAudienceLens);

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const go = (path: string) => {
      setOpen(false);
      router.push(path);
    };
    const switchLens = (lens: AudienceId) => {
      setAudienceLens(lens);
      setOpen(false);
      router.push("/#audience-lens");
    };

    return [
      {
        id: "home",
        label: "Home — InteractUp Nexus",
        description: "3D India-to-Global Network & Audience Lens",
        group: "Pages",
        keywords: "home globe nexus hero overview",
        icon: Globe2,
        perform: () => go("/"),
      },
      {
        id: "discover",
        label: "Discover Opportunities & Gallery",
        description: "Competitions, circles, talks, debates, and meetups",
        group: "Pages",
        keywords: "discover initiatives gallery events competitions mind nutrients theatre",
        icon: Compass,
        perform: () => go("/discover"),
      },
      {
        id: "immersion",
        label: "University Immersion Program (New Delhi)",
        description: "Pedagogy, 10 mind games, itinerary & cohort estimator",
        group: "Pages",
        keywords: "colleges immersion delhi estimator pedagogy simulation",
        icon: GraduationCap,
        perform: () => go("/immersion"),
      },
      {
        id: "speak-booth",
        label: "30-Second Speak Booth",
        description: "Impromptu stage fear practice with live diagnostics",
        group: "Pages",
        keywords: "speak booth microphone audio public speaking debate",
        icon: Mic,
        perform: () => go("/speak-booth"),
      },
      {
        id: "ecosystem",
        label: "Ecosystem, Leadership & Brand Partners",
        description: "Core committee, corporate impact, and startup syndicate",
        group: "Pages",
        keywords: "committee leadership partners corporate sponsors ngo",
        icon: Sparkles,
        perform: () => go("/ecosystem"),
      },
      {
        id: "lens-students",
        label: "Switch Lens: Students & Young Professionals",
        description: "Free speaking circles, coaching, and competitions",
        group: "Audience Lens",
        keywords: "students young professionals circles coaching",
        icon: Users,
        perform: () => switchLens("students"),
      },
      {
        id: "lens-colleges",
        label: "Switch Lens: Colleges & Institutions",
        description: "Deans, IQAC, Placement Cells & Delhi Immersion",
        group: "Audience Lens",
        keywords: "colleges university dean iqac placement",
        icon: GraduationCap,
        perform: () => switchLens("colleges"),
      },
      {
        id: "lens-companies",
        label: "Switch Lens: Companies, Brands & Partners",
        description: "Case competitions, speaker talks, and sponsorships",
        group: "Audience Lens",
        keywords: "companies brands sponsors corporate partnership",
        icon: Building2,
        perform: () => switchLens("companies"),
      },
      {
        id: "lens-founders",
        label: "Switch Lens: Founders & Aspiring Entrepreneurs",
        description: "Blueprint Syndicate, market sprints & youth summits",
        group: "Audience Lens",
        keywords: "founders entrepreneurs startups syndicate",
        icon: Rocket,
        perform: () => switchLens("founders"),
      },
      {
        id: "apply-circle",
        label: "Apply for Connect Circle / Coaching",
        description: "Validated in-app onboarding for peer & fluency cohorts",
        group: "Actions",
        keywords: "apply circle wellness fluency coaching",
        icon: ArrowRight,
        perform: () => go("/apply?track=circle"),
      },
      {
        id: "apply-immersion",
        label: "Request College Immersion Proposal",
        description: "Submit cohort size and dates for a tailored institutional syllabus",
        group: "Actions",
        keywords: "proposal college immersion quote",
        icon: ArrowRight,
        perform: () => go("/apply?track=immersion"),
      },
      {
        id: "apply-corporate",
        label: "Submit Corporate Partnership Inquiry",
        description: "Co-host competitions, talks, or campus talent programs",
        group: "Actions",
        keywords: "corporate partner sponsor inquiry",
        icon: ArrowRight,
        perform: () => go("/apply?track=corporate"),
      },
    ];
  }, [router, setAudienceLens, setOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].perform();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, selectedIndex, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to Speak Booth, Immersion Estimator, Lenses, or Apply..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching destinations for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.perform}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        active
                          ? "bg-[var(--accent-violet-soft)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-violet)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-sm font-medium text-[var(--text-primary)]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {item.description}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-code shrink-0 rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
              <span>Use ↑ ↓ to navigate, Enter to select</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
