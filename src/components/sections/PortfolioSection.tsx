"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projectCategories, projects } from "@/data/projects";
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
          eyebrow="Recent Projects"
          title="Crafted Spaces Across Villas & Offices"
          description="Browse a selection of our recent upholstery, curtain, media wall, wallpaper, painting, and flooring installations."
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
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    isActive
                      ? "bg-dark text-white shadow-sm"
                      : "border border-border bg-white text-muted hover:border-brand hover:text-foreground"
                  )}
                >
                  {category}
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
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {showViewAll && (
          <div className="mt-12 text-center">
            <Button href="/portfolio" variant="outline" size="lg">
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
