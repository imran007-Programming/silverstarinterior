"use client";

import { cn } from "@/lib/cn";

interface AnimateShineProps {
  /** Use "light" on gold/bright buttons, "gold" on dark espresso buttons */
  tone?: "light" | "gold";
  /** Sweep duration in seconds */
  duration?: number;
  className?: string;
}

/**
 * Reusable GPU-accelerated diagonal shine sweep overlay.
 * Place inside any `relative overflow-hidden` button, badge, or card.
 */
export function AnimateShine({
  tone = "light",
  duration = 6,
  className,
}: AnimateShineProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        className
      )}
    >
      <span
        style={{ animationDuration: `${duration}s` }}
        className={cn(
          "animate-shine-beam absolute inset-y-0 -left-1/2 w-1/2",
          tone === "light"
            ? "bg-gradient-to-r from-transparent via-white/55 to-transparent"
            : "bg-gradient-to-r from-transparent via-[#d7b57d]/45 to-transparent"
        )}
      />
    </span>
  );
}
