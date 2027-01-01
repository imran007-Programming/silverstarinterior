"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Gift,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { ServiceWorkingSamples } from "@/components/sections/ServiceWorkingSamples";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";
import { workingSamples } from "@/data/workingSamples";
import type { Service } from "@/types/service";

export function ServiceDetailClient({ service }: { service: Service }) {
  const { lang, isRTL } = useLanguage();
  const { openModal } = useFreeVisitModal();
  const t = uiText[lang];
  const d = t.serviceDetail;
  const loc = getLocalizedService(service, lang);

  const serviceSamples = workingSamples.filter(
    (item) => item.category === service.title
  );

  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const whatsappText =
    lang === "ar"
      ? `مرحباً! أرغب بحجز استشارة وقياس مجاني وعرض سعر لخدمة ${loc.title}.`
      : `Hello! I would like to book a free consultation & measurement for ${loc.title} and view samples.`;

  const copy =
    lang === "ar"
      ? {
          primaryCta: "احجز استشارة وقياس مجاني",
          secondaryCta: "تصفح النقشات والعينات",
          ratingValue: "4.9/5",
          ratingLabel: "موثوق في جميع أنحاء قطر",
          includedTitle: "ما الذي تشمله خدمتنا",
          sampleKitLabel: "اطلب عينات مجانية للمنزل",
        }
      : {
          primaryCta: "Book Free Consultation & Measure",
          secondaryCta: "Browse Patterns & Samples",
          ratingValue: "4.9/5",
          ratingLabel: "Trusted Across Qatar",
          includedTitle: "What's Included in Our Service",
          sampleKitLabel: "Order Free Sample Kit",
        };

  // Build 4 rich dark-gold cards combining service features + real working sample photos
  const includedCards = loc.features.slice(0, 4).map((feature, idx) => {
    const sample = serviceSamples[idx] ?? serviceSamples[0];
    const benefitText =
      loc.benefits[idx] ??
      (lang === "ar" ? sample?.captionAr : sample?.caption) ??
      loc.shortDescription;

    return {
      title: feature,
      description: benefitText,
      image: sample?.image ?? service.image,
    };
  });

  return (
    <div className="bg-[#1a1510]">
      {/* Full-Bleed Luxury Dark-Gold Hero (Same as Mosjid Carpet) */}
      <section className="relative overflow-hidden border-b border-[#d7b57d]/25 bg-[#16110c] text-[#fffaf4]">
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={loc.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-75"
          />
          <div
            className={
              isRTL
                ? "absolute inset-0 bg-gradient-to-l from-[#16110c] via-[#16110c]/88 to-[#16110c]/20"
                : "absolute inset-0 bg-gradient-to-r from-[#16110c] via-[#16110c]/88 to-[#16110c]/20"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16110c] via-transparent to-[#16110c]/40" />
        </div>

        <Container className="relative pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="max-w-2xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#e8dac9]/70"
            >
              <Link href="/" className="transition-colors hover:text-[#d7b57d]">
                {t.home}
              </Link>
              <ChevronRight
                className={isRTL ? "h-3.5 w-3.5 rotate-180" : "h-3.5 w-3.5"}
              />
              <Link
                href="/services"
                className="transition-colors hover:text-[#d7b57d]"
              >
                {t.nav["/services"]}
              </Link>
              <ChevronRight
                className={isRTL ? "h-3.5 w-3.5 rotate-180" : "h-3.5 w-3.5"}
              />
              <span className="text-[#d7b57d]">{loc.shortTitle}</span>
            </nav>

            {/* Gold Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7b57d]/40 bg-[#2b2218]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#d7b57d] backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {loc.shortTitle} &bull; {loc.turnaround}
              </span>
            </motion.div>

            {/* Display Title */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#fffaf4] sm:text-5xl lg:text-[56px]"
            >
              {loc.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[#e8dac9]/85 sm:text-base"
            >
              {loc.shortDescription}
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => openModal(service.slug)}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#d7b57d] px-6 py-3.5 text-xs font-semibold text-[#1c1610] shadow-lg shadow-black/25 transition-colors hover:bg-[#e5c795] sm:text-sm"
              >
                {copy.primaryCta}
              </button>

              <a
                href="#service-samples"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-[#1e1812]/70 px-6 py-3.5 text-xs font-semibold text-[#fffaf4] backdrop-blur-sm transition-colors hover:border-[#d7b57d]/60 hover:bg-[#2b2218] sm:text-sm"
              >
                {copy.secondaryCta}
              </a>
            </motion.div>

            {/* 4 Checkmark Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#e8dac9]/85"
            >
              {loc.features.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#d7b57d]" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Floating Rating & Turnaround Glass Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 inline-flex flex-col items-start rounded-2xl border border-[#d7b57d]/30 bg-[#1e1812]/80 px-5 py-3.5 backdrop-blur-md lg:absolute lg:bottom-8 lg:end-8 lg:mt-0"
          >
            <div className="flex items-center gap-1.5 text-base font-bold text-[#fffaf4]">
              <Star className="h-4 w-4 fill-[#d7b57d] text-[#d7b57d]" />
              <span dir="ltr">{copy.ratingValue}</span>
            </div>
            <span className="mt-0.5 text-[11px] text-[#e8dac9]/80">
              {copy.ratingLabel}
            </span>
            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#d7b57d]">
              <Clock className="h-3 w-3" />
              <span>{loc.turnaround}</span>
            </span>
          </motion.div>
        </Container>
      </section>

      {/* What's Included in Our Service — 4 Dark-Gold Luxury Cards */}
      <section className="relative bg-[#1a1510] py-16 text-[#fffaf4] sm:py-24">
        <Container>
          <FadeIn className="mx-auto mb-12 max-w-2xl text-center lg:mb-14">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#fffaf4] sm:text-4xl">
              {copy.includedTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#e8dac9]/75 sm:text-base">
              {loc.description}
            </p>
          </FadeIn>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {includedCards.map((card, idx) => (
              <StaggerItem key={idx} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7b57d]/25 bg-[#241d16] shadow-lg shadow-black/25 transition-all duration-300 hover:border-[#d7b57d]/60">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#16110c]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241d16] via-transparent to-transparent" />
                  </div>

                  <div className="relative flex flex-1 flex-col px-5 pb-6 pt-3">
                    {/* Overlapping Gold Star Emblem */}
                    <div className="-mt-8 mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57d]/40 bg-[#1c1610] p-1.5 shadow-md">
                      <div className="relative h-full w-full">
                        <Image
                          src="/logo/Gemini_Generated_Image_dca4e560f5e45ef7.png"
                          alt=""
                          fill
                          sizes="32px"
                          className="object-contain"
                        />
                      </div>
                    </div>

                    <h3 className="text-base font-semibold tracking-[-0.01em] text-[#fffaf4]">
                      {card.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#e8dac9]/75 sm:text-[13px]">
                      {card.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Bottom Action Strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openModal(service.slug)}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#d7b57d]/40 bg-[#241d16] px-6 py-3.5 text-xs font-semibold text-[#fffaf4] transition-colors hover:border-[#d7b57d] hover:bg-[#2f261d]"
            >
              <Gift className="h-4 w-4 text-[#d7b57d]" />
              <span>{copy.sampleKitLabel}</span>
            </button>

            <a
              href={getWhatsAppUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-xs font-semibold text-primary transition-colors hover:bg-highlight-bright"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{d.quoteWhatsapp}</span>
            </a>

            <a
              href={siteConfig.phoneHref}
              dir="ltr"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-xs font-bold text-[#fffaf4] transition-colors hover:border-[#d7b57d]"
            >
              <Phone className="h-4 w-4 text-[#d7b57d]" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </Container>
      </section>

      {/* Service-specific Working Samples */}
      <div id="service-samples" className="bg-background">
        <ServiceWorkingSamples category={service.title} />
      </div>

      {/* Related Services */}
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

      <div className="bg-background">
        <CTABanner
          title={
            lang === "ar"
              ? `${d.needServicePrefix} ${loc.title}؟`
              : `${d.needServicePrefix} ${loc.title}?`
          }
          whatsappMessage={whatsappText}
        />
      </div>
    </div>
  );
}
