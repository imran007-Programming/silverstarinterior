"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getLocalizedService, uiText } from "@/data/translations";
import type { Service } from "@/types/service";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { lang } = useLanguage();
  const loc = getLocalizedService(service, lang);
  const t = uiText[lang].exploreService;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative block min-h-[320px] overflow-hidden rounded-2xl bg-surface-sand sm:min-h-[360px]"
      >
        <Image
          src={service.image}
          alt={loc.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/90 via-[#21180f]/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[#fffaf4] sm:p-6">
          <div>
            <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] sm:text-xl">
              {loc.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs text-brand-light/90 sm:text-sm">
              {loc.turnaround} &bull; {t.freeSiteVisitTag}
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-highlight group-hover:bg-highlight group-hover:text-primary group-active:scale-95">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:scale-110" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
