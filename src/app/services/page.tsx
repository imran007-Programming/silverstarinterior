import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "Our Services | خدماتنا",
  description:
    "Explore our 8 specialized home and office decor services: Waterproof Floor SPC, Floor Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Artificial Grass Carpet, Kitchen Cabinet, and Wallpaper.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
