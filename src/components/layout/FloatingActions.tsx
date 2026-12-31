"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export function FloatingActions() {
  const { scrollTo, scrollProgress } = useSmoothScroll();
  const showBackToTop = scrollProgress > 0.08;

  return (
    <>
      {/* Bottom-Left Signature Warm-Gold Scroll-to-Top FAB */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Scroll to top"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-highlight text-primary shadow-md transition-colors hover:bg-highlight-bright"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom-Right Vertical Stack: WhatsApp Green + Phone Blue */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        <motion.a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30"
        >
          <MessageCircle className="h-6 w-6" />
        </motion.a>

        <motion.a
          href={siteConfig.phoneHref}
          aria-label="Call us now"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2196F3] text-white shadow-lg shadow-[#2196F3]/30"
        >
          <Phone className="h-5 w-5" />
        </motion.a>
      </div>
    </>
  );
}
