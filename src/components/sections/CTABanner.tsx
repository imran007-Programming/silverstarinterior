"use client";

import { MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { uiText } from "@/data/translations";

interface CTABannerProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function CTABanner({
  title,
  description,
  whatsappMessage,
}: CTABannerProps) {
  const { lang } = useLanguage();
  const t = uiText[lang].pages;

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-dark px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/15 px-3.5 py-1 text-xs font-semibold tracking-[0.1em] text-brand-light">
                {t.ctaBadge}
              </span>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                {title ?? t.ctaDefaultTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                {description ?? t.ctaDefaultDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button
                  href={getWhatsAppUrl(whatsappMessage)}
                  variant="whatsapp"
                  size="lg"
                  external
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.chatWhatsapp}</span>
                </Button>
                <Button
                  href={siteConfig.phoneHref}
                  variant="outline-light"
                  size="lg"
                >
                  <Phone className="h-4 w-4" />
                  <span dir="ltr" className="font-bold">
                    {siteConfig.phoneDisplay}
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
