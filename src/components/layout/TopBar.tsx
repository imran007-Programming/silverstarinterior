"use client";

import { Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { uiText } from "@/data/translations";

export function TopBar() {
  const { openModal } = useFreeVisitModal();
  const { lang } = useLanguage();
  const t = uiText[lang];

  return (
    <div className="border-b border-white/10 bg-primary text-[#f8f5ef]">
      <Container className="flex min-h-[38px] items-center justify-between gap-4 py-2 text-[11px] sm:text-xs">
        <div className="hidden items-center gap-2 text-brand-light/85 md:flex">
          <span>{t.location}</span>
        </div>

        <p className="mx-auto flex items-center gap-1.5 text-center font-medium tracking-[0.01em] text-[#fffaf4] md:mx-0">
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

        <a
          href={siteConfig.phoneHref}
          dir="ltr"
          className="hidden items-center gap-1.5 font-medium text-brand-light transition-colors hover:text-highlight md:inline-flex"
        >
          <Phone className="h-3 w-3 text-highlight" />
          <span>{siteConfig.phoneDisplay}</span>
        </a>
      </Container>
    </div>
  );
}
