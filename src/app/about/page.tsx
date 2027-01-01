import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | من نحن",
  description:
    "Learn about Silver Star Interior in Al Wakrah, Qatar — skilled master craftsmen, transparent pricing, 24/7 service, and 10+ years of experience transforming villas, mosques, and offices.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
