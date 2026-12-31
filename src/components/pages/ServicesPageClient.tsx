"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PageHero } from "@/components/ui/PageHero";
import { uiText } from "@/data/translations";

export function ServicesPageClient() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <>
      <PageHero
        eyebrow={t.pages.servicesEyebrow}
        title={t.pages.servicesTitle}
        description={t.pages.servicesDesc}
        breadcrumbs={[{ label: t.nav["/services"] }]}
      />
      <ServicesSection
        eyebrow={t.pages.servicesSectionEyebrow}
        title={t.pages.servicesSectionTitle}
        description={t.pages.servicesSectionDesc}
        variant="muted"
      />
      <ProcessSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}
