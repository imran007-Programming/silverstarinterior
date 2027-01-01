"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronRight,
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
import { uiText } from "@/data/translations";

const mosjidCopy = {
  ar: {
    eyebrow: "أرضيات مساجد فاخرة",
    titleLine1: "سجاد مساجد فاخر",
    titleLine2: "وتركيب احترافي",
    subtitle:
      "سجاد مساجد وقاعات صلاة مبطن عالي الكثافة بخطوط صفوف متراصة وإطارات محراب وألياف تركية وبلجيكية متينة مضادة للكهرباء الساكنة. مصمم للسكينة والراحة والجودة الدائمة.",
    primaryCta: "احجز استشارة وقياس مجاني",
    secondaryCta: "تصفح النقشات والعينات",
    highlights: [
      "نسج تركي وبلجيكي 100%",
      "تبطين طبي مريح للسجود",
      "صفوف صلاة متراصة بدقة",
      "تركيب احترافي في الموقع",
    ],
    ratingValue: "4.9/5",
    ratingLabel: "موثوق في جميع أنحاء قطر",
    includedTitle: "ما الذي تشمله خدمتنا",
    includedSubtitle:
      "نقوم بتوريد وتركيب سجاد المساجد الفاخر المصمم للصلوات اليومية والحركة الكثيفة. يتميز بتبطين طبي سميك ومحاذاة واضحة للصفوف ونسج تركي وبلجيكي مقاوم للبقع.",
    includedCards: [
      {
        title: "تبطين طبي مريح",
        description:
          "طبقة لباد عالية الكثافة بسماكة 12مم – 16مم لراحة المفاصل والركبتين أثناء السجود.",
        image: "/masjid_carpets/Gemini_Generated.jpeg",
      },
      {
        title: "صفوف وإطارات محراب متناسقة",
        description:
          "محاذاة دقيقة لصفوف الصلاة مع نقوش وإطارات محراب زخرفية كلاسيكية.",
        image: "/masjid_carpets/Gemini_Generated12.jpeg",
      },
      {
        title: "مقاوم للبقع والكهرباء الساكنة",
        description:
          "ألياف تركية وبلجيكية متينة مصممة لتحمل الحركة اليومية الكثيفة وسهولة التنظيف.",
        image: "/masjid_carpets/Gemini_Generated_56.jpeg",
      },
      {
        title: "تركيب احترافي في الموقع",
        description:
          "شد وقص دقيق وتوصيلات غير مرئية على يد فنيين متخصصين في فرش المساجد.",
        image: "/masjid_carpets/Gemini_Generated_Image_29d663bab266031b.jpeg",
      },
    ],
    sampleKitLabel: "اطلب حقيبة العينات المجانية",
    whatsappText:
      "مرحباً! أرغب بحجز استشارة وقياس مجاني لخدمة سجاد المساجد ومشاهدة العينات.",
  },
  en: {
    eyebrow: "PREMIUM MOSQUE FLOORING",
    titleLine1: "Premium Mosjid Carpets &",
    titleLine2: "Installation",
    subtitle:
      "High-density cushioned mosque & prayer hall carpets with aligned saf lines, mihrab borders, and durable anti-static Turkish & Belgian fibers. Engineered for reverence, comfort, and enduring quality.",
    primaryCta: "Book Free Consultation & Measure",
    secondaryCta: "Browse Patterns & Samples",
    highlights: [
      "100% Turkish & Belgian Weaves",
      "Orthopedic Cushioning",
      "Aligned Saf Rows",
      "Professional On-Site Installation",
    ],
    ratingValue: "4.9/5",
    ratingLabel: "Trusted Across Qatar",
    includedTitle: "What's Included in Our Service",
    includedSubtitle:
      "We supply and professionally install premium Mosjid carpets engineered for daily prayers and high foot traffic. Featuring thick orthopedic cushioning, clear prayer row alignment, and stain-resistant Turkish & Belgian weaves.",
    includedCards: [
      {
        title: "Orthopedic Cushioning",
        description:
          "12mm–16mm high-density underlay for joint and knee comfort during sujood.",
        image: "/masjid_carpets/Gemini_Generated.jpeg",
      },
      {
        title: "Aligned Saf & Mihrab Borders",
        description:
          "Precision-aligned prayer rows and decorative mihrab motifs tailored to the hall.",
        image: "/masjid_carpets/Gemini_Generated12.jpeg",
      },
      {
        title: "Stain-Resistant & Anti-Static",
        description:
          "Durable Turkish & Belgian fibers designed for heavy daily foot traffic.",
        image: "/masjid_carpets/Gemini_Generated_56.jpeg",
      },
      {
        title: "Expert On-Site Installation",
        description:
          "Precision stretching, trimming, and seamless joinery by certified specialists.",
        image: "/masjid_carpets/Gemini_Generated_Image_29d663bab266031b.jpeg",
      },
    ],
    sampleKitLabel: "Order Free Sample Kit",
    whatsappText:
      "Hello! I would like to book a free consultation & measurement for Mosjid Carpet installation and view samples.",
  },
};

