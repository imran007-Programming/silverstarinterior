"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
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

      <Container className="pb-10 pt-12 sm:pb-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-10 lg:grid-cols-12">
          {/* Col 1: Brand Lockup + Social Icons */}
          <div className="min-w-0 lg:col-span-3">
            <Link href="/" className="group inline-block">
              <div className="relative h-14 w-14 transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
                <Image
                  src="/logo/favicon.png"
                  alt={t.brandName}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <span className="mt-2.5 block font-serif text-lg font-semibold leading-snug tracking-[-0.02em] text-[#fffaf4] sm:mt-3 sm:text-2xl">
                {t.brandName}
              </span>
              <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.14em] text-[#d7b57d]/80 sm:text-[10px] sm:tracking-[0.2em]">
                {t.brandSub}
              </span>
            </Link>

            <p className="mt-3 max-w-xs text-[11.5px] leading-relaxed text-[#f8f5ef]/70 sm:mt-4 sm:text-xs">
              {t.footer.description}
            </p>

            <div className="mt-5 flex items-center gap-2.5 sm:mt-6">
              {/* Full-Rounded Green WhatsApp Icon */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                title={t.footer.talkWhatsapp}
                aria-label="Talk to Silver Star Interior on WhatsApp"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition-transform duration-200 hover:scale-110"
              >
                <WhatsAppGlyph className="h-3.5 w-3.5" />
              </a>

              {/* Instagram PNG Logo */}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={siteConfig.instagramHandle}
                aria-label="Follow Silver Star Interior on Instagram"
                className="inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full transition-transform duration-200 hover:scale-110"
              >
                <Image
                  src="/logo/instagram.png"
                  alt="Instagram"
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-full object-cover"
                />
              </a>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="min-w-0 lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d7b57d] sm:text-xs">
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
            <ul className="mt-4 space-y-2.5 text-xs text-[#f8f5ef]/80 sm:mt-5 sm:space-y-3 sm:text-sm">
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

          {/* Col 3: Our Services */}
          <div className="min-w-0 lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d7b57d] sm:text-xs">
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
            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-xs text-[#f8f5ef]/80 sm:mt-5 sm:grid-cols-2 sm:gap-y-3 sm:text-sm">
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
          <div className="min-w-0 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d7b57d] sm:text-xs">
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

            <ul className="mt-4 space-y-2.5 text-xs text-[#f8f5ef]/80 sm:mt-5 sm:space-y-3 sm:text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d7b57d] sm:h-4 sm:w-4" />
                <span>{t.location}</span>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-bold text-[#fffdf9] transition-colors hover:text-[#d7b57d]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#d7b57d] sm:h-4 sm:w-4" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.secondaryPhoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#d7b57d]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#d7b57d] sm:h-4 sm:w-4" />
                  <span>{siteConfig.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="inline-flex items-start gap-2 break-all text-[11px] transition-colors hover:text-[#d7b57d] sm:items-center sm:text-sm"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d7b57d] sm:mt-0 sm:h-4 sm:w-4" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>

            {/* Book Free Visit Luxury Card */}
            <div className="mt-5 rounded-2xl border border-[#d7b57d]/25 bg-[#241c14]/85 p-3.5 shadow-lg shadow-black/25 sm:mt-6 sm:p-5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#d7b57d] sm:text-xs sm:tracking-[0.12em]">
                {footerExtra.bookCardTitle}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#f8f5ef]/75 sm:mt-1.5 sm:text-xs">
                {footerExtra.bookCardDesc}
              </p>
              <button
                type="button"
                onClick={() => openModal()}
                className="relative mt-3 inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-[#d7b57d] px-3 py-1.5 text-[11px] font-semibold text-[#18120c] shadow-sm transition-colors hover:bg-[#e5c795] sm:mt-4 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs"
              >
                <AnimateShine tone="light" />
                <span className="relative z-10">{footerExtra.bookCardCta}</span>
                {isRTL ? (
                  <ArrowLeft className="relative z-10 h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                ) : (
                  <ArrowRight className="relative z-10 h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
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
