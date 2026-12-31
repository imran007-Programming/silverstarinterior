import type { Metadata } from "next";
import { WorkingSamplePageClient } from "@/components/pages/WorkingSamplePageClient";

export const metadata: Metadata = {
  title: "Working Sample | نماذج أعمالنا",
  description:
    "Browse real working sample photos of our Waterproof Floor SPC, Floor Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Artificial Grass Carpet, Kitchen Cabinet, and Wallpaper installations.",
};

export default function WorkingSamplePage() {
  return <WorkingSamplePageClient />;
}
