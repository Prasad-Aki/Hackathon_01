import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { SITE_META } from "@/data/interactup";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <BrandMark showTagline />
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {SITE_META.ngoSummary}
            </p>
            <p className="font-mono-code text-xs text-[var(--text-muted)]">
              &ldquo;{SITE_META.motto}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Nexus Overview
                  </Link>
                </li>
                <li>
                  <Link href="/discover" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Opportunities & Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/immersion" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    University Immersion
                  </Link>
                </li>
                <li>
                  <Link href="/speak-booth" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    30s Speak Booth
                  </Link>
                </li>
                <li>
                  <Link href="/ecosystem" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Ecosystem & Committee
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Take Action
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/apply?track=circle" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Join Connect Circle
                  </Link>
                </li>
                <li>
                  <Link href="/apply?track=event" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Enter Competitions
                  </Link>
                </li>
                <li>
                  <Link href="/apply?track=immersion" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Institutional Proposal
                  </Link>
                </li>
                <li>
                  <Link href="/apply?track=corporate" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    Corporate Partnerships
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Direct Channels
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={SITE_META.whatsappOfficialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[var(--accent-violet)]"
                >
                  Official Community
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <div>
                  <a
                    href={SITE_META.whatsappPartnershipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-violet)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                    Partnerships WhatsApp
                  </a>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  Direct line: {SITE_META.partnershipPhoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 InteractUp Community. All rights reserved.
          </p>
          <p>
            National-Level Youth NGO • Accelerating Potential
          </p>
        </div>
      </div>
    </footer>
  );
}
