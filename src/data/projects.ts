import type { Project } from "@/types/service";

export const projectCategories = [
  "All",
  "Waterproof Floor SPC",
  "Floor Carpet",
  "Curtains",
  "Arabic Majlis Sofa",
  "New Modern Sofa",
  "Artificial Grass Carpet",
  "Kitchen Cabinet",
  "Wallpaper",
] as const;

export const projects: Project[] = [
  {
    id: "p1",
    title: "Natural Oak Waterproof SPC Flooring",
    category: "Waterproof Floor SPC",
    location: "Lusail Residence",
    image:
      "/working sample/WhatsApp Image 2026-12-31 at 10.47.32 AM.jpeg",
    summary:
      "Waterproof click-lock SPC oak flooring with acoustic underlay and matching skirting completed in 2 days.",
  },
  {
    id: "p2",
    title: "Plush Wall-to-Wall Bedroom Carpet",
    category: "Floor Carpet",
    location: "Al Waab Villa",
    image:
      "/working sample/WhatsApp Image 2026-12-30 at 6.03.09 PM.jpeg",
    summary:
      "Soft cream velvet-pile carpet installed across master suite and family hallway with dense underlay.",
  },
  {
    id: "p3",
    title: "Floor-to-Ceiling Wave Blackout Curtains",
    category: "Curtains",
    location: "The Pearl Apartment",
    image:
      "/working sample/WhatsApp Image 2026-12-31 at 10.47.13 AM.jpeg",
    summary:
      "Double-track motorized sheer and thermal blackout curtains tailored for panoramic living room windows.",
  },
  {
    id: "p4",
    title: "Royal Velvet Arabic Majlis Seating",
    category: "Arabic Majlis Sofa",
    location: "West Bay Villa",
    image:
      "/working sample/WhatsApp Image 2026-12-31 at 10.47.12 AM.jpeg",
    summary:
      "Custom 14-seater U-shape Arabic Majlis sofa with high-density orthopedic foam and embroidered cushions.",
  },
  {
    id: "p5",
    title: "Bespoke L-Shape Modern Living Sofa",
    category: "New Modern Sofa",
    location: "Al Duhail",
    image:
      "/working sample/WhatsApp Image 2026-12-30 at 6.03.08 PM.jpeg",
    summary:
      "Handcrafted contemporary L-shape sectional in stain-resistant linen upholstery with solid wood frame.",
  },
  {
    id: "p6",
    title: "Lush Villa Courtyard Artificial Grass",
    category: "Artificial Grass Carpet",
    location: "Al Wakrah Villa",
    image:
      "/working sample/WhatsApp Image 2026-12-31 at 10.47.31 AM.jpeg",
    summary:
      "40mm UV-stabilized natural-look artificial turf installed seamlessly across garden patio and play area.",
  },
  {
    id: "p7",
    title: "Matte Sand & Oak Modular Kitchen Cabinets",
    category: "Kitchen Cabinet",
    location: "Msheireb Residence",
    image:
      "/working sample/WhatsApp Image 2026-12-30 at 6.03.11 PM.jpeg",
    summary:
      "Moisture-resistant custom kitchen cabinetry with soft-close drawers, tall pantry, and warm LED lighting.",
  },
  {
    id: "p8",
    title: "Textured Linen Feature Wall Wallpaper",
    category: "Wallpaper",
    location: "Doha Residence",
    image:
      "/working sample/WhatsApp Image 2026-12-31 at 10.47.28 AM.jpeg",
    summary:
      "Washable Italian textured vinyl wallpaper installed seamlessly across master bedroom feature walls.",
  },
];
