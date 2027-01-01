"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { projectCategories, projects } from "@/data/projects";
import { translateCategory, uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

interface PortfolioSectionProps {
  showFilter?: boolean;
  limit?: number;
  showViewAll?: boolean;
  variant?: "light" | "muted";
}

export function PortfolioSection({
  showFilter = true,
  limit,
  showViewAll = false,
  variant = "light",
}: PortfolioSectionProps) {
  const { lang } = useLanguage();
  const t = uiText[lang].portfolio;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    showFilter && activeCategory !== "All"
      ? projects.filter((project) => project.category === activeCategory)
      : projects;

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <Section id="portfolio" variant={variant}>
      <Container>
        <FadeIn className="mb-10 lg:mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark">
            {t.eyebrow}
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-5xl">
              <AccentTitle text={t.title} />
            </h2>
            {showViewAll && (
              <div className="shrink-0">
                <EditorialLink href="/portfolio">{t.viewFull}</EditorialLink>
              </div>
            )}
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t.description}
          </p>
        </FadeIn>

        {showFilter && (
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    isActive
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-white text-muted hover:border-brand hover:text-foreground"
                  )}
                >
                  {translateCategory(category, lang)}
                </button>
              );
            })}
          </div>
        )}

        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((project) => (
              <ProjectCard
                key={project.id}
                project={{
                  ...project,
                  title: lang === "ar" ? project.titleAr : project.title,
                  location:
                    lang === "ar" ? project.locationAr : project.location,
                  summary: lang === "ar" ? project.summaryAr : project.summary,
                  category: translateCategory(project.category, lang),
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </Section>
  );
}
