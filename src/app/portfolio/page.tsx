import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "View our completed home decor, upholstery, curtains, TV media walls, wallpaper, painting, and flooring transformations.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Completed Interior Transformations"
        description="Filter by service category to explore our craftsmanship across residential villas, apartments, and offices."
        breadcrumbs={[{ label: "Portfolio" }]}
      />
      <PortfolioSection showFilter variant="light" />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
