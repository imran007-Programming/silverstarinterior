import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact & Free Site Visit | اتصل بنا",
  description:
    "Book a free 24/7 on-site inspection and quotation across Qatar for Waterproof Floor SPC, Floor Carpet, Mosjid Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Custom Bed, Artificial Grass, Cabinet, and Wallpaper.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
