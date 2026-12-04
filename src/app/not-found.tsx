import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="font-mono-code text-xs font-semibold text-[var(--accent-violet)] uppercase">
        404 — Route Not Found
      </span>
      <h1 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
        This page doesn&apos;t exist in InteractUp Nexus.
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Jump back to the homepage or press <kbd className="font-mono-code rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">Ctrl+K</kbd> to navigate anywhere.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent-violet)] px-5 py-2.5 text-sm font-semibold text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Nexus Home
      </Link>
    </div>
  );
}
