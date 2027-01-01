"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ZoomableLightboxModal } from "@/components/modals/ZoomableLightboxModal";
import { Container } from "@/components/ui/Container";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { workingSamples } from "@/data/workingSamples";
import { getWhatsAppUrl } from "@/data/site";
import { translateCategory, uiText } from "@/data/translations";

interface ServiceWorkingSamplesProps {
  category: string;
}

export function ServiceWorkingSamples({ category }: ServiceWorkingSamplesProps) {
  const { lang } = useLanguage();
  const t = uiText[lang].workingSamples;
  const localizedCat = translateCategory(category, lang);
  const samples = workingSamples.filter((item) => item.category === category);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (samples.length === 0) return null;

  const selectedSample =
    selectedIndex !== null ? samples[selectedIndex] ?? null : null;

  return (
    <section className="border-t border-border bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
              {t.sectionEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
              {lang === "ar"
                ? `${t.sectionTitleSuffix} ${localizedCat}`
                : `${localizedCat} ${t.sectionTitleSuffix}`}
            </h2>
          </div>
          <EditorialLink href="/working-sample">{t.allSamplesLink}</EditorialLink>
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
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-surface-sand text-start"
              >
                <Image
                  src={sample.image}
                  alt={sample.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="p-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-primary">
                  {lang === "ar" ? sample.titleAr : sample.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {lang === "ar" ? sample.captionAr : sample.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <ZoomableLightboxModal
        images={samples.map((item) => ({
          src: item.image,
          alt: lang === "ar" ? item.titleAr : item.title,
        }))}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onChangeIndex={setSelectedIndex}
        footer={
          selectedSample ? (
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h3 className="text-lg font-semibold text-[#fffaf4]">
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
                    ? `مرحباً! شاهدت نموذج العمل "${selectedSample.title}" (${localizedCat}) وأرغب بعرض سعر لعمل مشابه.`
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
          ) : null
        }
      />
    </section>
  );
}
