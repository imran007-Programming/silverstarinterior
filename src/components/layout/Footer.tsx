"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient
          id="ig-original-grad"
          cx="30%"
          cy="107%"
          r="150%"
        >
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-original-grad)" />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="3.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle cx="16.4" cy="7.6" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

export function Footer() {
  const { lang, isRTL } = useLanguage();
  const { openModal } = useFreeVisitModal();
  const t = uiText[lang];
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const footerExtra =
    lang === "ar"
      ? {
          servicesHeading: "خدماتنا",
          contactHeading: "تواصل وزيارة",
          bookCardTitle: "احجز زيارة مجانية",
          bookCardDesc: "استشارة وقياس مجاني في الموقع في جميع أنحاء قطر.",
          bookCardCta: "احجز زيارة مجانية",
          bottomTagline: "خدمات الديكور والتصميم الداخلي الفاخر في قطر",
        }
      : {
          servicesHeading: "OUR SERVICES",
          contactHeading: "CONTACT & VISIT",
          bookCardTitle: "BOOK FREE VISIT",
          bookCardDesc: "On-site consultation & measurements across Qatar.",
          bookCardCta: "Schedule Free Visit",
          bottomTagline: "Luxury Interior & Decor Services Qatar",
        };

  return (
    <footer className="relative overflow-hidden bg-[#18120c] text-[#f8f5ef]">
      {/* Top Glowing Gold Hairline */}
      <div
        aria-hidden="true"
        className="mx-auto h-[1px] w-full max-w-7xl bg-gradient-to-r from-transparent via-[#d7b57d]/60 to-transparent"
      />

      <Container className="pb-12 pt-16 lg:pb-16 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Col 1: Brand Lockup + Glowing WhatsApp Pill + Instagram Pill */}
          <div className="lg:col-span-3">
            <Link href="/" className="group inline-block">
              <div className="relative h-20 w-20 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo/favicon.png"
                  alt={t.brandName}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <span className="mt-3 block font-serif text-2xl font-semibold tracking-[-0.02em] text-[#fffaf4]">
                {t.brandName}
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#d7b57d]/80">
                {t.brandSub}
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#f8f5ef]/70">
              {t.footer.description}
            </p>

            <div className="mt-6 flex flex-col items-start gap-3">
              {/* Glowing Champagne Gold WhatsApp Pill */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#d7b57d]/70 bg-[#261d14]/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#fffaf4] shadow-[0_0_22px_rgba(215,181,125,0.22)] transition-all duration-200 hover:border-[#d7b57d] hover:bg-[#d7b57d]/15 hover:text-[#f0d5a4]"
              >
                <span className="h-2 w-2 rounded-full bg-[#d7b57d] shadow-[0_0_8px_#d7b57d]" />
                <span>{t.footer.talkWhatsapp}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#d7b57d]" />
              </a>

              {/* Circular Original Instagram Logo Button */}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={siteConfig.instagramHandle}
                aria-label="Follow Silver Star Interior on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d7b57d]/45 bg-white/[0.04] transition-transform duration-200 hover:scale-110 hover:border-[#d7b57d]"
              >
                <InstagramIcon className="h-6 w-6 rounded-full" />
              </a>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d7b57d]">
              {t.footer.exploreHeading}
            </h3>
            <div
              className={cn(
                "mt-2.5 h-[1px] w-full",
                isRTL
                  ? "bg-gradient-to-l from-[#d7b57d]/35 to-transparent"
                  : "bg-gradient-to-r from-[#d7b57d]/35 to-transparent"
              )}
            />
            <ul className="mt-5 space-y-3 text-sm text-[#f8f5ef]/80">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#d7b57d]"
                  >
                    {t.nav[item.href] ?? item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Services (2-column grid) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d7b57d]">
              {footerExtra.servicesHeading}
            </h3>
            <div
              className={cn(
                "mt-2.5 h-[1px] w-full",
                isRTL
                  ? "bg-gradient-to-l from-[#d7b57d]/35 to-transparent"
                  : "bg-gradient-to-r from-[#d7b57d]/35 to-transparent"
              )}
            />
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#f8f5ef]/80">
              {services.map((service) => {
                const loc = getLocalizedService(service, lang);
                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#d7b57d]"
                  >
                    {loc.title}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Col 4: Contact & Visit + Book Free Visit Card */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d7b57d]">
              {footerExtra.contactHeading}
            </h3>
            <div
              className={cn(
                "mt-2.5 h-[1px] w-full",
                isRTL
                  ? "bg-gradient-to-l from-[#d7b57d]/35 to-transparent"
                  : "bg-gradient-to-r from-[#d7b57d]/35 to-transparent"
              )}
            />

            <ul className="mt-5 space-y-3 text-sm text-[#f8f5ef]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d7b57d]" />
                <span>{t.location}</span>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 font-bold text-[#fffdf9] transition-colors hover:text-[#d7b57d]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#d7b57d]" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.secondaryPhoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#d7b57d]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#d7b57d]" />
                  <span>{siteConfig.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#d7b57d]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#d7b57d]" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>

            {/* Book Free Visit Luxury Card */}
            <div className="mt-6 rounded-2xl border border-[#d7b57d]/25 bg-[#241c14]/85 p-5 shadow-lg shadow-black/25">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#d7b57d]">
                {footerExtra.bookCardTitle}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#f8f5ef]/75">
                {footerExtra.bookCardDesc}
              </p>
              <button
                type="button"
                onClick={() => openModal()}
                className="relative mt-4 inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#d7b57d] px-4 py-2 text-xs font-semibold text-[#18120c] shadow-sm transition-colors hover:bg-[#e5c795]"
              >
                <AnimateShine tone="light" />
                <span className="relative z-10">{footerExtra.bookCardCta}</span>
                {isRTL ? (
                  <ArrowLeft className="relative z-10 h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="relative z-10 h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Giant Watermark Band */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="mx-auto h-[1px] w-full max-w-7xl bg-gradient-to-r from-transparent via-[#d7b57d]/30 to-transparent"
        />

        <Container className="flex flex-col items-center justify-center pb-3 pt-5 sm:pb-4 sm:pt-6">
          <p className="mb-3 text-center text-xs font-medium text-[#f8f5ef]/80 sm:mb-4 sm:text-[13px]">
            &copy; {currentYear} {t.brandName}. {t.footer.rights} &nbsp;|&nbsp;{" "}
            {footerExtra.bottomTagline}
          </p>

          <p
            aria-hidden="true"
            style={{
              fontFamily: isRTL
                ? undefined
                : "var(--font-cormorant), Georgia, serif",
            }}
            className="footer-wordmark-shine pointer-events-none select-none whitespace-nowrap text-[clamp(2rem,7.5vw,7.6rem)] font-semibold uppercase leading-none tracking-[-0.04em]"
          >
            {t.brandName}
          </p>
        </Container>
      </div>
    </footer>
  );
}
