"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingActions() {
  const { scrollTo, scrollProgress } = useSmoothScroll();
  const { lang } = useLanguage();
  const { scrollYProgress } = useScroll();
  const smoothFill = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });
  const showBackToTop = scrollProgress > 0.03;

  return (
    <>
      {/* Bottom-Left Square Scroll-to-Top FAB with Scroll-Driven Primary Fill */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Scroll to top"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 left-6 z-40 flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-brand/60 bg-[#fffdf9]/95 shadow-lg shadow-primary/20 backdrop-blur-sm transition-colors hover:border-brand"
          >
            {/* GPU-Accelerated Smooth Rising Primary Fill */}
            <motion.span
              aria-hidden="true"
              style={{ scaleY: smoothFill }}
              className="pointer-events-none absolute inset-0 origin-bottom bg-primary"
            />
            <ArrowUp
              strokeWidth={1.75}
              className={`relative z-10 h-5 w-5 transition-colors duration-300 ${
                scrollProgress > 0.48 ? "text-brand" : "text-primary"
              }`}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Contact Stack (locked LTR so buttons always stay pinned right in AR & EN) */}
      <div
        dir="ltr"
        className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4"
      >
        {/* Call Button */}
        <motion.a
          href={siteConfig.phoneHref}
          aria-label="Call us now"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-brand/45 bg-primary text-brand shadow-lg shadow-primary/30 transition-colors hover:border-brand hover:bg-primary-hover"
        >
          <Phone className="h-5 w-5" />
        </motion.a>

        {/* Redesigned WhatsApp Widget with Continuous Dual-Ring Wave Animation */}
        <div className="group relative flex items-center">
          {/* Hover Label Pill */}
          <span
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="pointer-events-none mr-3 hidden translate-x-2 rounded-full border border-brand/40 bg-primary/95 px-3.5 py-1.5 text-xs font-semibold text-brand opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block"
          >
            {lang === "ar" ? "تحدث معنا واتساب" : "Chat on WhatsApp"}
          </span>

          <div className="relative flex h-14 w-14 items-center justify-center">
            {/* Wave Ring 1 */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-brand"
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.85, opacity: 0 }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />

            {/* Wave Ring 2 (Staggered) */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-brand/35"
              initial={{ scale: 1, opacity: 0.55 }}
              animate={{ scale: 1.65, opacity: 0 }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />

            {/* Core Luxury Button */}
            <motion.a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-brand text-primary shadow-xl shadow-primary/35 ring-2 ring-brand/50 transition-colors hover:bg-highlight-bright"
            >
              <WhatsAppIcon className="h-6 w-6" />
            </motion.a>
          </div>
        </div>
      </div>
    </>
  );
}
