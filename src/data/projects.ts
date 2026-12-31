import type { Project } from "@/types/service";

export interface BilingualProject extends Project {
  titleAr: string;
  locationAr: string;
  summaryAr: string;
}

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

export const projects: BilingualProject[] = [
  {
    id: "p1",
    title: "Natural Oak Waterproof SPC Flooring",
    titleAr: "أرضيات SPC مقاومة للماء بلون البلوط الطبيعي",
    category: "Waterproof Floor SPC",
    location: "Lusail Residence",
    locationAr: "سكن لوسيل",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.32 AM.jpeg",
    summary:
      "Waterproof click-lock SPC oak flooring with acoustic underlay and matching skirting completed in 2 days.",
    summaryAr:
      "أرضيات SPC بلوط مقاومة للماء بنظام الكليك لوك مع عازل صوتي ونعلات مطابقة تم إنجازها في يومين.",
  },
  {
    id: "p2",
    title: "Plush Wall-to-Wall Bedroom Carpet",
    titleAr: "سجاد وموكيت فاخر كامل لغرف النوم",
    category: "Floor Carpet",
    location: "Al Waab Villa",
    locationAr: "فيلا الوعب",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.09 PM.jpeg",
    summary:
      "Soft cream velvet-pile carpet installed across master suite and family hallway with dense underlay.",
    summaryAr:
      "موكيت مخملي ناعم باللون الكريمي تم تركيبه في الجناح الرئيسي والممر العائلي مع لباد عالي الكثافة.",
  },
  {
    id: "p3",
    title: "Floor-to-Ceiling Wave Blackout Curtains",
    titleAr: "ستائر بلاك أوت ويف من السقف إلى الأرض",
    category: "Curtains",
    location: "The Pearl Apartment",
    locationAr: "شقة اللؤلؤة",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.13 AM.jpeg",
    summary:
      "Double-track motorized sheer and thermal blackout curtains tailored for panoramic living room windows.",
    summaryAr:
      "ستائر شيفون وبلاك أوت عازلة للحرارة بمسار مزدوج كهربائي مفصلة لنوافذ الصالة البانورامية.",
  },
  {
    id: "p4",
    title: "Royal Velvet Arabic Majlis Seating",
    titleAr: "مجلس عربي مخملي ملكي فاخر",
    category: "Arabic Majlis Sofa",
    location: "West Bay Villa",
    locationAr: "فيلا الخليج الغربي",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.12 AM.jpeg",
    summary:
      "Custom 14-seater U-shape Arabic Majlis sofa with high-density orthopedic foam and embroidered cushions.",
    summaryAr:
      "مجلس عربي تفصيل حرف U يتسع لـ 14 شخصاً بإسفنج طبي عالي الكثافة ووسائد مطرزة.",
  },
  {
    id: "p5",
    title: "Bespoke L-Shape Modern Living Sofa",
    titleAr: "كنب مودرن تفصيل حرف L لغرفة المعيشة",
    category: "New Modern Sofa",
    location: "Al Duhail",
    locationAr: "الدحيل",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.08 PM.jpeg",
    summary:
      "Handcrafted contemporary L-shape sectional in stain-resistant linen upholstery with solid wood frame.",
    summaryAr:
      "كنب زاوية عصري حرف L مصنوع يدوياً بقماش كتان مقاوم للبقع وهيكل من الخشب الصلب.",
  },
  {
    id: "p6",
    title: "Lush Villa Courtyard Artificial Grass",
    titleAr: "عشب صناعي أخضر لساحة وحديقة الفيلا",
    category: "Artificial Grass Carpet",
    location: "Al Wakrah Villa",
    locationAr: "فيلا الوكرة",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.31 AM.jpeg",
    summary:
      "40mm UV-stabilized natural-look artificial turf installed seamlessly across garden patio and play area.",
    summaryAr:
      "عشب صناعي بارتفاع 40 مم مقاوم لأشعة الشمس بمظهر طبيعي تم تركيبه بسلاسة في فناء الحديقة ومنطقة اللعب.",
  },
  {
    id: "p7",
    title: "Matte Sand & Oak Modular Kitchen Cabinets",
    titleAr: "خزائن مطابخ عصرية بلون رملي مطفي وخشب البلوط",
    category: "Kitchen Cabinet",
    location: "Msheireb Residence",
    locationAr: "سكن مشيرب",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.11 PM.jpeg",
    summary:
      "Moisture-resistant custom kitchen cabinetry with soft-close drawers, tall pantry, and warm LED lighting.",
    summaryAr:
      "خزائن مطابخ تفصيل مقاومة للرطوبة مع أدراج إغلاق هادئ (سوفت كلوز) وخزانة مؤن طويلة وإضاءة LED دافئة.",
  },
  {
    id: "p8",
    title: "Textured Linen Feature Wall Wallpaper",
    titleAr: "ورق جدران بملمس الكتان لجدار الديكور",
    category: "Wallpaper",
    location: "Doha Residence",
    locationAr: "سكن الدوحة",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.28 AM.jpeg",
    summary:
      "Washable Italian textured vinyl wallpaper installed seamlessly across master bedroom feature walls.",
    summaryAr:
      "ورق جدران فينيل إيطالي بملمس بارز قابل للغسل تم تركيبه بسلاسة على جدران غرفة النوم الرئيسية.",
  },
];
