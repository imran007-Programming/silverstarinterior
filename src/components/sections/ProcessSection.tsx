"use client";

import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { getWhatsAppUrl, processSteps } from "@/data/site";
import { uiText } from "@/data/translations";

export function ProcessSection() {
  const { lang } = useLanguage();
  const t = uiText[lang].process;

  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-primary sm:text-5xl lg:text-[54px]">
              <AccentTitle text={t.title} />
            </h2>
          </div>
          <EditorialLink href={getWhatsAppUrl()} external>
            {t.askTeam}
          </EditorialLink>
        </div>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((item, idx) => (
            <StaggerItem key={item.step}>
              <div className="border-t border-border pt-6">
                <div className="mb-5 flex items-center justify-between text-primary">
                  <DynamicIcon
                    name={processSteps[idx]?.icon ?? "CheckCircle2"}
                    className="h-6 w-6 stroke-[1.5]"
                  />
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-primary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
