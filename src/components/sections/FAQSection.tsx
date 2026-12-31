"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Container } from "@/components/ui/Container";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { faqs, getWhatsAppUrl } from "@/data/site";
import { cn } from "@/lib/cn";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-surface-faq py-16 sm:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Column (~40%) */}
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
              A Few Helpful Answers
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-primary sm:text-5xl lg:text-[54px]">
              Before you book your visit.
            </h2>
            <div className="mt-8">
              <EditorialLink href={getWhatsAppUrl()} external>
                More Questions? Talk To Us
              </EditorialLink>
            </div>
          </FadeIn>

          {/* Right Minimalist Hairline Accordion (~60%) */}
          <div className="border-t border-border lg:col-span-7">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-base font-semibold tracking-[-0.01em] text-primary">
                      {item.question}
                    </span>
                    <Plus
                      className={cn(
                        "h-4 w-4 shrink-0 text-primary transition-transform duration-300",
                        isOpen && "rotate-45 text-secondary"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-muted sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
