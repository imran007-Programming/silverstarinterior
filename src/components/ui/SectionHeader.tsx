import { FadeIn } from "@/components/animations/FadeIn";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <FadeIn
      className={cn(
        "mb-12 lg:mb-16",
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
            isDark
              ? "border border-brand/30 bg-brand/15 text-brand-light"
              : "border border-brand/25 bg-brand/10 text-brand-dark"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]",
          isDark ? "text-white" : "text-foreground"
        )}
      >
        <AccentTitle
          text={title}
          accentClassName={isDark ? "text-highlight" : "text-secondary"}
        />
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/70" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
