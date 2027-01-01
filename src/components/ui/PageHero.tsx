"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { uiText } from "@/data/translations";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: Breadcrumb[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeroProps) {
  const { lang, isRTL } = useLanguage();
  const t = uiText[lang];

  return (
    <section className="relative overflow-hidden bg-dark pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
      />

      <Container className="relative">
        <FadeIn>
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-white/60"
            >
              <Link href="/" className="transition-colors hover:text-brand-light">
                {t.home}
              </Link>
              {breadcrumbs.map((crumb) => (
                <span key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight className={isRTL ? "h-3.5 w-3.5 rotate-180" : "h-3.5 w-3.5"} />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-brand-light"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-brand-light">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/15 px-3.5 py-1 text-xs font-semibold tracking-[0.1em] text-brand-light">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {eyebrow}
          </span>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
