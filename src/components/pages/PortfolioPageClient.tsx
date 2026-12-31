"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { PageHero } from "@/components/ui/PageHero";
import { uiText } from "@/data/translations";

export function PortfolioPageClient() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <>
      <PageHero
        eyebrow={t.pages.portfolioEyebrow}
        title={t.pages.portfolioTitle}
        description={t.pages.portfolioDesc}
        breadcrumbs={[{ label: t.nav["/portfolio"] }]}
      />
      <PortfolioSection showFilter variant="light" />
      <CTABanner />
    </>
  );
}
