"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Globe2, MapPin, Sparkles } from "lucide-react";
import { NETWORK_NODES } from "@/data/interactup";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/cn";

const SHORT_TAB_LABELS: Record<string, string> = {
  "delhi-immersion": "New Delhi",
  "bangalore-meetup": "Bengaluru",
  "pan-india-campus": "Pan-India",
  "global-summit": "Global Summit",
  "west-cluster": "West Hub",
  "east-cluster": "East Hub",
};

const NexusGlobeCanvas = dynamic(() => import("./NexusGlobeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-24 w-24 animate-pulse rounded-full border border-[var(--accent-violet)]/40 bg-[var(--accent-violet-soft)]" />
    </div>
  ),
});

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function NexusGlobeExperience() {
  const selectedNodeId = useAppStore((s) => s.selectedGlobeNodeId);
  const setSelectedNodeId = useAppStore((s) => s.setSelectedGlobeNodeId);
  const theme = useAppStore((s) => s.theme);

  const [canRender3D, setCanRender3D] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(rm);
    setCanRender3D(hasWebGLSupport());
  }, []);

  const selectedNode =
    NETWORK_NODES.find((n) => n.id === selectedNodeId) ?? NETWORK_NODES[0]!;

  const staticFallback = (
    <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[var(--accent-violet)]/30 bg-[radial-gradient(circle_at_35%_35%,rgba(139,92,246,0.28),rgba(245,158,11,0.08)_55%,transparent_75%)]">
        <div className="absolute inset-4 rounded-full border border-dashed border-[var(--border-strong)]" />
        <Globe2 className="h-16 w-16 text-[var(--accent-violet)]" />
      </div>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="relative lg:col-span-7">
        <div className="surface-card relative h-[360px] w-full overflow-hidden rounded-3xl sm:h-[430px] lg:h-[470px]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(109,40,217,0.14),transparent_65%)]" />

          {canRender3D && !reducedMotion ? (
            <WebGLErrorBoundary fallback={staticFallback}>
              <NexusGlobeCanvas
                selectedNodeId={selectedNode.id}
                onSelectNode={setSelectedNodeId}
                isDark={theme === "dark"}
              />
            </WebGLErrorBoundary>
          ) : (
            staticFallback
          )}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Network hub selector"
        >
          {NETWORK_NODES.map((node) => {
            const active = node.id === selectedNode.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedNodeId(node.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  active
                    ? "bg-[var(--accent-violet)] text-white shadow-sm"
                    : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)]"
                )}
              >
                {SHORT_TAB_LABELS[node.id] ?? node.name}
              </button>
            );
          })}
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-[var(--accent-amber)]">
              <MapPin className="h-3.5 w-3.5" />
              {selectedNode.region}
            </p>
            <h3 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              {selectedNode.name}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {selectedNode.summary}
          </p>

          <div className="space-y-2 border-t border-[var(--border-hairline)] pt-4">
            <ul className="space-y-2">
              {selectedNode.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-[var(--text-primary)]"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent-violet)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
