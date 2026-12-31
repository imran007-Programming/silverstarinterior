import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export function AboutServicesGrid() {
  return (
    <section id="about-services" className="bg-background py-16 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
            Our Workshop Services
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-[38px]">
            About Our Services
          </h2>
          <span className="mx-auto mt-3.5 block h-[2px] w-11 bg-brand" />
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Every service is custom-measured, crafted with durable materials,
            and installed cleanly by our dedicated in-house specialists.
          </p>
        </div>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:border-brand">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface-sand">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>

                  {/* Signature Dual Pill Footer: Solid Black Call Now + Outlined Explore ↗ */}
                  <div className="mt-6 flex items-center gap-2.5">
                    <a
                      href={siteConfig.phoneHref}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Now</span>
                    </a>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-primary/35 bg-surface px-4 py-2.5 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-background"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
