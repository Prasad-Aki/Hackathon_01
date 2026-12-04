"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost";

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
}

interface ButtonProps extends BaseProps {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

interface LinkProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

type MagneticButtonProps = ButtonProps | LinkProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[var(--accent-violet)] text-white hover:brightness-110 shadow-[0_10px_28px_-10px_rgba(109,40,217,0.65)]",
  secondary:
    "bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90",
  outline:
    "border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-violet)]",
  ghost:
    "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]",
};

export function MagneticButton(props: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const sharedClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-violet)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] disabled:cursor-not-allowed disabled:opacity-50",
    VARIANT_CLASSES[props.variant ?? "primary"],
    props.className
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.5 }}
      className="inline-block"
    >
      {typeof props.href === "string" ? (
        props.external ? (
          <a
            href={props.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={props.onClick}
            aria-label={props.ariaLabel}
            className={sharedClasses}
          >
            {props.children}
          </a>
        ) : (
          <Link
            href={props.href}
            onClick={props.onClick}
            aria-label={props.ariaLabel}
            className={sharedClasses}
          >
            {props.children}
          </Link>
        )
      ) : (
        <button
          type={props.type ?? "button"}
          onClick={props.onClick}
          disabled={props.disabled}
          aria-label={props.ariaLabel}
          className={sharedClasses}
        >
          {props.children}
        </button>
      )}
    </motion.div>
  );
}
