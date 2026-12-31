export interface JournalPost {
  id: string;
  date: string;
  category: string;
  title: string;
  image: string;
  href: string;
}

export const journalPosts: JournalPost[] = [
  {
    id: "j1",
    date: "DECEMBER 21, 2026",
    category: "ARABIC MAJLIS & SOFAS",
    title: "How to Choose the Ideal Foam Density & Velvet for Your Arabic Majlis",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    href: "/services/arabic-majlis-sofa",
  },
  {
    id: "j2",
    date: "DECEMBER 12, 2026",
    category: "WATERPROOF FLOOR SPC",
    title: "Why Waterproof SPC Flooring Outperforms Traditional Wood in Humid Climates",
    image:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=900&q=80",
    href: "/services/waterproof-floor-spc",
  },
  {
    id: "j3",
    date: "DECEMBER 04, 2026",
    category: "CURTAINS & INTERIORS",
    title: "Double-Layer Wave Blackout Curtains: Keeping Villas Cool & Serene",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    href: "/services/curtains",
  },
];
