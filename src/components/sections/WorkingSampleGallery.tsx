"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import {
  workingSampleCategories,
  workingSamples,
  type WorkingSample,
} from "@/data/workingSamples";
import { getWhatsAppUrl } from "@/data/site";
import { translateCategory, uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

export function WorkingSampleGallery() {
  const { lang } = useLanguage();
  const t = uiText[lang].workingSamples;
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredSamples =
    activeCategory === "All"
      ? workingSamples
      : workingSamples.filter((item) => item.category === activeCategory);

  const selectedSample: WorkingSample | null =
    selectedIndex !== null ? filteredSamples[selectedIndex] ?? null : null;

  function handlePrev() {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredSamples.length) % filteredSamples.length
    );
  }

  function handleNext() {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredSamples.length);
  }

  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {workingSampleCategories.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? workingSamples.length
                : workingSamples.filter((item) => item.category === category)
                    .length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                  isActive
                    ? "bg-primary text-[#fffdf9] shadow-xs"
                    : "border border-border bg-surface text-muted hover:border-brand hover:text-primary"
                )}
              >
                <span>{translateCategory(category, lang)}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    isActive
                      ? "bg-white/15 text-brand-light"
                      : "bg-background text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSamples.map((sample, index) => (
              <motion.article
                key={sample.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-brand"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-surface-sand text-start"
                >
                  <Image
                    src={sample.image}
                    alt={sample.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/60 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

                  <span className="absolute start-3 top-3 rounded-full bg-surface/95 px-2.5 py-1 text-[10px] font-semibold text-primary backdrop-blur-sm">
                    {translateCategory(sample.category, lang)}
                  </span>

                  <span className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-primary opacity-0 transition-all duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-primary">
                    {lang === "ar" ? sample.titleAr : sample.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted">
                    {lang === "ar" ? sample.captionAr : sample.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <AnimatePresence>
        {selectedSample && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#16110c]/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-primary text-[#fffaf4] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close preview"
                className="absolute end-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#16110c]">
                <Image
                  src={selectedSample.image}
                  alt={selectedSample.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />

                {filteredSamples.length > 1 && (
                  <div dir="ltr">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <span className="inline-block rounded-full bg-highlight/20 px-2.5 py-0.5 text-[10px] font-semibold text-highlight">
                    {translateCategory(selectedSample.category, lang)}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#fffaf4]">
                    {lang === "ar"
                      ? selectedSample.titleAr
                      : selectedSample.title}
                  </h3>
                  <p className="mt-1 text-xs text-brand-light/80 sm:text-sm">
                    {lang === "ar"
                      ? selectedSample.captionAr
                      : selectedSample.caption}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    lang === "ar"
                      ? `مرحباً! شاهدت نموذج العمل "${selectedSample.title}" (${translateCategory(selectedSample.category, "ar")}) وأرغب بعرض سعر لعمل مشابه.`
                      : `Hello! I saw your working sample "${selectedSample.title}" (${selectedSample.category}) and would like a quote for similar work.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-highlight-bright"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.requestSimilar}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
