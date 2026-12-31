"use client";

import Image from "next/image";
import { CheckCircle2, Clock, MessageCircle, Phone, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { ServiceWorkingSamples } from "@/components/sections/ServiceWorkingSamples";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";
import type { Service } from "@/types/service";

export function ServiceDetailClient({ service }: { service: Service }) {
  const { lang } = useLanguage();
  const t = uiText[lang];
  const d = t.serviceDetail;
  const loc = getLocalizedService(service, lang);

  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const whatsappText =
    lang === "ar"
      ? `مرحباً! أرغب بحجز زيارة معاينة مجانية وعرض سعر لخدمة ${loc.title}.`
      : `Hello! I would like to book a free site inspection and get a quote for ${loc.title}.`;

  return (
    <>
      <PageHero
        eyebrow={loc.shortTitle}
        title={loc.title}
        description={loc.shortDescription}
        breadcrumbs={[
          { label: t.nav["/services"], href: "/services" },
          { label: loc.shortTitle },
        ]}
      />

      <Section variant="light">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border bg-surface-alt">
                <div className="relative aspect-[16/11] w-full">
                  <Image
                    src={service.image}
                    alt={loc.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 divide-x divide-border border-t border-border bg-white p-5">
                  <div className="pe-4">
                    <p className="text-xs text-muted">{d.turnaround}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-lg font-semibold text-foreground">
                      <Clock className="h-4 w-4 text-brand" />
                      {loc.turnaround}
                    </p>
                  </div>
                  <div className="ps-4">
                    <p className="text-xs text-muted">{d.pricing}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-lg font-semibold text-foreground">
                      <Sparkles className="h-4 w-4 text-brand" />
                      {loc.startingPrice}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                {d.whatsIncluded}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {loc.description}
              </p>

              <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
                <h3 className="text-xs font-semibold tracking-[0.1em] text-brand-dark">
                  {d.scope}
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {loc.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-semibold tracking-[0.1em] text-muted">
                  {d.whyLove}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {loc.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={getWhatsAppUrl(whatsappText)}
                  variant="whatsapp"
                  size="lg"
                  external
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{d.quoteWhatsapp}</span>
                </Button>
                <Button href={siteConfig.phoneHref} variant="outline" size="lg">
                  <Phone className="h-4 w-4" />
                  <span dir="ltr">{siteConfig.phoneDisplay}</span>
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <ServiceWorkingSamples category={service.title} />

      <Section variant="muted">
        <Container>
          <SectionHeader
            eyebrow={d.relatedEyebrow}
            title={d.relatedTitle}
            description={d.relatedDesc}
          />
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((related) => (
              <StaggerItem key={related.slug} className="h-full">
                <ServiceCard service={related} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </Section>

      <CTABanner
        title={
          lang === "ar"
            ? `${d.needServicePrefix} ${loc.title}؟`
            : `${d.needServicePrefix} ${loc.title}?`
        }
        whatsappMessage={whatsappText}
      />
    </>
  );
}
