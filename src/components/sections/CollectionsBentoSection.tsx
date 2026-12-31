"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { services } from "@/data/services";
import { getLocalizedService, uiText } from "@/data/translations";
import type { Service } from "@/types/service";
import { cn } from "@/lib/cn";

function ServiceBentoCard({
  service,
  featured = false,
  className,
}: {
  service: Service;
  featured?: boolean;
  className?: string;
}) {
  const { lang } = useLanguage();
  const loc = getLocalizedService(service, lang);
  const t = uiText[lang].exploreService;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl bg-surface-sand",
        featured
          ? "min-h-[380px] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[540px]"
          : "min-h-[255px] lg:min-h-[260px]",
        className
      )}
    >
      <Image
        src={service.image}
        alt={loc.title}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 34vw"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/90 via-[#21180f]/25 to-transparent" />

      {featured && (
        <span className="absolute start-5 top-5 rounded-full bg-highlight px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-primary">
          {t.featuredBadge}
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[#fffaf4] sm:p-6">
        <div>
          <h3
            className={cn(
              "font-semibold leading-snug tracking-[-0.01em]",
              featured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            )}
          >
            {loc.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-brand-light/90 sm:text-sm">
            {loc.turnaround} &bull; {t.freeSiteVisitTag}
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-colors group-hover:border-highlight group-hover:bg-highlight group-hover:text-primary">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function CollectionsBentoSection() {
  const { lang, isRTL } = useLanguage();
  const t = uiText[lang].exploreService;

  const topLeft =
    services.find((s) => s.slug === "waterproof-floor-spc") ?? services[0];
  const bottomLeft =
    services.find((s) => s.slug === "floor-carpet") ?? services[1];
  const centerFeatured =
    services.find((s) => s.slug === "arabic-majlis-sofa") ?? services[3];
  const topRight =
    services.find((s) => s.slug === "curtains") ?? services[2];
  const bottomRight =
    services.find((s) => s.slug === "new-modern-sofa") ?? services[4];

  return (
    <section id="services" className="bg-background py-16 sm:py-24">
      <Container>
        <FadeIn className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-5xl">
              {t.title}
            </h2>
          </div>
          <EditorialLink href="/services">{t.viewAllLink}</EditorialLink>
        </FadeIn>

        <FadeIn className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          <ServiceBentoCard
            service={topLeft}
            className="lg:col-start-1 lg:row-start-1"
          />
          <ServiceBentoCard service={centerFeatured} featured />
          <ServiceBentoCard
            service={topRight}
            className="lg:col-start-3 lg:row-start-1"
          />
          <ServiceBentoCard
            service={bottomLeft}
            className="lg:col-start-1 lg:row-start-2"
          />
          <ServiceBentoCard
            service={bottomRight}
            className="lg:col-start-3 lg:row-start-2"
          />
        </FadeIn>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-[10px] bg-primary px-7 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#fffdf9] transition-colors hover:bg-primary-hover"
          >
            <span>{t.viewAllBtn}</span>
            {isRTL ? (
              <ArrowLeft className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
          </Link>
        </div>
      </Container>
    </section>
  );
}
