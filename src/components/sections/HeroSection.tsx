"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

const slides = [
  {
    id: "01",
    tabLabel: "MAJLIS & SOFAS",
    eyebrow: "ARABIC MAJLIS & MODERN SOFAS",
    line1: "Tailored seating for",
    line2: "warm, lasting gatherings.",
    subtitle:
      "Bespoke Arabic Majlis seating and custom-crafted modern sofas built to your exact room dimensions and fabric palette.",
    primaryCta: { label: "Explore Services", href: "/services" },
    secondaryCta: { label: "Book Free Visit", action: "modal" as const },
    image: "/banner_images/mojlis_sofa.jpeg",
  },
  {
    id: "02",
    tabLabel: "FLOORING & SPC",
    eyebrow: "WATERPROOF FLOOR SPC & CARPETS",
    line1: "Precision floors that",
    line2: "elevate every step.",
    subtitle:
      "100% waterproof SPC wood flooring, plush wall-to-wall floor carpets, and UV-stabilized artificial grass installed cleanly in 1–2 days.",
    primaryCta: { label: "View Flooring", href: "/services/waterproof-floor-spc" },
    secondaryCta: { label: "WhatsApp Quote", href: getWhatsAppUrl(), external: true },
    image: "/banner_images/Gemini_Generated_Image_23f07e0e4e3bc294.jpeg",
  },
  {
    id: "03",
    tabLabel: "CURTAINS & INTERIORS",
    eyebrow: "CURTAINS, CABINETS & WALLPAPER",
    line1: "Refined finishes for",
    line2: "modern villa living.",
    subtitle:
      "Thermal blackout wave curtains, modular soft-close kitchen cabinets, and seamless textured wallpaper fitted with white-glove precision.",
    primaryCta: { label: "Explore Curtains", href: "/services/curtains" },
    secondaryCta: { label: "View Portfolio", href: "/portfolio" },
    image: "/banner_images/curtains_banner.jpeg",
  },
];

export function HeroSection() {
  const { openModal } = useFreeVisitModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = slides[activeIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  return (
    <section className="relative h-[620px] w-full overflow-hidden bg-dark text-[#fffaf4] sm:h-[680px]">
      {/* Crossfading Background Slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0.25, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.eyebrow}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#21180f]/92 via-[#21180f]/68 to-[#21180f]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/75 via-transparent to-[#21180f]/20" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <Container className="relative flex h-full flex-col justify-between py-12 sm:py-16">
        <div className="my-auto max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-light/75">
            {siteConfig.name} &bull; INTERIOR &amp; DECOR SERVICES
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mt-4 flex items-center gap-2.5">
                <span className="h-4 w-[2px] bg-highlight" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-light">
                  {activeSlide.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-[#fffaf4] sm:text-6xl lg:text-[70px]">
                <span className="block">{activeSlide.line1}</span>
                <span className="block text-brand-light">{activeSlide.line2}</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#f8f5ef]/80 sm:text-base">
                {activeSlide.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={activeSlide.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#fffaf4] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:bg-brand-light"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {"action" in activeSlide.secondaryCta ? (
                  <button
                    type="button"
                    onClick={() => openModal()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] border border-[#fffaf4]/70 bg-[#19120d]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#19120d]/70"
                  >
                    <span>{activeSlide.secondaryCta.label}</span>
                  </button>
                ) : activeSlide.secondaryCta.external ? (
                  <a
                    href={activeSlide.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#fffaf4]/70 bg-[#19120d]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#19120d]/70"
                  >
                    <span>{activeSlide.secondaryCta.label}</span>
                  </a>
                ) : (
                  <Link
                    href={activeSlide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#fffaf4]/70 bg-[#19120d]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#19120d]/70"
                  >
                    <span>{activeSlide.secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Control Bar: Numbered Tabs Left + Circular Controls Right */}
        <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex items-center gap-6 sm:gap-10">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group text-left"
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]">
                    <span className={isActive ? "text-highlight" : "text-white/50"}>
                      {slide.id}
                    </span>
                    <span
                      className={cn(
                        "hidden uppercase transition-colors sm:inline",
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
                      <motion.div
                        key={`${activeSlide.id}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPaused ? 0 : 6,
                          ease: "linear",
                        }}
                        className="h-full origin-left bg-highlight"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#19120d]/40 text-white backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#19120d]/40 text-white backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight"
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#19120d]/40 text-white backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
