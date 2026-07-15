import { cn } from "@/lib/utils";
import Reveal, { Line } from "./Reveal";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: ReactNode | ReactNode[];
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

/**
 * Shared section header: mono eyebrow, display headline with masked line
 * reveal, optional supporting line. Consistent rhythm across the page.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: Props) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "font-mono text-eyebrow uppercase",
          dark ? "text-paper/50" : "text-ink-faint"
        )}
      >
        {eyebrow}
      </p>
      <Reveal
        as="h2"
        className={cn(
          "mt-5 font-display text-display-md font-semibold",
          dark ? "text-paper" : "text-ink"
        )}
      >
        {lines.map((l, i) => (
          <Line key={i}>{l}</Line>
        ))}
      </Reveal>
      {description && (
        <Reveal
          as="p"
          delay={0.15}
          className={cn(
            "mt-6 text-lg leading-relaxed",
            dark ? "text-paper/70" : "text-ink-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}
