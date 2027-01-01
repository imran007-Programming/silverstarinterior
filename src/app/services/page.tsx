import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "Our Services | خدماتنا",
  description:
    "Explore our 10 specialized interior & decor services in Qatar: Waterproof Floor SPC, Floor Carpet, Mosjid Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Custom Bed, Artificial Grass Carpet, Cabinet, and Wallpaper.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
