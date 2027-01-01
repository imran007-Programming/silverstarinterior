"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { uiText } from "@/data/translations";

export function LocationMapSection() {
  const { lang } = useLanguage();
  const t = uiText[lang];
  const loc = t.locationSection;

  return (
    <section className="bg-surface-sand py-16 sm:py-24">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
              {loc.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-primary sm:text-5xl lg:text-[52px]">
              <AccentTitle text={loc.title} />
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              {loc.subtitle}
            </p>
          </div>

          <div className="hidden text-end sm:block">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
              {loc.badgeLabel}
            </p>
            <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-primary">
              01
            </p>
          </div>
        </div>

        <FadeIn>
          <div className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-xs lg:grid-cols-12">
            <div className="min-h-[320px] bg-surface-sand lg:col-span-7 lg:min-h-[420px]">
              <iframe
                title="993 Umm Bishr Street, Al Wakrah, Qatar - Google Maps Satellite View"
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 lg:min-h-[420px]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-surface-faq text-secondary">
                  <MapPin className="h-5 w-5" />
                </div>

                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
                  {t.brandName}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] text-primary sm:text-[32px]">
                  {loc.cardTitle}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-primary">
                    {t.location}
                  </span>
                  <br />
                  {loc.coverageAreas}
                </p>

                <div className="mt-5 space-y-2 text-sm">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={siteConfig.phoneHref}
                      dir="ltr"
                      className="inline-flex items-center gap-2 font-bold text-primary hover:text-secondary"
                    >
                      <Phone className="h-4 w-4 text-brand" />
                      <span>{siteConfig.phoneDisplay}</span>
                    </a>
                    <a
                      href={siteConfig.secondaryPhoneHref}
                      dir="ltr"
                      className="inline-flex items-center gap-2 font-medium text-primary/80 hover:text-secondary"
                    >
                      <Phone className="h-4 w-4 text-brand" />
                      <span>{siteConfig.secondaryPhoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-6">
                  <EditorialLink href={siteConfig.mapUrl} external>
                    {loc.directions}
                  </EditorialLink>
                </div>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/35 px-5 py-3 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-[#fffdf9]"
                >
                  <MessageCircle className="h-4 w-4 text-brand-dark" />
                  <span>{loc.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
