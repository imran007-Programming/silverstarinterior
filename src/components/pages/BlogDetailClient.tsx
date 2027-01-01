"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { journalPosts, type BlogPost } from "@/data/blogs";

export function BlogDetailClient({ post }: { post: BlogPost }) {
  const { lang, isRTL } = useLanguage();
  const { openModal } = useFreeVisitModal();

  const title = lang === "ar" ? post.titleAr : post.title;
  const excerpt = lang === "ar" ? post.excerptAr : post.excerpt;
  const category = lang === "ar" ? post.categoryAr : post.category;
  const date = lang === "ar" ? post.dateAr : post.date;
  const readTime = lang === "ar" ? post.readTimeAr : post.readTime;
  const tips = lang === "ar" ? post.tips.ar : post.tips.en;

  const relatedPosts = journalPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${category} • ${date}`}
        title={title}
        description={excerpt}
        breadcrumbs={[
          { label: lang === "ar" ? "المدونة" : "Blogs", href: "/blogs" },
          { label: category },
        ]}
      />

      <article className="bg-surface py-14 sm:py-20">
        <Container size="md">
          <FadeIn>
            {/* Meta bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 font-semibold text-primary transition-colors hover:text-brand-dark"
              >
                {isRTL ? (
                  <ArrowRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowLeft className="h-3.5 w-3.5" />
                )}
                <span>
                  {lang === "ar" ? "العودة إلى جميع المقالات" : "Back to All Blogs"}
                </span>
              </Link>

              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="h-3.5 w-3.5 text-brand-dark" />
                <span>{readTime}</span>
              </span>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-surface-sand">
              <Image
                src={post.image}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>

            {/* Article Sections */}
            <div className="mt-10 space-y-8">
              {post.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-primary sm:text-2xl">
                    {lang === "ar" ? section.headingAr : section.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {lang === "ar" ? section.bodyAr : section.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Takeaways Box */}
            <div className="mt-10 rounded-2xl border border-brand/35 bg-background p-6 sm:p-8">
              <h3 className="text-base font-semibold text-primary sm:text-lg">
                {lang === "ar" ? "نصائح سريعة من خبرائنا" : "Quick Expert Takeaways"}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => openModal(post.relatedServiceSlug)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-highlight-bright"
                >
                  <span>
                    {lang === "ar" ? "احجز معاينة مجانية" : "Book Free Site Visit"}
                  </span>
                </button>
                <Link
                  href={`/services/${post.relatedServiceSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-primary/25 px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:border-primary"
                >
                  <span>
                    {lang === "ar" ? "تصفح الخدمة ذات الصلة" : "Explore Related Service"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </Container>
      </article>

      {/* Related Blogs */}
      <section className="border-t border-border bg-background py-16">
        <Container>
          <h2 className="mb-8 text-2xl font-semibold tracking-[-0.02em] text-primary sm:text-3xl">
            {lang === "ar" ? "مقالات أخرى قد تهمك" : "More Interior Guides"}
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blogs/${rel.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-brand"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface-sand">
                  <Image
                    src={rel.image}
                    alt={lang === "ar" ? rel.titleAr : rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[10.5px] font-semibold text-secondary">
                  {lang === "ar" ? rel.categoryAr : rel.category}
                </p>
                <h3 className="mt-1.5 text-base font-semibold leading-snug text-primary group-hover:text-secondary">
                  {lang === "ar" ? rel.titleAr : rel.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-muted">
                  {lang === "ar" ? rel.excerptAr : rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
