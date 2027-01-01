"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Phone,
} from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

function QatarFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className={cn("h-4 w-5.5 shrink-0 rounded-[3px] shadow-xs", className)}
    >
      <rect width="28" height="20" fill="#8A1538" />
      <polygon
        fill="#FFFFFF"
        points="0,0 8.5,0 11,1.11 8.5,2.22 11,3.33 8.5,4.44 11,5.56 8.5,6.67 11,7.78 8.5,8.89 11,10 8.5,11.11 11,12.22 8.5,13.33 11,14.44 8.5,15.56 11,16.67 8.5,17.78 11,18.89 8.5,20 0,20"
      />
    </svg>
  );
}

function UsaFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className={cn("h-4 w-5.5 shrink-0 rounded-[3px] shadow-xs", className)}
    >
      <rect width="28" height="20" fill="#B22234" />
      <rect y="2" width="28" height="2" fill="#FFFFFF" />
      <rect y="6" width="28" height="2" fill="#FFFFFF" />
      <rect y="10" width="28" height="2" fill="#FFFFFF" />
      <rect y="14" width="28" height="2" fill="#FFFFFF" />
      <rect y="18" width="28" height="2" fill="#FFFFFF" />
      <rect width="12.5" height="10.8" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2.3" cy="2.2" r="0.65" />
        <circle cx="5.1" cy="2.2" r="0.65" />
        <circle cx="7.9" cy="2.2" r="0.65" />
        <circle cx="10.6" cy="2.2" r="0.65" />
        <circle cx="3.7" cy="4.4" r="0.65" />
        <circle cx="6.5" cy="4.4" r="0.65" />
        <circle cx="9.3" cy="4.4" r="0.65" />
        <circle cx="2.3" cy="6.6" r="0.65" />
        <circle cx="5.1" cy="6.6" r="0.65" />
        <circle cx="7.9" cy="6.6" r="0.65" />
        <circle cx="10.6" cy="6.6" r="0.65" />
        <circle cx="3.7" cy="8.8" r="0.65" />
        <circle cx="6.5" cy="8.8" r="0.65" />
        <circle cx="9.3" cy="8.8" r="0.65" />
      </g>
    </svg>
  );
}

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
        "pointer-events-none sticky top-0 z-50 -mb-[66px] h-[66px] transition-all duration-500 ease-out sm:-mb-[78px] sm:h-[78px]",
        isScrolled ? "px-2.5 pt-2 sm:px-6 sm:pt-3" : "px-0 pt-0"
      )}
    >
      <div
        className={cn(
          "pointer-events-auto mx-auto backdrop-blur-xl transition-all duration-500 ease-out",
          isScrolled
            ? "max-w-7xl rounded-full border border-[#d7b57d]/40 bg-[#2b2218]/95 shadow-2xl shadow-black/35"
            : "max-w-full rounded-none border-b border-[#d7b57d]/20 bg-[#1e1812]/55"
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 transition-all duration-500 ease-out sm:gap-3 sm:px-6 lg:px-8",
            isScrolled ? "h-[56px] sm:h-[66px]" : "h-[66px] sm:h-[78px]"
          )}
        >
        {/* Brand Lockup with Custom Logo */}
        <Link href="/" className="group flex min-w-0 items-center gap-2 sm:shrink-0 sm:gap-3">
          <div className="relative h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 lg:h-12 lg:w-12">
            <Image
              src="/logo/Gemini_Generated_Image_dca4e560f5e45ef7.png"
              alt={t.brandName}
              fill
              sizes="(max-width: 640px) 32px, 48px"
              className="object-contain"
              priority
            />
          </div>
          <div className="min-w-0 leading-none">
            <span className="block truncate text-[11.5px] font-semibold uppercase tracking-[0.02em] text-[#fffaf4] sm:text-[15.5px] sm:tracking-[0.04em]">
              {t.brandName}
            </span>
            <span className="mt-0.5 block truncate text-[7.5px] font-medium uppercase tracking-[0.12em] text-[#d7b57d]/85 sm:mt-1 sm:text-[9px] sm:tracking-[0.18em]">
              {t.brandSub}
            </span>
          </div>
        </Link>

        {/* Center Single-Row Pill Navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex"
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
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                      isActive
                        ? "bg-[#d7b57d]/15 text-[#d7b57d]"
                        : "text-[#f8f5ef]/85 hover:bg-white/5 hover:text-[#d7b57d]"
                    )}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                    />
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
                        <div className="grid grid-cols-2 gap-1 rounded-3xl border border-[#d7b57d]/25 bg-[#211a13]/98 p-3 shadow-2xl shadow-black/45 backdrop-blur-xl">
                          {services.map((service) => {
                            const loc = getLocalizedService(service, lang);
                            return (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="rounded-2xl px-3.5 py-2.5 transition-colors hover:bg-white/5"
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
                  "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  isActive
                    ? "bg-[#d7b57d]/15 text-[#d7b57d]"
                    : "text-[#f8f5ef]/85 hover:bg-white/5 hover:text-[#d7b57d]"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Dual-Flag Pill Toggle + Gold Book Free Visit */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            dir="ltr"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            title={
              lang === "ar"
                ? "Switch to English (USA)"
                : "التبديل إلى العربية (قطر)"
            }
            aria-label={
              lang === "ar"
                ? "Switch language to English"
                : "Switch language to Arabic"
            }
            className="inline-flex shrink-0 cursor-pointer items-center rounded-full border border-[#d7b57d]/35 bg-black/30 p-0.5 text-[10px] font-semibold transition-colors hover:border-[#d7b57d]/70 sm:text-[11px]"
          >
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 transition-colors duration-200 sm:gap-1.5 sm:px-2.5 sm:py-1",
                lang === "ar"
                  ? "bg-[#d7b57d] text-[#1c1610]"
                  : "text-[#f8f5ef]/70"
              )}
            >
              <QatarFlag className="h-3 w-4 sm:h-3.5 sm:w-5" />
              <span>AR</span>
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 transition-colors duration-200 sm:gap-1.5 sm:px-2.5 sm:py-1",
                lang === "en"
                  ? "bg-[#d7b57d] text-[#1c1610]"
                  : "text-[#f8f5ef]/70"
              )}
            >
              <UsaFlag className="h-3 w-4 sm:h-3.5 sm:w-5" />
              <span>EN</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModal()}
            className={cn(
              "relative hidden cursor-pointer items-center gap-1.5 overflow-hidden bg-[#d7b57d] px-4 py-2 text-xs font-semibold text-[#1c1610] shadow-sm transition-all duration-500 hover:bg-[#e5c795] lg:inline-flex",
              isScrolled ? "rounded-full" : "rounded-xl"
            )}
          >
            <AnimateShine tone="light" />
            <span className="relative z-10">{t.bookFreeVisit}</span>
            {isRTL ? (
              <ArrowLeft className="relative z-10 h-3.5 w-3.5" />
            ) : (
              <ArrowRight className="relative z-10 h-3.5 w-3.5" />
            )}
          </button>

          {/* Animated Hamburger <-> Cross Mobile Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex h-8 w-8 shrink-0 cursor-pointer flex-col items-center justify-center gap-[4.5px] border border-[#d7b57d]/35 text-[#fffaf4] transition-all duration-500 hover:border-[#d7b57d] sm:h-10 sm:w-10 sm:gap-[5px] lg:hidden",
              isScrolled ? "rounded-full" : "rounded-xl"
            )}
          >
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: 45, y: 6, width: 16 }
                  : { rotate: 0, y: 0, width: 16 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.5px] rounded-full bg-[#fffaf4]"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="block h-[1.5px] w-[12px] rounded-full bg-[#d7b57d]"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: -45, y: -6, width: 16 }
                  : { rotate: 0, y: 0, width: 16 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="block h-[1.5px] rounded-full bg-[#fffaf4]"
            />
          </button>
        </div>
        </div>
      </div>

      {/* Top-to-Bottom Unfolding Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "pointer-events-auto mx-auto overflow-hidden border border-[#d7b57d]/25 bg-[#1e1812]/98 shadow-2xl shadow-black/45 backdrop-blur-xl lg:hidden",
              isScrolled
                ? "mt-2.5 max-w-7xl rounded-3xl"
                : "max-w-full rounded-none border-x-0 border-t-0"
            )}
          >
            <div className="px-5 pb-6 pt-3">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                {navItems.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.04 * idx,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "group flex items-center justify-between border-b border-[#d7b57d]/15 py-3.5 text-sm font-medium transition-colors",
                          isActive
                            ? "text-[#d7b57d]"
                            : "text-[#f8f5ef]/90 hover:text-[#d7b57d]"
                        )}
                      >
                        <span>{t.nav[item.href] ?? item.label}</span>
                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                            isActive
                              ? "text-[#d7b57d]"
                              : "text-[#d7b57d]/65 group-hover:text-[#d7b57d]"
                          )}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal();
                  }}
                  className="relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#d7b57d] py-3 text-xs font-semibold text-[#1c1610]"
                >
                  <AnimateShine tone="light" />
                  <span className="relative z-10">{t.bookFreeVisit}</span>
                  {isRTL ? (
                    <ArrowLeft className="relative z-10 h-3.5 w-3.5" />
                  ) : (
                    <ArrowRight className="relative z-10 h-3.5 w-3.5" />
                  )}
                </button>
                <a
                  href={siteConfig.phoneHref}
                  dir="ltr"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 py-2.5 text-xs font-bold text-[#fffaf4]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d7b57d]" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
