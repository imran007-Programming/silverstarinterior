import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types/service";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: testimonial.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-4 w-4 fill-brand text-brand"
            />
          ))}
        </div>
        <Quote className="h-6 w-6 text-brand/30" />
      </div>

      <p className="flex-1 text-sm leading-relaxed text-foreground/85 sm:text-base">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="mt-6 border-t border-border/70 pt-4">
        <p className="font-serif text-base font-semibold text-foreground">
          {testimonial.name}
        </p>
        <p className="mt-0.5 text-xs text-muted">
          {testimonial.service} &bull; {testimonial.location}
        </p>
      </div>
    </article>
  );
}
