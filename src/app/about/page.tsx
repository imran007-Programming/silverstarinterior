import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | من نحن",
  description:
    "Learn about our skilled craftsmen, transparent pricing, and 10+ years of experience transforming homes and offices.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
