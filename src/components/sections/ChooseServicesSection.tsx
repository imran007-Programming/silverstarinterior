"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { getWhatsAppUrl, whyChooseUs } from "@/data/site";
import { uiText } from "@/data/translations";

export function ChooseServicesSection() {
  const { lang, isRTL } = useLanguage();
  const t = uiText[lang].chooseUs;

  return (
    <section className="border-b border-border bg-surface py-16 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-primary sm:text-[34px]">
            <AccentTitle text={t.title} />
          </h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">{t.subtitle}</p>
        </div>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, idx) => {
            const isWhatsApp = idx % 2 === 1;
            const Chevron = isRTL ? ChevronLeft : ChevronRight;
            return (
              <StaggerItem key={idx} className="h-full">
                <div className="flex h-full flex-col items-center rounded-[12px] border border-border bg-surface p-6 text-center transition-colors hover:border-brand">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-faq text-secondary">
                    <DynamicIcon
                      name={whyChooseUs[idx]?.icon ?? "Award"}
                      className="h-6 w-6 stroke-[1.6]"
                    />
                  </div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-6">
                    {isWhatsApp ? (
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-[#fffdf9]"
                      >
                        <span>{t.callWhatsapp}</span>
                        <Chevron className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-[#fffdf9]"
                      >
                        <span>{t.learnMore}</span>
                        <Chevron className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
