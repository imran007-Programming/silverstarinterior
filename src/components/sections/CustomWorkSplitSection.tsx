"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { uiText } from "@/data/translations";

export function CustomWorkSplitSection() {
  const { lang } = useLanguage();
  const t = uiText[lang].customWork;

  return (
    <section className="border-y border-border bg-surface-neutral py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-primary sm:text-[34px] sm:leading-[1.2]">
              <AccentTitle text={t.title} />
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              {t.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-highlight-bright"
              >
                {t.cta}
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface-sand">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                alt={t.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
