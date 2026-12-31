"use client";

import { Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

export function TopBar() {
  const { openModal } = useFreeVisitModal();
  const { lang, setLang } = useLanguage();
  const t = uiText[lang];

  return (
    <div className="border-b border-white/10 bg-primary text-[#f8f5ef]">
      <Container className="flex min-h-[40px] items-center justify-between gap-3 py-2 text-[11px] sm:text-xs">
        <a
          href={siteConfig.phoneHref}
          dir="ltr"
          className="hidden items-center gap-1.5 font-medium text-brand-light transition-colors hover:text-highlight md:inline-flex"
        >
          <Phone className="h-3 w-3 text-highlight" />
          <span>{siteConfig.phoneDisplay}</span>
        </a>

        <p className="flex items-center gap-1.5 text-center font-medium tracking-[0.01em] text-[#fffaf4]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-highlight" />
          <span className="line-clamp-1">{t.topBarPromo}</span>
          <button
            type="button"
            onClick={() => openModal()}
            className="ms-1 hidden shrink-0 cursor-pointer underline decoration-brand/60 underline-offset-4 transition-colors hover:text-highlight sm:inline"
          >
            {t.bookFreeVisitShort}
          </button>
        </p>

        {/* Signature AR | EN Language Toggle Pill */}
        <div
          dir="ltr"
          role="group"
          aria-label="Language switcher"
          className="inline-flex shrink-0 items-center rounded-full border border-white/20 bg-black/25 p-0.5 text-[11px] font-semibold"
        >
          <button
            type="button"
            onClick={() => setLang("ar")}
            className={cn(
              "cursor-pointer rounded-full px-2.5 py-0.5 transition-colors",
              lang === "ar"
                ? "bg-highlight text-primary"
                : "text-white/75 hover:text-white"
            )}
          >
            AR
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={cn(
              "cursor-pointer rounded-full px-2.5 py-0.5 transition-colors",
              lang === "en"
                ? "bg-highlight text-primary"
                : "text-white/75 hover:text-white"
            )}
          >
            EN
          </button>
        </div>
      </Container>
    </div>
  );
}
