import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { CTABanner } from "@/components/sections/CTABanner";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { stats } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our skilled craftsmen, transparent pricing, and 5+ years of experience transforming homes and offices.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Craftsmanship That Feels Like Home"
        description="With over 5 years of hands-on interior finishing experience, we help homeowners and businesses upgrade their spaces cleanly, reliably, and transparently."
        breadcrumbs={[{ label: "About" }]}
      />

      <Section variant="muted">
        <Container>
          <FadeIn className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm"
              >
                <p className="font-serif text-3xl font-bold text-brand-dark sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </FadeIn>
        </Container>
      </Section>

      <WhyChooseUsSection />
      <ProcessSection />
      <CTABanner />
    </>
  );
}
