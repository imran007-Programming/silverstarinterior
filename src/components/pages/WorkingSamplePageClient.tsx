"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { WorkingSampleGallery } from "@/components/sections/WorkingSampleGallery";
import { PageHero } from "@/components/ui/PageHero";
import { uiText } from "@/data/translations";

export function WorkingSamplePageClient() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <>
      <PageHero
        eyebrow={t.workingSamples.pageEyebrow}
        title={t.workingSamples.pageTitle}
        description={t.workingSamples.pageDesc}
        breadcrumbs={[{ label: t.nav["/working-sample"] }]}
      />
      <WorkingSampleGallery />
      <CTABanner
        title={t.workingSamples.ctaTitle}
        description={t.workingSamples.ctaDesc}
      />
    </>
  );
}
