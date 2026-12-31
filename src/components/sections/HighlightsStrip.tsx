"use client";

import { Award, CheckCircle2, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { uiText } from "@/data/translations";

const highlightIcons = [Ruler, Sparkles, CheckCircle2];
const pillarIcons = [ShieldCheck, Award, Truck];

export function HighlightsStrip() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container>
          <div className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {t.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx] ?? Ruler;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 py-5 md:justify-center md:px-6"
                >
                  <Icon className="h-5 w-5 shrink-0 stroke-[1.5] text-secondary" />
                  <div>
                    <p className="text-[14.5px] font-semibold tracking-[-0.01em] text-primary">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>

      <div className="border-b border-border bg-surface-subtle py-11 sm:py-14">
        <Container>
          <FadeIn className="grid gap-8 sm:grid-cols-3">
            {t.trustPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? ShieldCheck;
              return (
                <div key={pillar.title} className="text-center">
                  <div
                    className={
                      idx === 0
                        ? "mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-faq text-secondary"
                        : "mx-auto mb-4 flex h-12 w-12 items-center justify-center text-secondary"
                    }
                  >
                    <Icon className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-primary">
                      {pillar.title}
                    </h3>
                    {"badge" in pillar && pillar.badge && (
                      <span className="rounded-full bg-highlight/20 px-2 py-0.5 text-[10px] font-bold text-secondary">
                        {pillar.badge}
                      </span>
                    )}
                  </div>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </FadeIn>
        </Container>
      </div>
    </>
  );
}
