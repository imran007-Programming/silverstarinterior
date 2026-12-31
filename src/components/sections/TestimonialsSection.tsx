import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { testimonials } from "@/data/site";

export function TestimonialsSection() {
  return (
    <Section variant="muted">
      <Container>
        <SectionHeader
          eyebrow="Client Stories"
          title="Trusted by Homeowners & Businesses"
          description="Real feedback from families and offices who upgraded their interiors with our team."
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id} className="h-full">
              <TestimonialCard testimonial={testimonial} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
