"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ChooseServicesSection } from "@/components/sections/ChooseServicesSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { uiText } from "@/data/translations";

export function AboutPageClient() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <>
      <PageHero
        eyebrow={t.pages.aboutEyebrow}
        title={t.pages.aboutTitle}
        description={t.pages.aboutDesc}
        breadcrumbs={[{ label: t.nav["/about"] }]}
      />

      <Section variant="muted">
        <Container>
          <FadeIn className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {t.pages.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm"
              >
                <p className="text-3xl font-bold text-brand-dark sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </FadeIn>
        </Container>
      </Section>

      <ChooseServicesSection />
      <ProcessSection />
      <CTABanner />
    </>
  );
}
