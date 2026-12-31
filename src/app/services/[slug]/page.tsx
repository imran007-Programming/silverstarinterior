import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, MessageCircle, Phone, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { CTABanner } from "@/components/sections/CTABanner";
import { ServiceWorkingSamples } from "@/components/sections/ServiceWorkingSamples";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { getServiceBySlug, services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const whatsappText = `Hello! I would like to book a free site inspection and get a quote for ${service.title}.`;

  return (
    <>
      <PageHero
        eyebrow={service.shortTitle}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      <Section variant="light">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Image + Quick Specs */}
            <FadeIn className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border bg-surface-alt">
                <div className="relative aspect-[16/11] w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 divide-x divide-border border-t border-border bg-white p-5">
                  <div className="pr-4">
                    <p className="text-xs uppercase tracking-wider text-muted">
                      Typical Turnaround
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg font-semibold text-foreground">
                      <Clock className="h-4 w-4 text-brand" />
                      {service.turnaround}
                    </p>
                  </div>
                  <div className="pl-4">
                    <p className="text-xs uppercase tracking-wider text-muted">
                      Pricing
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg font-semibold text-foreground">
                      <Sparkles className="h-4 w-4 text-brand" />
                      {service.startingPrice}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Details */}
            <FadeIn delay={0.1} className="lg:col-span-6">
              <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                What&apos;s Included
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {service.description}
              </p>

              <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-dark">
                  Service Scope
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Why Clients Love This Service
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={getWhatsAppUrl(whatsappText)}
                  variant="whatsapp"
                  size="lg"
                  external
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Quote via WhatsApp</span>
                </Button>
                <Button href={siteConfig.phoneHref} variant="outline" size="lg">
                  <Phone className="h-4 w-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Service-specific Working Samples */}
      <ServiceWorkingSamples category={service.title} />

      {/* Related Services */}
      <Section variant="muted">
        <Container>
          <SectionHeader
            eyebrow="Explore More"
            title="Related Interior Services"
            description="Combine multiple services in one visit for seamless color matching and faster completion."
          />
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((related) => (
              <StaggerItem key={related.slug} className="h-full">
                <ServiceCard service={related} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </Section>

      <CTABanner
        title={`Need ${service.title}?`}
        whatsappMessage={whatsappText}
      />
    </>
  );
}
