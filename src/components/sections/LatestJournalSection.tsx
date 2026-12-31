"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { journalPosts } from "@/data/blogs";
import { uiText } from "@/data/translations";
import { cn } from "@/lib/cn";

export function LatestJournalSection() {
  const { lang } = useLanguage();
  const t = uiText[lang].journal;

  return (
    <section className="bg-surface py-16 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-primary sm:text-[36px]">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">{t.subtitle}</p>
        </div>

        <StaggerContainer className="grid gap-7 md:grid-cols-3">
          {t.posts.map((post, idx) => (
            <StaggerItem key={post.id}>
              <Link href={post.href} className="group block">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface-sand">
                  <Image
                    src={journalPosts[idx]?.image ?? journalPosts[0].image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute start-3.5 top-3.5 rounded-full bg-highlight px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-primary">
                    {post.date}
                  </span>

                  <div className="absolute bottom-0 end-0 rounded-ss-2xl bg-surface ps-2.5 pt-2.5">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                        idx === 0
                          ? "bg-highlight text-primary group-hover:bg-primary group-hover:text-surface"
                          : "bg-primary text-surface group-hover:bg-highlight group-hover:text-primary"
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
                    <span>{post.category}</span>
                  </p>
                  <h3 className="mt-2 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-primary transition-colors group-hover:text-secondary">
                    {post.title}
                  </h3>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
