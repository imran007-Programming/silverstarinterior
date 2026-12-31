import { FadeIn } from "@/components/animations/FadeIn";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whyChooseUs } from "@/data/site";

export function WhyChooseUsSection() {
  return (
    <Section variant="light">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Visual */}
          <FadeIn className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-alt">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
                alt="Crafted interior living room"
                sizes="(max-width: 1024px) 100vw, 42vw"
                offset={35}
                className="aspect-[4/5] w-full"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-dark/90 p-5 text-white backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-light">
                  Zero-Risk Consultation
                </p>
                <p className="mt-1 font-serif text-lg font-semibold">
                  Free Home Visit &amp; Material Catalog Review
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Compare fabrics, wallpapers, and wood samples right in your
                  own room before deciding.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right Feature Grid */}
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow="Why Choose Us"
              title="Built Around Quality, Clarity & Respect for Your Home"
              description="We combine skilled traditional craftsmanship with modern interior materials so every finish looks refined and stands up to daily living."
              className="mb-8 lg:mb-10"
            />

            <StaggerContainer className="grid gap-5 sm:grid-cols-2">
              {whyChooseUs.map((feature) => (
                <StaggerItem key={feature.title}>
                  <FeatureCard feature={feature} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </Container>
    </Section>
  );
}
