import { Award, CheckCircle2, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Container } from "@/components/ui/Container";

const quickHighlights = [
  {
    icon: Ruler,
    title: "Free On-Site Measurement",
    subtitle: "Accurate laser measurements at your home",
  },
  {
    icon: Sparkles,
    title: "Custom Sizes & Fabrics",
    subtitle: "Sample books brought right to your door",
  },
  {
    icon: CheckCircle2,
    title: "Transparent Fixed Quotes",
    subtitle: "Clear estimates with zero hidden charges",
  },
];

const trustPillars = [
  {
    icon: ShieldCheck,
    badge: "5Y",
    title: "5 Years Workmanship",
    description:
      "Durable installations and quality-checked materials backed by dependable after-service support.",
  },
  {
    icon: Award,
    title: "Master Craftsmanship",
    description:
      "Dedicated specialists for SPC floors, carpets, curtains, Arabic Majlis, sofas, and kitchen cabinets.",
  },
  {
    icon: Truck,
    title: "Clean & On-Time Fitting",
    description:
      "Scheduled delivery and white-glove installation with full room protection and tidy handover.",
  },
];

export function HighlightsStrip() {
  return (
    <>
      {/* 3-Column Quick Highlights Bar (#fffdf9) */}
      <div className="border-b border-border bg-surface">
        <Container>
          <div className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {quickHighlights.map((item) => {
              const Icon = item.icon;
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

      {/* 3-Column Trust / Warranty Strip (#faf8f4) */}
      <div className="border-b border-border bg-surface-subtle py-11 sm:py-14">
        <Container>
          <FadeIn className="grid gap-8 sm:grid-cols-3">
            {trustPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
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
                    {pillar.badge && (
                      <span className="rounded-full bg-highlight/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary">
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
