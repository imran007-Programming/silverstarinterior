import type { Metadata } from "next";
import { PortfolioPageClient } from "@/components/pages/PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio | معرض الأعمال",
  description:
    "View our completed home decor, SPC flooring, carpet, curtains, Arabic Majlis, modern sofa, artificial grass, kitchen cabinet, and wallpaper transformations.",
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
