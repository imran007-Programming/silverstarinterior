"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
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
  const { lang, setLang } = useLanguage();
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
          ? "border-[#cbb79b]/70 bg-[#ede4d8]/95 shadow-md shadow-[#2b2118]/10"
          : "border-border bg-surface/95 shadow-xs"
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand/40 bg-primary text-sm font-semibold tracking-tight text-brand-light transition-colors group-hover:bg-primary-hover">
            SS
          </span>
          <div className="leading-none">
            <span className="block text-[17px] font-semibold tracking-[-0.02em] text-primary">
              {t.brandName}
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-secondary">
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
                        ? "text-brand-dark"
                        : "text-foreground/85 hover:text-brand-dark"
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
                      <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-brand" />
                    )}
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-3"
                      >
                        <div className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-surface p-3 shadow-lg shadow-primary/10">
                          {services.map((service) => {
                            const loc = getLocalizedService(service, lang);
                            return (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="rounded-xl px-3.5 py-2.5 transition-colors hover:bg-background"
                              >
                                <p className="text-[13.5px] font-semibold text-primary">
                                  {loc.title}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-xs text-muted">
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
                    ? "text-brand-dark"
                    : "text-foreground/85 hover:text-brand-dark"
                )}
              >
                {label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] bg-brand" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: AR | EN Toggle + WhatsApp + Free Visit */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* AR | EN Language Switcher Pill in Navbar */}
          <div
            dir="ltr"
            role="group"
            aria-label="Language switcher"
            className={cn(
              "inline-flex shrink-0 items-center rounded-full border p-0.5 text-[11px] font-semibold transition-colors duration-500",
              isScrolled
                ? "border-primary/25 bg-surface/80"
                : "border-border bg-background"
            )}
          >
            <button
              type="button"
              onClick={() => setLang("ar")}
              className={cn(
                "cursor-pointer rounded-full px-2.5 py-1 transition-colors",
                lang === "ar"
                  ? "bg-primary text-[#fffdf9]"
                  : "text-primary/70 hover:text-primary"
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
                  ? "bg-primary text-[#fffdf9]"
                  : "text-primary/70 hover:text-primary"
              )}
            >
              EN
            </button>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-primary/25 bg-surface/70 px-3.5 py-2 text-xs font-semibold tracking-[0.04em] text-primary transition-colors hover:border-primary hover:bg-surface lg:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
            <span>{t.whatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => openModal()}
            className="hidden cursor-pointer items-center gap-1.5 rounded-[10px] bg-primary px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#fffdf9] transition-colors hover:bg-primary-hover lg:inline-flex"
          >
            <span>{t.freeVisit}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 text-primary lg:hidden"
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
            className="overflow-hidden border-t border-border bg-surface lg:hidden"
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
                          ? "bg-background text-brand-dark"
                          : "text-primary hover:bg-background"
                      )}
                    >
                      {t.nav[item.href] ?? item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-5 space-y-2.5 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal();
                  }}
                  className="inline-flex w-full items-center justify-center rounded-[10px] bg-primary py-2.5 text-xs font-semibold text-[#fffdf9]"
                >
                  {t.bookFreeVisit}
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-primary py-2.5 text-xs font-semibold text-primary"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{t.callNow}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-xs font-semibold text-white"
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
