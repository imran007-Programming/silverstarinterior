import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

export function ServiceShowcaseGrid() {
  // 6-card tall portrait editorial grid (matching reference "Choose Your Perfect Curtain" 3x2 grid)
  const featuredSix = services.slice(0, 6);

  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Interior Collection
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-primary sm:text-[40px]">
              Choose Your Perfect Finish
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              From waterproof SPC floors and luxury carpets to bespoke curtains
              and Majlis seating — crafted to fit your rooms seamlessly.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-2 rounded-[4px] bg-[#1c1917] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-light transition-colors hover:bg-primary-hover"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredSix.map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[12px] bg-surface-sand"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21180f]/90 via-[#21180f]/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-center text-[#fffaf4]">
                  <span className="mx-auto mb-3 block h-[2px] w-7 bg-highlight transition-all duration-300 group-hover:w-11" />
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em]">
                    {service.title}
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
