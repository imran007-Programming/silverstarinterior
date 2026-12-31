import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { Container } from "@/components/ui/Container";

export function CustomWorkSplitSection() {
  return (
    <section className="border-y border-border bg-surface-neutral py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Copy */}
          <FadeIn>
            <h2 className="text-2xl font-bold uppercase tracking-[-0.02em] text-primary sm:text-[34px] sm:leading-[1.15]">
              Customize Your Space With Us
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              <p>
                Every villa, Majlis, and apartment has unique proportions and
                lighting. Instead of one-size-fits-all pieces, our workshop
                builds and installs every project around your exact measurements.
              </p>
              <p>
                From custom U-shape Arabic Majlis seating and modern L-shape
                sofas to moisture-resistant kitchen cabinets, waterproof SPC
                flooring, and floor-to-ceiling curtains — you choose the finish,
                texture, and color.
              </p>
              <p>
                Share your room dimensions or book a free on-site consultation
                and receive a clear, transparent quote before work begins.
              </p>
            </div>

            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[6px] border border-[#cca125] bg-highlight-bright px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-highlight"
              >
                Contact Us
              </Link>
            </div>
          </FadeIn>

          {/* Right Rounded Photo */}
          <FadeIn delay={0.1}>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface-sand">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                alt="Custom tailored interior space"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
