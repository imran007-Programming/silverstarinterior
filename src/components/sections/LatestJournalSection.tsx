"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { journalPosts } from "@/data/blogs";
import { uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

interface LatestJournalSectionProps {
  limit?: number;
  showViewAll?: boolean;
}

export function LatestJournalSection({
  limit = 3,
  showViewAll = true,
}: LatestJournalSectionProps) {
  const { lang } = useLanguage();
  const t = uiText[lang].journal;
  const displayed = limit ? journalPosts.slice(0, limit) : journalPosts;

  return (
    <section className="bg-surface py-16 sm:py-24">
      <Container>
        <FadeIn className="mb-10 lg:mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark">
            {lang === "ar" ? "المدونة والنصائح" : "BLOG & EXPERT GUIDES"}
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-5xl">
              <AccentTitle text={t.title} />
            </h2>
            {showViewAll && (
              <div className="shrink-0">
                <EditorialLink href="/blogs">
                  {lang === "ar" ? "عرض جميع المقالات" : "View All Blogs"}
                </EditorialLink>
              </div>
            )}
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t.subtitle}
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-7 md:grid-cols-3">
          {displayed.map((post, idx) => (
            <StaggerItem key={post.id} className="h-full">
              <Link
                href={`/blogs/${post.slug}`}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface-sand">
                  <Image
                    src={post.image}
                    alt={lang === "ar" ? post.titleAr : post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute start-3.5 top-3.5 rounded-full bg-brand px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-primary">
                    {lang === "ar" ? post.dateAr : post.date}
                  </span>

                  <div className="absolute bottom-0 end-0 rounded-ss-2xl bg-surface ps-2.5 pt-2.5">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                        idx === 0
                          ? "bg-brand text-primary group-hover:bg-primary group-hover:text-surface"
                          : "bg-primary text-surface group-hover:bg-brand group-hover:text-primary"
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:scale-115" />
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold tracking-[0.08em] text-secondary">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      <span>{lang === "ar" ? post.categoryAr : post.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Clock className="h-3 w-3" />
                      <span>{lang === "ar" ? post.readTimeAr : post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-primary transition-colors group-hover:text-secondary">
                    {lang === "ar" ? post.titleAr : post.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {lang === "ar" ? post.excerptAr : post.excerpt}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
