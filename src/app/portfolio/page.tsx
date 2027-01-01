import type { Metadata } from "next";
import { PortfolioPageClient } from "@/components/pages/PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio | معرض الأعمال",
  description:
    "View our completed Qatar villa, mosque, and office projects: Waterproof SPC flooring, Floor Carpet, Mosjid Carpet, Remote Control Curtains, Arabic Majlis, Modern Sofa, Custom Bed, Artificial Grass, Cabinet, and Wallpaper.",
  alternates: {
    canonical: "/portfolio/",
  },
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
