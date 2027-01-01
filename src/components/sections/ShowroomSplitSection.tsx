"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { siteConfig } from "@/data/site";
import { uiText } from "@/data/translations";

export function ShowroomSplitSection() {
  const { openModal } = useFreeVisitModal();
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="relative pb-10 pe-6 sm:pb-12 sm:pe-10">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-surface-sand">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
                  alt={t.showroom.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute bottom-0 end-0 w-[46%] overflow-hidden rounded-xl border-[6px] border-background bg-surface-sand shadow-md">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80"
                    alt={t.showroom.eyebrow}
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-[11px] font-semibold tracking-[0.12em] text-muted">
              {t.showroom.caption}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
              {t.showroom.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-primary sm:text-5xl lg:text-[52px]">
              <AccentTitle text={t.showroom.title} />
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              {t.showroom.description}
            </p>

            <div className="mt-7 flex items-start gap-2.5 text-sm text-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="font-medium text-primary">{t.location}</p>
                <p className="text-xs text-muted">{t.showroom.coverageSub}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => openModal()}
                className="relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-[11px] bg-primary px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#fffdf9] transition-colors hover:bg-primary-hover"
              >
                <AnimateShine tone="gold" />
                <span className="relative z-10">{t.showroom.cta}</span>
                <ArrowUpRight className="relative z-10 h-4 w-4" />
              </button>

              <a
                href={siteConfig.phoneHref}
                dir="ltr"
                className="border-b border-primary/40 pb-1 text-sm font-bold text-primary transition-colors hover:border-brand hover:text-secondary"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
