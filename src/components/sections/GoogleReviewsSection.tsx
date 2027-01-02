"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Quote, Star } from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { FadeIn } from "@/components/animations/FadeIn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

interface LiveGoogleReview {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  comment: string;
  createTime?: string;
}

interface FeaturableApiReview {
  reviewId?: string;
  id?: string;
  authorName?: string;
  authorPhotoUrl?: string;
  rating?: number;
  starRating?: number;
  text?: string;
  comment?: string;
  createTime?: string;
  reviewer?: {
    displayName?: string;
    profilePhotoUrl?: string;
  };
}

interface FeaturableApiResponse {
  success?: boolean;
  totalReviewCount?: number;
  averageRating?: number;
  profileUrl?: string;
  reviews?: FeaturableApiReview[];
}

const INITIAL_REVIEWS: LiveGoogleReview[] = [
  {
    id: "AbFvOqniv1AB4VC3i9Y-bjrPDU_Geeocqkg0kKEVe5L8ZNWSRKlA1fQX9tpWAgEvWM9tWKMNllFZOg",
    authorName: "ANIK Mahmud",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjW4XHC48ULeNTwsFn4_6rlWJYFnesgCSDP7lEEJuICfkKGbLK7v=s120-c-rp-mo-br100",
    rating: 5,
    comment: "Silver Star Interior and their just Mindblowing.",
    createTime: "2027-01-01T15:33:23.698952Z",
  },
];

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.58-1.14 2.92-2.4 3.82v3.18h3.88c2.27-2.09 3.54-5.17 3.54-9.24z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.18c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.29C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.11c-.24-.72-.38-1.49-.38-2.11s.14-1.39.38-2.11V6.6H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.4l3.99-3.29z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.6l3.99 3.29c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "G"
  );
}

function formatReviewDate(isoDate: string | undefined, lang: "ar" | "en") {
  if (!isoDate) return lang === "ar" ? "تقييم موثق" : "Verified Review";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return lang === "ar" ? "تقييم موثق" : "Verified Review";
  }
  return parsed.toLocaleDateString(lang === "ar" ? "ar-QA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ReviewerAvatar({
  name,
  photoUrl,
}: {
  name: string;
  photoUrl?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!photoUrl || imgFailed) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d7b57d]/40 bg-[#1e1812] text-xs font-bold text-[#d7b57d]">
        {getInitials(name)}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="h-11 w-11 shrink-0 rounded-full border border-[#d7b57d]/35 object-cover"
    />
  );
}

