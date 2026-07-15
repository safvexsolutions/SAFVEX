"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "inverse";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink text-paper hover:bg-ink-soft shadow-soft hover:shadow-lift",
  secondary:
    "bg-transparent text-ink border border-ink/15 hover:border-ink/40",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  whatsapp:
    "bg-[#25D366] text-ink hover:brightness-95 shadow-soft hover:shadow-lift",
  inverse:
    "bg-paper text-ink hover:bg-cream shadow-soft hover:shadow-lift",
};

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: "md" | "lg";
  external?: boolean;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Magnetic button. Leans toward the cursor on fine pointers, presses down
 * on tap everywhere. One component, every CTA — cohesion by construction.
 */
export default function Button({
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  external,
  className,
  children,
  disabled,
  ariaLabel,
}: ButtonProps) {
  const { ref, x, y, onPointerMove, onPointerLeave } = useMagnetic(0.25);

  const base = cn(
    "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,box-shadow,filter] duration-200 ease-out-strong select-none",
    size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
    styles[variant],
    disabled && "pointer-events-none opacity-50",
    className
  );

  const inner = (
    <motion.span
      ref={ref as React.Ref<HTMLSpanElement>}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12 }}
      className={base}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="inline-block rounded-full"
      >
        {inner}
      </a>
    ) : (
      <Link href={href} aria-label={ariaLabel} className="inline-block rounded-full">
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="inline-block rounded-full"
    >
      {inner}
    </button>
  );
}
