"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { getWhatsAppUrl } from "@/data/site";
import { uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

export function FAQSection() {
  const { lang } = useLanguage();
  const t = uiText[lang].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-surface-faq py-16 sm:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-primary sm:text-5xl lg:text-[52px]">
              <AccentTitle text={t.title} />
            </h2>
            <div className="mt-8">
              <EditorialLink href={getWhatsAppUrl()} external>
                {t.moreQuestions}
              </EditorialLink>
            </div>
          </FadeIn>

          <div className="border-t border-border lg:col-span-7">
            {t.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start"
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
                        <p className="pb-5 pe-8 text-sm leading-relaxed text-muted sm:text-[15px]">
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
