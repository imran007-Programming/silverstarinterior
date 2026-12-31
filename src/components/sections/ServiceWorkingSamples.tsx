"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { workingSamples } from "@/data/workingSamples";
import { getWhatsAppUrl } from "@/data/site";

interface ServiceWorkingSamplesProps {
  category: string;
}

export function ServiceWorkingSamples({ category }: ServiceWorkingSamplesProps) {
  const samples = workingSamples.filter((item) => item.category === category);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (samples.length === 0) return null;

  const selectedSample =
    selectedIndex !== null ? samples[selectedIndex] ?? null : null;

  function handlePrev() {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + samples.length) % samples.length);
  }

  function handleNext() {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % samples.length);
  }

  return (
    <section className="border-t border-border bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Real Project Photos
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-primary sm:text-4xl">
              {category} Working Samples
            </h2>
          </div>
          <EditorialLink href="/working-sample">
            All Working Samples
          </EditorialLink>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {samples.map((sample, index) => (
            <article
              key={sample.id}
              className="group overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:border-brand"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-surface-sand text-left"
              >
                <Image
                  src={sample.image}
                  alt={sample.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="p-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-primary">
                  {sample.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {sample.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>

      {/* Lightbox Modal */}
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
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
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

                {samples.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#fffaf4]">
                    {selectedSample.title}
                  </h3>
                  <p className="mt-1 text-xs text-brand-light/80 sm:text-sm">
                    {selectedSample.caption}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hello! I saw your working sample "${selectedSample.title}" (${selectedSample.category}) and would like a quote for similar work.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1fb857]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Request Similar</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
