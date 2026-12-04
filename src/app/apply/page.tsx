import { Suspense } from "react";
import type { Metadata } from "next";
import { ApplyClient } from "@/components/apply/ApplyClient";

export const metadata: Metadata = {
  title: "Apply & Partner",
  description:
    "Submit validated applications for Connect Circles, competitions, University Immersion proposals, and corporate partnerships with InteractUp.",
};

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-[var(--text-muted)]">
          Loading application workspace...
        </div>
      }
    >
      <ApplyClient />
    </Suspense>
  );
}
