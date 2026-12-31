"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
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
  const { lang, isRTL } = useLanguage();
  const t = uiText[lang].portfolio;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <Section id="portfolio" variant={variant}>
      <Container>
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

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

        {showViewAll && (
          <div className="mt-12 text-center">
            <Button href="/portfolio" variant="outline" size="lg">
              <span>{t.viewFull}</span>
              {isRTL ? (
                <ArrowLeft className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