export function GoogleReviewsSection() {
  const { lang } = useLanguage();
  const [reviews, setReviews] = useState<LiveGoogleReview[]>(INITIAL_REVIEWS);
  const [averageRating, setAverageRating] = useState<number>(5.0);
  const [totalCount, setTotalCount] = useState<number>(INITIAL_REVIEWS.length);
  const [writeReviewUrl, setWriteReviewUrl] = useState<string>(
    siteConfig.googleWriteReviewUrl
  );

  useEffect(() => {
    let active = true;

    async function loadLiveReviews() {
      try {
        const res = await fetch(
          `https://api.featurable.com/v1/widgets/${siteConfig.featurableWidgetId}`,
          { cache: "no-store" }
        );
        if (!res.ok) return;

        const data: FeaturableApiResponse = await res.json();
        if (!active || !data?.success) return;

        if (typeof data.averageRating === "number" && data.averageRating > 0) {
          setAverageRating(data.averageRating);
        }
        if (typeof data.totalReviewCount === "number") {
          setTotalCount(data.totalReviewCount);
        }
        if (data.profileUrl && !siteConfig.googleWriteReviewUrl) {
          setWriteReviewUrl(data.profileUrl);
        }

        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          const normalized: LiveGoogleReview[] = data.reviews.map(
            (item, idx) => ({
              id: item.reviewId || item.id || `google-review-${idx}`,
              authorName:
                item.reviewer?.displayName ||
                item.authorName ||
                (lang === "ar" ? "عميل جوجل" : "Google Reviewer"),
              authorPhotoUrl:
                item.reviewer?.profilePhotoUrl || item.authorPhotoUrl,
              rating: item.starRating ?? item.rating ?? 5,
              comment: item.comment ?? item.text ?? "",
              createTime: item.createTime,
            })
          );
          setReviews(normalized);
        }
      } catch {
        // Silently keep initial verified fallback reviews if offline
      }
    }

    loadLiveReviews();
    return () => {
      active = false;
    };
  }, [lang]);

  const copy =
    lang === "ar"
      ? {
          eyebrow: "تقييمات جوجل الموثقة",
          title: "ماذا يقول عملاؤنا على جوجل",
          subtitle:
            "تقييمات حقيقية ومباشرة من عملائنا في قطر عبر ملفنا التجاري الموثق على جوجل.",
          googleBadge: "تقييمات أعمال جوجل",
          basedOn:
            totalCount === 1
              ? "بناءً على تقييم موثق على جوجل"
              : `بناءً على ${totalCount} تقييمات موثقة على جوجل`,
          writeReview: "اكتب تقييماً على جوجل",
          verifiedClient: "عميل موثق على جوجل",
          inviteTitle: "هل تعاملت مع سيلفر ستار إنتيريور؟",
          inviteDesc:
            "يسعدنا مشاركة تجربتك مع خدماتنا في أرضيات SPC والسجاد والستائر والمجالس على جوجل — سيظهر تقييمك هنا تلقائياً!",
          inviteCta: "أضف تقييمك الآن",
        }
      : {
          eyebrow: "VERIFIED GOOGLE REVIEWS",
          title: "What Our Clients Say on Google",
          subtitle:
            "Live, verified customer feedback synced directly from our official Google Business Profile in Qatar.",
          googleBadge: "Google Business Profile",
          basedOn:
            totalCount === 1
              ? "Based on 1 Verified Google Review"
              : `Based on ${totalCount} Verified Google Reviews`,
          writeReview: "Write a Google Review",
          verifiedClient: "Verified Google Review",
          inviteTitle: "Worked With Silver Star Interior?",
          inviteDesc:
            "Share your experience with our SPC flooring, carpets, curtains, or Majlis craftsmanship on Google — your review appears here automatically!",
          inviteCta: "Leave a 5-Star Review",
        };

  return (
    <section className="bg-surface py-16 sm:py-24">
      <Container>
        {/* Header + Live Google Summary Bar */}
        <FadeIn className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-5xl">
              <AccentTitle text={copy.title} />
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* Luxury Dark-Gold Google Rating Summary Pill + Write Review CTA */}
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#d7b57d]/30 bg-[#1e1812] p-4 text-[#fffaf4] shadow-lg sm:px-5 sm:py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs">
                <GoogleLogo className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold leading-none text-[#fffaf4]">
                    {averageRating.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#d7b57d]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#d7b57d] text-[#d7b57d]"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-1 text-[11px] text-[#e8dac9]/80">
                  {copy.basedOn}
                </p>
              </div>
            </div>

            <a
              href={writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-[#d7b57d] px-4 py-2.5 text-xs font-semibold text-[#18120c] shadow-sm transition-colors hover:bg-[#e5c795]"
            >
              <AnimateShine tone="light" />
              <span className="relative z-10">{copy.writeReview}</span>
              <ArrowUpRight className="relative z-10 h-3.5 w-3.5" />
            </a>
          </div>
        </FadeIn>

        {/* Live Review Cards Grid */}
        <div
          className={`grid gap-6 ${
            reviews.length >= 3
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "md:grid-cols-2"
          }`}
        >
          {reviews.map((review, idx) => (
            <FadeIn key={review.id} delay={Math.min(idx * 0.06, 0.24)}>
              <article className="relative flex h-full flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-md sm:p-7">
                <div>
                  {/* Top Row: Reviewer + Google Icon */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ReviewerAvatar
                        name={review.authorName}
                        photoUrl={review.authorPhotoUrl}
                      />
                      <div>
                        <h3 className="text-sm font-bold text-primary sm:text-base">
                          {review.authorName}
                        </h3>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-secondary">
                          <CheckCircle2 className="h-3 w-3 text-brand-dark" />
                          <span>{copy.verifiedClient}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface p-1.5">
                      <GoogleLogo className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Stars + Date */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-brand-dark">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-4 w-4 ${
                            starIdx < review.rating
                              ? "fill-[#d7b57d] text-[#d7b57d]"
                              : "text-border"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-muted">
                      {formatReviewDate(review.createTime, lang)}
                    </span>
                  </div>

                  {/* Review Text */}
                  {review.comment && (
                    <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-[11px] font-medium text-muted">
                  <span>{copy.googleBadge}</span>
                  <Quote className="h-4 w-4 text-brand/60" />
                </div>
              </article>
            </FadeIn>
          ))}

          {/* Companion Invite Card when fewer than 3 reviews so layout looks rich & balanced */}
          {reviews.length < 3 && (
            <FadeIn delay={0.1}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#d7b57d]/35 bg-[#1e1812] p-6 text-[#fffaf4] shadow-md sm:p-7">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#d7b57d]/35 bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#d7b57d]">
                    <GoogleLogo className="h-3.5 w-3.5" />
                    <span>{copy.googleBadge}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#fffaf4] sm:text-2xl">
                    {copy.inviteTitle}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#e8dac9]/80 sm:text-sm">
                    {copy.inviteDesc}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={writeReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#d7b57d] px-5 py-2.5 text-xs font-semibold text-[#18120c] transition-colors hover:bg-[#e5c795]"
                  >
                    <AnimateShine tone="light" />
                    <span className="relative z-10">{copy.inviteCta}</span>
                    <ArrowUpRight className="relative z-10 h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </Container>
    </section>
  );
}
