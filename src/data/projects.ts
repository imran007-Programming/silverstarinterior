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
  "Mosjid Carpet",
  "Curtains",
  "Arabic Majlis Sofa",
  "New Modern Sofa",
  "Custom Bed",
  "Artificial Grass Carpet",
  "Cabinet",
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
    image: "/working sample/spc-light-natural-oak.jpeg",
    summary:
      "Waterproof click-lock SPC oak flooring with acoustic underlay and matching skirting completed in 2 days.",
    summaryAr:
      "أرضيات SPC بلوط مقاومة للماء بنظام الكليك لوك مع عازل صوتي ونعلات مطابقة تم إنجازها في يومين.",
  },
  {
    id: "p2",
    title: "Plush Wall-to-Wall Staircase Carpet",
    titleAr: "سجاد وموكيت فاخر كامل للدرج",
    category: "Floor Carpet",
    location: "Al Waab Villa",
    locationAr: "فيلا الوعب",
    image: "/working sample/floor-carpet-plush-beige-staircase-wide.jpeg",
    summary:
      "Soft cream velvet-pile carpet installed across villa staircase and hallway with dense underlay.",
    summaryAr:
      "موكيت مخملي ناعم باللون الكريمي تم تركيبه على درج الفيلا والممر مع لباد عالي الكثافة.",
  },
  {
    id: "p9",
    title: "Gold-Border Cushioned Mosjid Carpet",
    titleAr: "سجاد مساجد مبطن بإطار ذهبي",
    category: "Mosjid Carpet",
    location: "Al Wakrah Prayer Hall",
    locationAr: "قاعة صلاة الوكرة",
    image: "/masjid_carpets/Gemini_Generated12.jpeg",
    summary:
      "High-density cushioned prayer hall carpet with crisp gold border alignment and thick underlay.",
    summaryAr:
      "سجاد قاعة صلاة مبطن عالي الكثافة بإطار ذهبي دقيق وطبقة لباد سميكة مريحة.",
  },
  {
    id: "p3",
    title: "Remote Control Motorized Wave Curtains",
    titleAr: "ستائر ويف كهربائية بالريموت كنترول",
    category: "Curtains",
    location: "The Pearl Apartment",
    locationAr: "شقة اللؤلؤة",
    image: "/working sample/curtains-grey-wave-double-window.jpeg",
    summary:
      "Double-track remote control motorized sheer and thermal blackout curtains tailored for wide windows.",
    summaryAr:
      "ستائر شيفون وبلاك أوت عازلة للحرارة بمسار كهربائي يعمل بالريموت كنترول مفصلة للنوافذ الواسعة.",
  },
  {
    id: "p4",
    title: "Royal Velvet Arabic Majlis Seating",
    titleAr: "مجلس عربي مخملي ملكي فاخر",
    category: "Arabic Majlis Sofa",
    location: "West Bay Villa",
    locationAr: "فيلا الخليج الغربي",
    image: "/working sample/arabic-majlis-tufted-velvet.jpeg",
    summary:
      "Custom 14-seater U-shape Arabic Majlis sofa with high-density orthopedic foam and embroidered cushions.",
    summaryAr:
      "مجلس عربي تفصيل حرف U يتسع لـ 14 شخصاً بإسفنج طبي عالي الكثافة ووسائد مطرزة.",
  },
  {
    id: "p5",
    title: "Bespoke Modern Living Room Sofa",
    titleAr: "كنب مودرن تفصيل لغرفة المعيشة",
    category: "New Modern Sofa",
    location: "Al Duhail",
    locationAr: "الدحيل",
    image: "/working sample/modern-sofa-sage-green-long.jpeg",
    summary:
      "Handcrafted contemporary modern sofa in stain-resistant textured upholstery with solid wood frame.",
    summaryAr:
      "كنب عصري مصنوع يدوياً بقماش مقاوم للبقع وهيكل من الخشب الصلب.",
  },
  {
    id: "p10",
    title: "Tall Fluted Headboard Custom Bed",
    titleAr: "سرير تفصيل بلوح رأسي طويل مضلع",
    category: "Custom Bed",
    location: "Lusail Villa",
    locationAr: "فيلا لوسيل",
    image: "/working sample/bed-tall-headboard-grey.jpeg",
    summary:
      "Custom king-size upholstered bed with floor-to-ceiling vertical fluted headboard and matching nightstands.",
    summaryAr:
      "سرير تفصيل مقاس كينج منجد مع لوح رأسي مضلع وطاولات جانبية مطابقة.",
  },
  {
    id: "p6",
    title: "Lush Villa Courtyard Artificial Grass",
    titleAr: "عشب صناعي أخضر لساحة وحديقة الفيلا",
    category: "Artificial Grass Carpet",
    location: "Al Wakrah Villa",
    locationAr: "فيلا الوكرة",
    image: "/working sample/artificial-grass-villa-courtyard.jpeg",
    summary:
      "40mm UV-stabilized natural-look artificial turf installed seamlessly across garden patio and play area.",
    summaryAr:
      "عشب صناعي بارتفاع 40 مم مقاوم لأشعة الشمس بمظهر طبيعي تم تركيبه بسلاسة في فناء الحديقة ومنطقة اللعب.",
  },
  {
    id: "p7",
    title: "Matte White Full-Height Custom Cabinets",
    titleAr: "خزائن بيضاء مطفية تفصيل من الأرض للسقف",
    category: "Cabinet",
    location: "Msheireb Residence",
    locationAr: "سكن مشيرب",
    image: "/working sample/kitchen-cabinet-matte-white-full-height.jpeg",
    summary:
      "Custom floor-to-ceiling matte white cabinets with soft-close drawers and sleek brushed handles.",
    summaryAr:
      "خزائن تفصيل بيضاء مطفية من الأرض للسقف مع أدراج إغلاق هادئ ومقابض أنيقة.",
  },
  {
    id: "p8",
    title: "3D Natural Stone Feature Wall Wallpaper",
    titleAr: "ورق جدران حجري ثلاثي الأبعاد لجدار الديكور",
    category: "Wallpaper",
    location: "Doha Residence",
    locationAr: "سكن الدوحة",
    image: "/working sample/wallpaper-3d-stone-corner-wall.jpeg",
    summary:
      "Washable 3D textured stone wallpaper installed seamlessly across full feature walls.",
    summaryAr:
      "ورق جدران ثلاثي الأبعاد بنقشة الحجر قابل للغسل تم تركيبه بسلاسة على كامل جدران الديكور.",
  },
];