export function MosjidCarpetPageClient() {
  const { lang, isRTL } = useLanguage();
  const { openModal } = useFreeVisitModal();
  const t = uiText[lang];
  const copy = mosjidCopy[lang];
  const d = t.serviceDetail;

  const relatedServices = services
    .filter((item) => item.slug !== "mosjid-carpet")
    .slice(0, 3);

  return (
    <div className="bg-[#1a1510]">
      {/* Full-Bleed Luxury Dark-Gold Hero matching mockup */}
      <section className="relative overflow-hidden border-b border-[#d7b57d]/25 bg-[#16110c] text-[#fffaf4]">
        {/* Background Mosque Photo */}
        <div className="absolute inset-0">
          <Image
            src="/masjid_carpets/Gemini_Generated_Image_29d663bab266031b.jpeg"
            alt={copy.titleLine1}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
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
              <span className="text-[#d7b57d]">
                {lang === "ar" ? "سجاد المساجد" : "Mosjid Carpet"}
              </span>
            </nav>

            {/* Gold Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7b57d]/40 bg-[#2b2218]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#d7b57d] backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{copy.eyebrow}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#fffaf4] sm:text-5xl lg:text-[56px]"
            >
              <span className="block">{copy.titleLine1}</span>
              <span className="block text-[#e8dac9]">{copy.titleLine2}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[#e8dac9]/85 sm:text-base"
            >
              {copy.subtitle}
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
                onClick={() => openModal("mosjid-carpet")}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#d7b57d] px-6 py-3.5 text-xs font-semibold text-[#1c1610] shadow-lg shadow-black/25 transition-colors hover:bg-[#e5c795] sm:text-sm"
              >
                {copy.primaryCta}
              </button>

              <a
                href="#mosjid-samples"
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
              {copy.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#d7b57d]" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Floating Rating Glass Pill (Bottom End of Hero) */}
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
              {copy.includedSubtitle}
            </p>
          </FadeIn>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.includedCards.map((card, idx) => (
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
                    {/* Overlapping Gold Star Emblem Icon */}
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

          {/* Bottom Action Strip (Order Free Sample Kit + Direct WhatsApp/Call) */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openModal("mosjid-carpet")}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#d7b57d]/40 bg-[#241d16] px-6 py-3.5 text-xs font-semibold text-[#fffaf4] transition-colors hover:border-[#d7b57d] hover:bg-[#2f261d]"
            >
              <Gift className="h-4 w-4 text-[#d7b57d]" />
              <span>{copy.sampleKitLabel}</span>
            </button>

            <a
              href={getWhatsAppUrl(copy.whatsappText)}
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

      {/* Patterns & Real Working Samples Gallery */}
      <div id="mosjid-samples" className="bg-background">
        <ServiceWorkingSamples category="Mosjid Carpet" />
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
              ? `${d.needServicePrefix} سجاد المساجد؟`
              : `${d.needServicePrefix} Mosjid Carpet?`
          }
          whatsappMessage={copy.whatsappText}
        />
      </div>
    </div>
  );
}
