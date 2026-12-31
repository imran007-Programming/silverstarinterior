import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact & Free Site Visit | اتصل بنا",
  description:
    "Book a free on-site inspection and quotation for Waterproof Floor SPC, Floor Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Artificial Grass Carpet, Kitchen Cabinet, and Wallpaper.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
