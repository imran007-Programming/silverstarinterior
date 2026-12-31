"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl } from "@/data/site";
import { uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

const slideMeta = [
  {
    id: "01",
    primaryHref: "/services",
    secondaryType: "modal" as const,
    secondaryHref: "/contact",
    video: "/working sample/WhatsApp Video 2026-12-31 at 10.47.41 AM.mp4",
    poster: "/banner_images/mojlis_sofa.jpeg",
  },
  {
    id: "02",
    primaryHref: "/services/waterproof-floor-spc",
    secondaryType: "whatsapp" as const,
    secondaryHref: getWhatsAppUrl(),
    video: "/working sample/WhatsApp Video 2026-12-31 at 10.48.08 AM.mp4",
    poster: "/banner_images/Gemini_Generated_Image_23f07e0e4e3bc294.jpeg",
  },
  {
    id: "03",
    primaryHref: "/services/curtains",
    secondaryType: "link" as const,
    secondaryHref: "/working-sample",
    video: "/working sample/WhatsApp Video 2026-12-31 at 10.48.29 AM.mp4",
    poster: "/banner_images/curtains_banner.jpeg",
  },
];

export function HeroSection() {
  const { openModal } = useFreeVisitModal();
  const { lang, isRTL } = useLanguage();
  const t = uiText[lang];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);

  const meta = slideMeta[activeIndex];
  const copy = t.heroSlides[activeIndex];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay fallback handled by muted attribute
      });
    }
  }, [isPaused, activeIndex]);

  function goToSlide(index: number) {
    setVideoProgress(0);
    setActiveIndex(index);
  }

  function handlePrev() {
    goToSlide((activeIndex - 1 + slideMeta.length) % slideMeta.length);
  }

  function handleNext() {
    goToSlide((activeIndex + 1) % slideMeta.length);
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setVideoProgress(Math.min(video.currentTime / video.duration, 1));
  }

  function handleVideoEnded() {
    if (!isPaused) {
      handleNext();
    }
  }

  return (
    <section className="relative h-[620px] w-full overflow-hidden bg-dark text-[#fffaf4] sm:h-[680px]">
      {/* Crossfading Video Banner Background synced to full video duration */}
      <AnimatePresence mode="wait">
        <motion.div
          key={meta.id}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <video
            ref={videoRef}
            key={meta.video}
            src={meta.video}
            poster={meta.poster}
            autoPlay={!isPaused}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleVideoEnded}
            className="h-full w-full object-cover"
          />
          <div
            className={cn(
              "absolute inset-0",
              isRTL
                ? "bg-gradient-to-l from-[#21180f]/92 via-[#21180f]/68 to-[#21180f]/25"
                : "bg-gradient-to-r from-[#21180f]/92 via-[#21180f]/68 to-[#21180f]/25"
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/75 via-transparent to-[#21180f]/20" />
        </motion.div>
      </AnimatePresence>

      <Container className="relative flex h-full flex-col justify-between py-12 sm:py-16">
        <div className="my-auto max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-brand-light/75">
            {t.brandName} &bull; {t.brandSub}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${meta.id}-${lang}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mt-4 flex items-center gap-2.5">
                <span className="h-4 w-[2px] bg-highlight" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-light">
                  {copy.eyebrow}
                </span>
              </div>

              <h1
                className={cn(
                  "mt-4 text-4xl font-semibold leading-[1.12] text-[#fffaf4] sm:text-6xl lg:text-[66px]",
                  !isRTL && "leading-[1.04] tracking-[-0.045em]"
                )}
              >
                <span className="block">{copy.line1}</span>
                <span className="block text-brand-light">{copy.line2}</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#f8f5ef]/85 sm:text-base">
                {copy.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={meta.primaryHref}
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#fffaf4] px-6 py-3.5 text-xs font-semibold tracking-[0.04em] text-primary transition-colors hover:bg-brand-light"
                >
                  <span>{copy.primaryLabel}</span>
                  {isRTL ? (
                    <ArrowLeft className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                </Link>

                {meta.secondaryType === "modal" ? (
                  <button
                    type="button"
                    onClick={() => openModal()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] border border-[#fffaf4]/70 bg-[#19120d]/45 px-6 py-3.5 text-xs font-semibold tracking-[0.04em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#19120d]/70"
                  >
                    <span>{copy.secondaryLabel}</span>
                  </button>
                ) : meta.secondaryType === "whatsapp" ? (
                  <a
                    href={meta.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#fffaf4]/70 bg-[#19120d]/45 px-6 py-3.5 text-xs font-semibold tracking-[0.04em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#19120d]/70"
                  >
                    <span>{copy.secondaryLabel}</span>
                  </a>
                ) : (
                  <Link
                    href={meta.secondaryHref}
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#fffaf4]/70 bg-[#19120d]/45 px-6 py-3.5 text-xs font-semibold tracking-[0.04em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#19120d]/70"
                  >
                    <span>{copy.secondaryLabel}</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Control Bar synced to actual video progress */}
        <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex items-center gap-6 sm:gap-10">
            {t.heroSlides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className="group cursor-pointer text-start"
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em]">
                    <span className={isActive ? "text-highlight" : "text-white/50"}>
                      {slide.id}
                    </span>
                    <span
                      className={cn(
                        "hidden transition-colors sm:inline",
                        isActive
                          ? "text-[#fffaf4]"
                          : "text-white/50 group-hover:text-white/80"
                      )}
                    >
                      {slide.tabLabel}
                    </span>
                  </div>
                  <div className="mt-2 h-[2px] w-14 overflow-hidden bg-white/20 sm:w-28">
                    {isActive && (
                      <div
                        className={cn(
                          "h-full bg-highlight transition-[transform] duration-150 ease-linear",
                          isRTL ? "origin-right" : "origin-left"
                        )}
                        style={{ transform: `scaleX(${videoProgress})` }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div dir="ltr" className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#19120d]/40 text-white backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play video" : "Pause video"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#19120d]/40 text-white backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#19120d]/40 text-white backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
