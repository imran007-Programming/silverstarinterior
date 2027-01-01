import type { Metadata } from "next";
import { WorkingSamplePageClient } from "@/components/pages/WorkingSamplePageClient";

export const metadata: Metadata = {
  title: "Working Sample | نماذج أعمالنا",
  description:
    "Browse real working sample photos of our Waterproof Floor SPC, Floor Carpet, Mosjid Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Custom Bed, Artificial Grass Carpet, Cabinet, and Wallpaper installations in Qatar.",
  alternates: {
    canonical: "/working-sample/",
  },
};

export default function WorkingSamplePage() {
  return <WorkingSamplePageClient />;
}
