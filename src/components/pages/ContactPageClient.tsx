"use client";

import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { uiText } from "@/data/translations";

export function ContactPageClient() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <>
      <PageHero
        eyebrow={t.pages.contactEyebrow}
        title={t.pages.contactTitle}
        description={t.pages.contactDesc}
        breadcrumbs={[{ label: t.nav["/contact"] }]}
      />

      <Section variant="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <FadeIn className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-2xl font-semibold text-foreground">
                  {t.pages.directContact}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {t.pages.directContactDesc}
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-muted">{t.pages.phoneLabel}</p>
                      <div className="mt-0.5 flex flex-col gap-0.5">
                        <a
                          href={siteConfig.phoneHref}
                          dir="ltr"
                          className="font-semibold text-foreground hover:text-brand-dark"
                        >
                          {siteConfig.phoneDisplay}
                        </a>
                        <a
                          href={siteConfig.secondaryPhoneHref}
                          dir="ltr"
                          className="font-semibold text-foreground/85 hover:text-brand-dark"
                        >
                          {siteConfig.secondaryPhoneDisplay}
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-muted">{t.pages.emailLabel}</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        dir="ltr"
                        className="font-semibold text-foreground hover:text-brand-dark"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-muted">
                        {t.pages.coverageLabel}
                      </p>
                      <p className="font-semibold text-foreground">
                        {t.location}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs text-muted">{t.pages.hoursLabel}</p>
                      <p className="font-semibold text-foreground">
                        {t.workingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8">
                  <Button
                    href={getWhatsAppUrl()}
                    variant="whatsapp"
                    size="lg"
                    external
                    className="w-full"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{t.pages.instantWhatsapp}</span>
                  </Button>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
