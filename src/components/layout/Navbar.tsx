"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const { openModal } = useFreeVisitModal();
  const { lang, isRTL, setLang } = useLanguage();
  const t = uiText[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-500 ease-out",
        isScrolled
          ? "border-[#d7b57d]/30 bg-[#2b2218]/95 shadow-xl shadow-black/25"
          : "border-[#d7b57d]/20 bg-[#1e1812]/92 shadow-md shadow-black/15"
      )}
    >
      <Container className="flex h-[78px] items-center justify-between gap-4">
        {/* Brand Lockup with Custom Gold Star Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <Image
              src="/logo/Gemini_Generated_Image_dca4e560f5e45ef7.png"
              alt={t.brandName}
              fill
              sizes="44px"
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-none">
            <span className="block text-[15px] font-semibold uppercase tracking-[0.04em] text-[#fffaf4] sm:text-[17px]">
              {t.brandName}
            </span>
            <span className="mt-1 block text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#d7b57d]/85">
              {t.brandSub}
            </span>
          </div>
        </Link>

        {/* Center Single-Row Navigation */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const label = t.nav[item.href] ?? item.label;

            if (item.href === "/services") {
              return (
                <div
                  key={item.href}
                  className="relative py-2"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center gap-1 py-1 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "text-[#d7b57d]"
                        : "text-[#f8f5ef]/85 hover:text-[#d7b57d]"
                    )}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                    />
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#d7b57d]" />
                    )}
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
                      >
                        <div className="grid grid-cols-2 gap-1 rounded-2xl border border-[#d7b57d]/25 bg-[#211a13]/98 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
                          {services.map((service) => {
                            const loc = getLocalizedService(service, lang);
                            return (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/5"
                              >
                                <p className="text-[13.5px] font-semibold text-[#fffaf4]">
                                  {loc.title}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-xs text-[#e8dac9]/65">
                                  {loc.shortDescription}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[13.5px] font-medium transition-colors",
                  isActive
                    ? "text-[#d7b57d]"
                    : "text-[#f8f5ef]/85 hover:text-[#d7b57d]"
                )}
              >
                {label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#d7b57d]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: AR | EN Toggle + Outlined Glass WhatsApp + Gold Book Free Visit */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            dir="ltr"
            role="group"
            aria-label="Language switcher"
            className="inline-flex shrink-0 items-center rounded-full border border-[#d7b57d]/30 bg-black/25 p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang("ar")}
              className={cn(
                "cursor-pointer rounded-full px-2.5 py-1 transition-colors",
                lang === "ar"
                  ? "bg-[#d7b57d] text-[#1c1610]"
                  : "text-[#f8f5ef]/75 hover:text-white"
              )}
            >
              AR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "cursor-pointer rounded-full px-2.5 py-1 transition-colors",
                lang === "en"
                  ? "bg-[#d7b57d] text-[#1c1610]"
                  : "text-[#f8f5ef]/75 hover:text-white"
              )}
            >
              EN
            </button>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#fffaf4] transition-colors hover:border-[#d7b57d]/60 hover:bg-white/10 lg:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-brand" />
            <span>{t.whatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => openModal()}
            className="hidden cursor-pointer items-center gap-1.5 rounded-xl bg-[#d7b57d] px-4 py-2.5 text-xs font-semibold text-[#1c1610] shadow-sm transition-colors hover:bg-[#e5c795] lg:inline-flex"
          >
            <span>{t.bookFreeVisit}</span>
            {isRTL ? (
              <ArrowLeft className="h-3.5 w-3.5" />
            ) : (
              <ArrowRight className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d7b57d]/30 text-[#fffaf4] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#d7b57d]/20 bg-[#1e1812] lg:hidden"
          >
            <Container className="py-5">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-white/10 text-[#d7b57d]"
                          : "text-[#f8f5ef]/85 hover:bg-white/5"
                      )}
                    >
                      {t.nav[item.href] ?? item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#d7b57d] py-2.5 text-xs font-semibold text-[#1c1610]"
                >
                  <span>{t.bookFreeVisit}</span>
                  {isRTL ? (
                    <ArrowLeft className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 py-2.5 text-xs font-semibold text-[#fffaf4]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#d7b57d]" />
                    <span>{t.callNow}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand py-2.5 text-xs font-semibold text-primary"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.whatsapp}</span>
                  </a>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
