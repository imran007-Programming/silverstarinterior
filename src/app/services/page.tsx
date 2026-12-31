import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our 8 specialized home and office decor services: Waterproof Floor SPC, Floor Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Artificial Grass Carpet, Kitchen Cabinet, and Wallpaper.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Tailored Home & Office Decor Services"
        description="Every service includes a free on-site measurement, curated sample books brought to your door, and transparent fixed pricing."
        breadcrumbs={[{ label: "Services" }]}
      />
      <ServicesSection
        eyebrow="Full Catalog"
        title="Choose the Service You Need"
        description="Click any service below to explore included features, turnaround times, and request a custom quote."
        variant="muted"
      />
      <ProcessSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}
