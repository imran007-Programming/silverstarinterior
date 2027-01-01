"use client";

import { MapPin, Phone, Sparkles } from "lucide-react";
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
    <div className="border-b border-[#d7b57d]/15 bg-[#17120d] text-[#e8dac9]">
      <Container className="flex min-h-[38px] items-center justify-between gap-4 py-2 text-[11px] sm:text-xs">
        <div className="hidden items-center gap-4 text-[#e8dac9]/80 lg:flex">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-[#d7b57d]" />
            <span>{t.location}</span>
          </span>
          <a
            href={siteConfig.phoneHref}
            dir="ltr"
            className="inline-flex items-center gap-1.5 font-medium text-[#e8dac9] transition-colors hover:text-[#d7b57d]"
          >
            <Phone className="h-3 w-3 text-[#d7b57d]" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <span className="text-[#d7b57d]/40">/</span>
          <a
            href={siteConfig.secondaryPhoneHref}
            dir="ltr"
            className="font-medium text-[#e8dac9]/85 transition-colors hover:text-[#d7b57d]"
          >
            {siteConfig.secondaryPhoneDisplay}
          </a>
        </div>

        <p className="mx-auto flex items-center gap-1.5 text-center font-medium text-[#f8f5ef]/90 lg:mx-0">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#d7b57d]" />
          <span className="line-clamp-1">{t.topBarPromo}</span>
        </p>

        <button
          type="button"
          onClick={() => openModal()}
          className="hidden shrink-0 cursor-pointer font-medium text-[#d7b57d] underline decoration-[#d7b57d]/50 underline-offset-4 transition-colors hover:text-[#f0d5a4] sm:inline"
        >
          {t.bookFreeVisitShort}
        </button>
      </Container>
    </div>
  );
}
