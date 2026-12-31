import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { WorkingSampleGallery } from "@/components/sections/WorkingSampleGallery";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Working Sample",
  description:
    "Browse real working sample photos of our Waterproof Floor SPC, Floor Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Artificial Grass Carpet, Kitchen Cabinet, and Wallpaper installations.",
};

export default function WorkingSamplePage() {
  return (
    <>
      <PageHero
        eyebrow="Real Work Showcase"
        title="Working Samples"
        description="Explore real photos of our completed installations and material samples across all 8 services. Click any photo to inspect full screen or request similar work on WhatsApp."
        breadcrumbs={[{ label: "Working Sample" }]}
      />
      <WorkingSampleGallery />
      <CTABanner
        title="Like What You See? Book a Free Visit"
        description="Send us a photo of your room on WhatsApp or schedule a free on-site measurement with material samples brought to your door."
      />
    </>
  );
}
