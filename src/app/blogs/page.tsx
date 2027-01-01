import type { Metadata } from "next";
import { BlogsPageClient } from "@/components/pages/BlogsPageClient";

export const metadata: Metadata = {
  title: "Interior Guides & Blogs | المدونة",
  description:
    "Expert interior design guides on Waterproof SPC Flooring, Mosjid Carpets, Remote Control Curtains, Arabic Majlis Sofas, Custom Beds, Artificial Grass, and Cabinets in Qatar.",
  alternates: {
    canonical: "/blogs/",
  },
};

export default function BlogsPage() {
  return <BlogsPageClient />;
}
