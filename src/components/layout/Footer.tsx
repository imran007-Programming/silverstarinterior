"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";

export function Footer() {
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <footer className="bg-primary text-[#f8f5ef]">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Col 1: Brand & WhatsApp */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0">
                <Image
                  src="/logo/Gemini_Generated_Image_dca4e560f5e45ef7.png"
                  alt={t.brandName}
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <div>
                <span className="block text-xl font-semibold tracking-[-0.02em] text-[#fffaf4]">
                  {t.brandName}
                </span>
                <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-brand-light/75">
                  {t.brandSub}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#f8f5ef]/75">
              {t.footer.description}
            </p>

            <div className="mt-6">
              <EditorialLink href={getWhatsAppUrl()} external theme="dark">
                {t.footer.talkWhatsapp}
              </EditorialLink>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-light/80">
              {t.footer.exploreHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#f8f5ef]/80">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-highlight"
                  >
                    {t.nav[item.href] ?? item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-light/80">
              {t.footer.servicesContactHeading}
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#f8f5ef]/75">
              {services.map((service) => {
                const loc = getLocalizedService(service, lang);
                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-highlight"
                  >
                    {loc.title}
                  </Link>
                );
              })}
            </div>

            <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-[#f8f5ef]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{t.location}</span>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-highlight"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.secondaryPhoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-highlight"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand" />
                  <span>{siteConfig.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-highlight"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#f8f5ef]/55 sm:flex-row">
          <p>
            &copy; 2026 {t.brandName}. {t.footer.rights}
          </p>
          <p>{t.workingHours}</p>
        </div>
      </Container>
    </footer>
  );
}
