import { ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

interface ServicesSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  limit?: number;
  showViewAll?: boolean;
  variant?: "light" | "muted";
}

export function ServicesSection({
  eyebrow = "Our Expertise",
  title = "Complete Home & Office Decor Services",
  description = "Everything you need to refresh, repair, or completely transform your interior spaces — handled under one roof.",
  limit,
  showViewAll = false,
  variant = "muted",
}: ServicesSectionProps) {
  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <Section id="services" variant={variant}>
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedServices.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {showViewAll && (
          <div className="mt-12 text-center">
            <Button href="/services" variant="secondary" size="lg">
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
