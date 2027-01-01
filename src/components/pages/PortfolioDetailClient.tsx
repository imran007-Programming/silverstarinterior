"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { ZoomableLightboxModal } from "@/components/modals/ZoomableLightboxModal";
import { CTABanner } from "@/components/sections/CTABanner";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects, type BilingualProject } from "@/data/projects";
import { getWhatsAppUrl } from "@/data/site";
import { translateCategory } from "@/data/translations";

export function PortfolioDetailClient({
  project,
}: {
  project: BilingualProject;
}) {
  const { lang, isRTL } = useLanguage();
  const { openModal } = useFreeVisitModal();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openLightbox = (index: number) => setLightboxIndex(index);

  const title = lang === "ar" ? project.titleAr : project.title;
  const location = lang === "ar" ? project.locationAr : project.location;
  const summary = lang === "ar" ? project.summaryAr : project.summary;
  const details = lang === "ar" ? project.detailsAr : project.details;
  const completionTime =
    lang === "ar" ? project.completionTimeAr : project.completionTime;
  const highlights = lang === "ar" ? project.highlightsAr : project.highlights;
  const categoryLabel = translateCategory(project.category, lang);

  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  const whatsappMsg =
    lang === "ar"
      ? `مرحباً! شاهدت مشروع "${project.titleAr}" في معرض أعمالكم وأرغب بحجز زيارة معاينة مجانية لمشروع مماثل.`
      : `Hello! I saw your "${project.title}" portfolio project and would like to book a free site visit for a similar setup.`;

  return (
    <>
      <PageHero
        eyebrow={`${categoryLabel} • ${location}`}
        title={title}
        description={summary}
        breadcrumbs={[
          {
            label: lang === "ar" ? "معرض الأعمال" : "Portfolio",
            href: "/portfolio",
          },
          { label: categoryLabel },
        ]}
      />

      <section className="bg-surface py-14 sm:py-20">
        <Container>
          {/* Back Link */}
          <FadeIn className="mb-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-brand-dark"
            >
              {isRTL ? (
                <ArrowRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowLeft className="h-3.5 w-3.5" />
              )}
              <span>
                {lang === "ar"
                  ? "العودة إلى معرض الأعمال"
                  : "Back to Full Portfolio"}
              </span>
            </Link>
          </FadeIn>

          {/* Main Project Showcase Grid */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Main Hero Image + Gallery */}
            <FadeIn className="space-y-6 lg:col-span-7">
              <button
                type="button"
                onClick={() => openLightbox(0)}
                aria-label={lang === "ar" ? "تكبير الصورة الرئيسية" : "Zoom main project photo"}
                className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-border bg-dark text-start shadow-lg"
              >
                <Image
                  src={project.image}
                  alt={title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#d7b57d]/50 bg-[#1e1812]/85 px-3.5 py-1.5 text-xs font-semibold text-[#fffaf4] shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                  <ZoomIn className="h-3.5 w-3.5 text-[#d7b57d]" />
                  <span>{lang === "ar" ? "تكبير الصورة" : "Click to Zoom"}</span>
                </span>
              </button>

              {/* Project Gallery */}
              {project.gallery.length > 0 && (
                <div>
                  <h2 className="mb-4 text-xl font-semibold text-primary sm:text-2xl">
                    <AccentTitle
                      text={
                        lang === "ar"
                          ? "صور إضافية من أعمالنا المماثلة"
                          : "More Photos From Similar Work"
                      }
                    />
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {project.gallery.map((imgSrc, idx) => (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() => openLightbox(idx + 1)}
                        aria-label={`${title} — ${idx + 1}`}
                        className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-dark"
                      >
                        <Image
                          src={imgSrc}
                          alt={`${title} — ${idx + 1}`}
                          fill
                          sizes="(max-width: 640px) 100vw, 22vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-dark/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d7b57d]/60 bg-[#1e1812]/85 text-[#d7b57d] shadow-md backdrop-blur-sm">
                            <ZoomIn className="h-4 w-4" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </FadeIn>

            {/* Right: Project Overview, Specs & CTA Card */}
            <FadeIn delay={0.08} className="space-y-6 lg:col-span-5">
              {/* Quick Spec Badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-border bg-white p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-secondary">
                    <MapPin className="h-3.5 w-3.5 text-brand-dark" />
                    <span>{lang === "ar" ? "الموقع" : "Location"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-primary">
                    {location}
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-white p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-secondary">
                    <Clock className="h-3.5 w-3.5 text-brand-dark" />
                    <span>{lang === "ar" ? "مدة التنفيذ" : "Turnaround"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-primary">
                    {completionTime}
                  </p>
                </div>
              </div>

              {/* Project Overview */}
              <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-7">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {lang === "ar" ? "تفاصيل المشروع" : "Project Overview"}
                  </span>
                </span>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {details}
                </p>

                <h3 className="mt-6 text-base font-semibold text-primary">
                  {lang === "ar" ? "أبرز مميزات التنفيذ" : "Key Highlights"}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-border pt-5">
                  <Link
                    href={`/services/${project.serviceSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-brand-dark"
                  >
                    <span>
                      {lang === "ar"
                        ? `استكشف خدمة ${categoryLabel}`
                        : `Explore ${categoryLabel} Service`}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-brand-dark" />
                  </Link>
                </div>
              </div>

              {/* Luxury Book Similar Project Card */}
              <div className="rounded-3xl border border-brand/30 bg-primary p-6 text-[#fffaf4] shadow-lg sm:p-7">
                <h3 className="text-lg font-semibold text-[#fffaf4]">
                  {lang === "ar"
                    ? "هل ترغب في تنفيذ مشروع مماثل؟"
                    : "Want a Similar Finish for Your Space?"}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f8f5ef]/75 sm:text-sm">
                  {lang === "ar"
                    ? "احجز زيارة معاينة مجانية في منزلك أو مكتبك مع كتالوجات العينات وعرض سعر واضح."
                    : "Book a free on-site visit with fabric, flooring, and material sample catalogs anywhere in Qatar."}
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => openModal(project.serviceSlug)}
                    className="relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-5 py-3 text-xs font-semibold text-primary transition-colors hover:bg-highlight-bright"
                  >
                    <AnimateShine tone="light" />
                    <span className="relative z-10">
                      {lang === "ar"
                        ? "احجز زيارة معاينة مجانية"
                        : "Book Free Site Visit"}
                    </span>
                    {isRTL ? (
                      <ArrowLeft className="relative z-10 h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="relative z-10 h-3.5 w-3.5" />
                    )}
                  </button>

                  <a
                    href={getWhatsAppUrl(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#fffaf4] transition-colors hover:border-brand hover:text-highlight"
                  >
                    <MessageCircle className="h-4 w-4 text-brand" />
                    <span>
                      {lang === "ar"
                        ? "تواصل معنا عبر واتساب"
                        : "Ask About This Project on WhatsApp"}
                    </span>
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Related Projects */}
          <div className="mt-16 border-t border-border pt-14">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark">
                  {lang === "ar" ? "المزيد من أعمالنا" : "MORE PROJECTS"}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-primary sm:text-4xl">
                  <AccentTitle
                    text={
                      lang === "ar"
                        ? "مشاريع أخرى منفذة في قطر"
                        : "More Completed Projects in Qatar"
                    }
                  />
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-brand-dark"
              >
                <span>
                  {lang === "ar" ? "عرض كل المشاريع" : "View All Projects"}
                </span>
                <ArrowUpRight className="h-4 w-4 text-brand-dark" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((rel) => (
                <ProjectCard
                  key={rel.id}
                  project={{
                    ...rel,
                    title: lang === "ar" ? rel.titleAr : rel.title,
                    location: lang === "ar" ? rel.locationAr : rel.location,
                    summary: lang === "ar" ? rel.summaryAr : rel.summary,
                    category: translateCategory(rel.category, lang),
                  }}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTABanner />

      <ZoomableLightboxModal
        images={[project.image, ...project.gallery].map((src, idx) => ({
          src,
          alt: `${title} — ${idx + 1}`,
        }))}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
