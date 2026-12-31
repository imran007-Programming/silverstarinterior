import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
  children: ReactNode;
  id?: string;
  variant?: "light" | "muted" | "dark";
  className?: string;
}

const variantClasses = {
  light: "bg-background text-foreground",
  muted: "bg-surface text-foreground",
  dark: "bg-dark text-white",
};

export function Section({
  children,
  id,
  variant = "light",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 sm:py-20 lg:py-24",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </section>
  );
}
