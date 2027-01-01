"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { journalPosts } from "@/data/blogs";
import { cn } from "@/lib/cn";

export function BlogsPageClient() {
  const { lang } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={lang === "ar" ? "المدونة والنصائح" : "BLOG & INTERIOR GUIDES"}
        title={
          lang === "ar"
            ? "أدلة وأفكار التصميم الداخلي"
            : "Interior Guides & Ideas"
        }
        description={
          lang === "ar"
            ? "نصائح عملية ومقالات متخصصة حول أرضيات SPC، سجاد المساجد، الستائر الكهربائية، المجالس العربية، الأسرة التفصيل، العشب الصناعي والخزائن."
            : "Practical tips and expert guides on Waterproof SPC Flooring, Mosjid Carpets, Motorized Curtains, Arabic Majlis, Custom Beds, Artificial Grass, and Cabinets."
        }
        breadcrumbs={[{ label: lang === "ar" ? "المدونة" : "Blogs" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {journalPosts.map((post, idx) => (
              <StaggerItem key={post.id} className="h-full">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-4 transition-all duration-300 hover:border-brand"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-surface-sand">
                    <Image
                      src={post.image}
                      alt={lang === "ar" ? post.titleAr : post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <span className="absolute start-3 top-3 rounded-full bg-brand px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-primary">
                      {lang === "ar" ? post.dateAr : post.date}
                    </span>

                    <div className="absolute bottom-0 end-0 rounded-ss-2xl bg-background ps-2 pt-2">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                          idx === 0
                            ? "bg-brand text-primary group-hover:bg-primary group-hover:text-surface"
                            : "bg-primary text-surface group-hover:bg-brand group-hover:text-primary"
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:scale-115" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col px-1">
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold tracking-[0.08em] text-secondary">
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        <span>
                          {lang === "ar" ? post.categoryAr : post.category}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted">
                        <Clock className="h-3 w-3" />
                        <span>
                          {lang === "ar" ? post.readTimeAr : post.readTime}
                        </span>
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.01em] text-primary transition-colors group-hover:text-secondary">
                      {lang === "ar" ? post.titleAr : post.title}
                    </h2>

                    <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                      {lang === "ar" ? post.excerptAr : post.excerpt}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
