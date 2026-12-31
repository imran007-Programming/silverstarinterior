"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { useFreeVisitModal } from "@/components/modals/FreeVisitModalProvider";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export function ShowroomSplitSection() {
  const { openModal } = useFreeVisitModal();
  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Signature Overlapping Dual-Photo Collage */}
          <FadeIn>
            <div className="relative pb-10 pr-6 sm:pb-12 sm:pr-10">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-surface-sand">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
                  alt="Custom interior consultation and craftsmanship"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-xl border-[6px] border-background bg-surface-sand shadow-md">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80"
                    alt="Kitchen cabinet and interior finishing details"
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted">
              SEE THE FABRICS. FEEL THE FINISH. DECIDE AT HOME.
            </p>
          </FadeIn>

          {/* Right: Editorial Copy & CTA */}
          <FadeIn delay={0.1}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Your Local Interior &amp; Decor Specialists
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.045em] text-primary sm:text-5xl lg:text-[54px]">
              Experience it in person.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              Choosing SPC flooring, carpets, curtains, Majlis fabrics, or
              kitchen finishes is easier when you see samples in your actual
              room lighting. Our team visits your villa, apartment, or office
              with full catalogs and exact laser measurements.
            </p>

            <div className="mt-7 flex items-start gap-2.5 text-sm text-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="font-medium text-primary">{siteConfig.location}</p>
                <p className="text-xs text-muted">
                  Free on-site inspection &amp; sample visit across all areas
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => openModal()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[11px] bg-primary px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fffdf9] transition-colors hover:bg-primary-hover"
              >
                <span>Book Free Visit</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={siteConfig.phoneHref}
                className="border-b border-primary/40 pb-1 text-sm font-semibold text-primary transition-colors hover:border-brand hover:text-secondary"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>

            <p className="mt-4 text-xs text-muted">{siteConfig.workingHours}</p>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
