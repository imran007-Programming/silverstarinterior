import type { Project } from "@/types/service";

export interface BilingualProject extends Project {
  slug: string;
  serviceSlug: string;
  titleAr: string;
  locationAr: string;
  summaryAr: string;
  details: string;
  detailsAr: string;
  completionTime: string;
  completionTimeAr: string;
  highlights: string[];
  highlightsAr: string[];
  gallery: string[];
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
    slug: "natural-oak-waterproof-spc-lusail",
    serviceSlug: "waterproof-floor-spc",
    title: "Natural Oak Waterproof SPC Flooring",
    titleAr: "أرضيات SPC مقاومة للماء بلون البلوط الطبيعي",
    category: "Waterproof Floor SPC",
    location: "Lusail Residence",
    locationAr: "سكن لوسيل",
    image: "/floor/1798734474135.jpg.jpeg",
    summary:
      "Waterproof click-lock SPC oak flooring with acoustic underlay and matching skirting completed in 2 days.",
    summaryAr:
      "أرضيات SPC بلوط مقاومة للماء بنظام الكليك لوك مع عازل صوتي ونعلات مطابقة تم إنجازها في يومين.",
    details:
      "Our installation team transformed an open-plan Lusail apartment using 100% waterproof Stone Plastic Composite (SPC) natural oak planks. Installed directly over existing ceramic tiles with high-density acoustic padding and color-matched waterproof skirting, the project required zero demolition and was handed over spotless in 48 hours.",
    detailsAr:
      "قام فريق التركيب لدينا بتحويل شقة مفتوحة في لوسيل باستخدام ألواح SPC مقاومة للماء 100% بلون البلوط الطبيعي. تم التركيب مباشرة فوق السيراميك الموجود مع عازل صوتي عالي الكثافة ونعلات مطابقة مقاومة للماء بدون أي تكسير وتم التسليم نظيفاً بالكامل خلال 48 ساعة.",
    completionTime: "2 Days",
    completionTimeAr: "يومان",
    highlights: [
      "100% waterproof rigid stone-polymer core",
      "Zero floor demolition — installed directly over existing tiles",
      "Acoustic sound-dampening underlay throughout",
      "Color-matched waterproof skirting & door threshold trims",
    ],
    highlightsAr: [
      "قلب حجري بوليمري صلب مقاوم للماء 100%",
      "بدون تكسير — تركيب مباشر فوق البلاط الموجود",
      "طبقة عازلة للصوت عالية الكثافة بالكامل",
      "نعلات مطابقة مقاومة للماء وحواف أبواب أنيقة",
    ],
    gallery: [
      "/floor/1798734472405.jpg.jpeg",
      "/floor/1798734476426.jpg.jpeg",
      "/floor/1798734478304.jpg.jpeg",
    ],
  },
  {
    id: "p2",
    slug: "plush-staircase-carpet-al-waab",
    serviceSlug: "floor-carpet",
    title: "Plush Wall-to-Wall Staircase Carpet",
    titleAr: "سجاد وموكيت فاخر كامل للدرج",
    category: "Floor Carpet",
    location: "Al Waab Villa",
    locationAr: "فيلا الوعب",
    image: "/home carpet/IMG-20261231-WA0277.jpg.jpeg",
    summary:
      "Soft cream velvet-pile carpet installed across villa staircase and hallway with dense underlay.",
    summaryAr:
      "موكيت مخملي ناعم باللون الكريمي تم تركيبه على درج الفيلا والممر مع لباد عالي الكثافة.",
    details:
      "For this family villa in Al Waab, we supplied and custom-fitted thick plush beige carpet across the entire multi-level staircase and upper landing. Finished with high-density cushioned underlay and sleek gold stair trims for quiet footsteps, safety, and lasting comfort.",
    detailsAr:
      "لهذه الفيلا العائلية في الوعب، قمنا بتوريد وتفصيل موكيت بيج فاخر وسميك على كامل الدرج والممرات العلوية، مع طبقة لباد مبطنة عالية الكثافة وحواف درج ذهبية أنيقة لتوفير الهدوء والأمان والراحة الدائمة.",
    completionTime: "1 Day",
    completionTimeAr: "يوم واحد",
    highlights: [
      "Thick plush velvet-pile stain-resistant carpet",
      "High-density cushioned underlay for soft grip",
      "Precision step-by-step stretching and seamless edges",
      "Luxury brushed gold stair transition trim",
    ],
    highlightsAr: [
      "موكيت مخملي سميك وناعم مقاوم للبقع",
      "لباد مبطن عالي الكثافة لراحة وثبات ممتاز",
      "شد وتثبيت دقيق درجة بدرجة بدون فواصل ظاهرة",
      "حواف درج ذهبية فاخرة لتشطيب مثالي",
    ],
    gallery: [
      "/home carpet/IMG-20261231-WA0271.jpg.jpeg",
      "/home carpet/IMG-20261231-WA0137.jpg.jpeg",
      "/home carpet/IMG-20261231-WA0108.jpg.jpeg",
    ],
  },
  {
    id: "p9",
    slug: "cushioned-mosjid-carpet-al-wakrah",
    serviceSlug: "mosjid-carpet",
    title: "Gold-Border Cushioned Mosjid Carpet",
    titleAr: "سجاد مساجد مبطن بإطار ذهبي",
    category: "Mosjid Carpet",
    location: "Al Wakrah Prayer Hall",
    locationAr: "قاعة صلاة الوكرة",
    image: "/mosjid carpet/IMG-20261231-WA0483.jpg.jpeg",
    summary:
      "High-density cushioned prayer hall carpet with crisp gold border alignment and thick underlay.",
    summaryAr:
      "سجاد قاعة صلاة مبطن عالي الكثافة بإطار ذهبي دقيق وطبقة لباد سميكة مريحة.",
    details:
      "A complete prayer hall carpeting project in Al Wakrah featuring Turkish anti-static mosque carpet with clear aligned saf rows and thick 14mm orthopedic cushioning underneath. Every roll was laser-aligned toward the Qibla and custom-trimmed neatly around columns and mihrab borders.",
    detailsAr:
      "مشروع فرش كامل لقاعة صلاة في الوكرة باستخدام سجاد مساجد تركي مضاد للكهرباء الساكنة بصفوف متراصة بدقة مع طبقة لباد طبي بسماكة 14 مم. تمت محاذاة كل رول بالليزر نحو القبلة مع قص متقن حول الأعمدة وإطارات المحراب.",
    completionTime: "2 Days",
    completionTimeAr: "يومان",
    highlights: [
      "100% Turkish high-density anti-static mosque weave",
      "14mm orthopedic cushioned underlay for sujood comfort",
      "Laser-aligned straight saf rows toward Qibla",
      "Invisible seams and clean cutting around pillars",
    ],
    highlightsAr: [
      "نسج تركي 100% عالي الكثافة ومضاد للكهرباء الساكنة",
      "لباد طبي مبطن بسماكة 14 مم لراحة الركبتين أثناء السجود",
      "محاذاة دقيقة لصفوف الصلاة بالليزر نحو القبلة",
      "توصيلات غير مرئية وقص متقن حول الأعمدة",
    ],
    gallery: [
      "/mosjid carpet/IMG-20261231-WA0484.jpg.jpeg",
      "/mosjid carpet/IMG-20261231-WA0485.jpg.jpeg",
      "/mosjid carpet/IMG-20261231-WA0488.jpg.jpeg",
    ],
  },
  {
    id: "p3",
    slug: "remote-control-wave-curtains-the-pearl",
    serviceSlug: "curtains",
    title: "Remote Control Motorized Wave Curtains",
    titleAr: "ستائر ويف كهربائية بالريموت كنترول",
    category: "Curtains",
    location: "The Pearl Apartment",
    locationAr: "شقة اللؤلؤة",
    image: "/curtains/1798734414847.jpg.jpeg",
    summary:
      "Double-track remote control motorized sheer and thermal blackout curtains tailored for wide windows.",
    summaryAr:
      "ستائر شيفون وبلاك أوت عازلة للحرارة بمسار كهربائي يعمل بالريموت كنترول مفصلة للنوافذ الواسعة.",
    details:
      "Tailored floor-to-ceiling double-layer ripple-fold wave curtains installed in a panoramic sea-view apartment at The Pearl. Equipped with silent motorized tracks controlled via multi-channel remote, pairing airy white sheer with 100% thermal blackout drapery.",
    detailsAr:
      "ستائر ويف مزدوجة من السقف إلى الأرض تم تفصيلها وتركيبها في شقة بإطلالة بانورامية في اللؤلؤة. مزودة بمسارات كهربائية صامتة تعمل بالريموت كنترول وتجمع بين الشيفون الأبيض الناعم وبلاك أوت عازل للحرارة 100%.",
    completionTime: "3 Days",
    completionTimeAr: "3 أيام",
    highlights: [
      "Silent remote-control motorized ceiling tracks",
      "100% triple-weave thermal blackout heat protection",
      "Uniform hotel-style ripple-fold wave pleating",
      "Laser-measured floor-to-ceiling precision fit",
    ],
    highlightsAr: [
      "مسارات سقف كهربائية صامتة بالريموت كنترول",
      "بلاك أوت حراري ثلاثي النسج يحجب الشمس والحرارة 100%",
      "تموجات ويف متناسقة بطراز الفنادق الفاخرة",
      "مقاسات بالليزر لتناسق مثالي من السقف إلى الأرض",
    ],
    gallery: [
      "/curtains/1798734407777.jpg.jpeg",
      "/curtains/1798734441793.jpg.jpeg",
      "/curtains/1798734445721.jpg.jpeg",
    ],
  },
  {
    id: "p4",
    slug: "royal-velvet-arabic-majlis-west-bay",
    serviceSlug: "arabic-majlis-sofa",
    title: "Royal Velvet Arabic Majlis Seating",
    titleAr: "مجلس عربي مخملي ملكي فاخر",
    category: "Arabic Majlis Sofa",
    location: "West Bay Villa",
    locationAr: "فيلا الخليج الغربي",
    image: "/arabic majlis/arabic-majlis-tufted-velvet.jpeg",
    summary:
      "Custom 14-seater U-shape Arabic Majlis sofa with high-density orthopedic foam and embroidered cushions.",
    summaryAr:
      "مجلس عربي تفصيل حرف U يتسع لـ 14 شخصاً بإسفنج طبي عالي الكثافة ووسائد مطرزة.",
    details:
      "Handcrafted in our Al Wakrah workshop for a formal West Bay guest Majlis, this bespoke U-shape seating set features 40-density orthopedic foam, stain-resistant Turkish tufted velvet, and matching bolsters tailored to the exact perimeter of the hall.",
    detailsAr:
      "مصنوع يدوياً في ورشتنا بالوكرة لمجلس ضيوف رسمي في الخليج الغربي، يتميز هذا المجلس المصمم على شكل حرف U بإسفنج طبي بكثافة 40 ومخمل تركي كابتونيه مقاوم للبقع مع مساند ووسائد مطابقة تماماً لمحيط الصالة.",
    completionTime: "5 Days",
    completionTimeAr: "5 أيام",
    highlights: [
      "Custom U-shape layout maximizing guest seating",
      "40-density long-lasting orthopedic seating foam",
      "Stain-resistant Turkish velvet & tufted backrest",
      "Matching armrests, bolsters & embroidered cushions",
    ],
    highlightsAr: [
      "تصميم حرف U مخصص لأكبر سعة لاستقبال الضيوف",
      "إسفنج طبي بكثافة 40 يدوم طويلاً بدون هبوط",
      "مخمل تركي مقاوم للبقع وظهر بتنجيد كابتونيه فاخر",
      "مساند أذرع ووسائد مطرزة متناسقة بالكامل",
    ],
    gallery: [
      "/arabic majlis/arabic-majlis-u-shape-villa.jpeg",
      "/arabic majlis/arabic-majlis-royal-navy-velvet.jpeg",
      "/arabic majlis/arabic-majlis-grey-wooden-frame-set.jpeg",
    ],
  },
  {
    id: "p5",
    slug: "bespoke-modern-sofa-al-duhail",
    serviceSlug: "new-modern-sofa",
    title: "Bespoke Modern Living Room Sofa",
    titleAr: "كنب مودرن تفصيل لغرفة المعيشة",
    category: "New Modern Sofa",
    location: "Al Duhail",
    locationAr: "الدحيل",
    image: "/modern sofa/1798734370430.jpg.jpeg",
    summary:
      "Handcrafted contemporary modern sofa in stain-resistant textured upholstery with solid wood frame.",
    summaryAr:
      "كنب عصري مصنوع يدوياً بقماش مقاوم للبقع وهيكل من الخشب الصلب.",
    details:
      "Built to order for a contemporary villa living room in Al Duhail, this modern sofa set combines a kiln-dried solid hardwood frame, deep ergonomic pocket-spring cushions, and easy-clean textured bouclé upholstery matched to the client's interior palette.",
    detailsAr:
      "تم تصنيعه حسب الطلب لغرفة معيشة عصرية في الدحيل، يجمع هذا الطقم المودرن بين هيكل من الخشب الصلب المعالج ووسائد مريحة بنوابض جيبية وقماش بوكليه سهل التنظيف متناسق مع ألوان ديكور المنزل.",
    completionTime: "6 Days",
    completionTimeAr: "6 أيام",
    highlights: [
      "Kiln-dried solid hardwood structural frame",
      "Easy-clean stain-resistant textured bouclé & linen",
      "Custom dimensions tailored to living room layout",
      "Direct workshop delivery & neat room placement",
    ],
    highlightsAr: [
      "هيكل داخلي من الخشب الصلب الطبيعي المعالج",
      "قماش بوكليه وكتان عصري مقاوم للبقع وسهل التنظيف",
      "مقاسات مخصصة بالكامل لتناسب تصميم الصالة",
      "توصيل وترتيب نظيف مباشرة من ورشتنا",
    ],
    gallery: [
      "/modern sofa/1798734354041.jpg.jpeg",
      "/modern sofa/1798734371823.jpg.jpeg",
      "/modern sofa/1798734373293.jpg.jpeg",
    ],
  },
  {
    id: "p10",
    slug: "tall-fluted-headboard-custom-bed-lusail",
    serviceSlug: "bed",
    title: "Tall Fluted Headboard Custom Bed",
    titleAr: "سرير تفصيل بلوح رأسي طويل مضلع",
    category: "Custom Bed",
    location: "Lusail Villa",
    locationAr: "فيلا لوسيل",
    image: "/bed/IMG-20261231-WA0028.jpg.jpeg",
    summary:
      "Custom king-size upholstered bed with floor-to-ceiling vertical fluted headboard and matching nightstands.",
    summaryAr:
      "سرير تفصيل مقاس كينج منجد مع لوح رأسي مضلع وطاولات جانبية مطابقة.",
    details:
      "Designed to give a Lusail master bedroom a boutique hotel feel, this custom King-size bed features a tall vertically channeled velvet headboard, reinforced squeak-free hardwood base, and color-coordinated bedside accents.",
    detailsAr:
      "صُمم لمنح غرفة نوم رئيسية في لوسيل طابع الفنادق الفاخرة، يتميز هذا السرير التفصيل بمقاس كينج بلوح رأسي طويل مضلع عمودياً بالمخمل وقاعدة خشب صلب معززة بدون أي أصوات مع تنسيق كامل للغرفة.",
    completionTime: "5 Days",
    completionTimeAr: "5 أيام",
    highlights: [
      "King-size reinforced squeak-free solid wood frame",
      "Tall vertical fluted plush velvet headboard",
      "Custom fabric color matched to curtains & carpet",
      "Clean bedroom assembly & packaging removal",
    ],
    highlightsAr: [
      "هيكل خشب صلب معزز مقاس كينج بدون أي أصوات",
      "لوح رأسي طويل مضلع عمودياً منجد بالمخمل الناعم",
      "مطابقة تامة للون القماش مع الستائر والموكيت",
      "تركيب وتجميع نظيف مباشرة داخل غرفة النوم",
    ],
    gallery: [
      "/bed/IMG-20261225-WA0051.jpg.jpeg",
      "/bed/IMG-20261231-WA0153.jpg.jpeg",
      "/bed/IMG-20261231-WA0245.jpg.jpeg",
    ],
  },
  {
    id: "p6",
    slug: "villa-courtyard-artificial-grass-al-wakrah",
    serviceSlug: "artificial-grass-carpet",
    title: "Lush Villa Courtyard Artificial Grass",
    titleAr: "عشب صناعي أخضر لساحة وحديقة الفيلا",
    category: "Artificial Grass Carpet",
    location: "Al Wakrah Villa",
    locationAr: "فيلا الوكرة",
    image: "/Artificial grass carpet/IMG-20261231-WA0071.jpg.jpeg",
    summary:
      "40mm UV-stabilized natural-look artificial turf installed seamlessly across garden patio and play area.",
    summaryAr:
      "عشب صناعي بارتفاع 40 مم مقاوم لأشعة الشمس بمظهر طبيعي تم تركيبه بسلاسة في فناء الحديقة ومنطقة اللعب.",
    details:
      "We transformed a sun-exposed villa courtyard in Al Wakrah into an evergreen outdoor lounge using 40mm multi-tone UV-stabilized artificial turf with perforated drainage backing, invisible seam taping, and clean perimeter cutting.",
    detailsAr:
      "حولنا فناء فيلا مشمس في الوكرة إلى حديقة خضراء دائمة باستخدام عشب صناعي متعدد الدرجات بارتفاع 40 مم مقاوم للأشعة فوق البنفسجية مع قاعدة مثقبة لتصريف المياه وتثبيت مخفي للفواصل.",
    completionTime: "1 Day",
    completionTimeAr: "يوم واحد",
    highlights: [
      "40mm UV-stabilized fade-resistant natural grass blades",
      "Perforated water-drainage backing built for outdoors",
      "Soft, safe & cushioned for children and family seating",
      "Zero watering, mowing, or fertilizer maintenance",
    ],
    highlightsAr: [
      "ألياف عشب طبيعية بارتفاع 40 مم مقاومة للشمس والبهتان",
      "قاعدة مثقبة لتصريف المياه بسرعة للاستخدام الخارجي",
      "ناعم وآمن ومريح للأطفال وجلسات العائلة",
      "بدون الحاجة للري أو القص أو الصيانة المستمرة",
    ],
    gallery: [
      "/Artificial grass carpet/IMG-20261231-WA0068.jpg.jpeg",
      "/Artificial grass carpet/IMG-20261231-WA0155.jpg.jpeg",
      "/Artificial grass carpet/IMG-20261231-WA0162.jpg.jpeg",
    ],
  },
  {
    id: "p7",
    slug: "matte-white-full-height-cabinets-msheireb",
    serviceSlug: "cabinet",
    title: "Matte White Full-Height Custom Cabinets",
    titleAr: "خزائن بيضاء مطفية تفصيل من الأرض للسقف",
    category: "Cabinet",
    location: "Msheireb Residence",
    locationAr: "سكن مشيرب",
    image: "/wall cabinet/IMG-20261224-WA0043.jpg.jpeg",
    summary:
      "Custom floor-to-ceiling matte white cabinets with soft-close drawers and sleek brushed handles.",
    summaryAr:
      "خزائن تفصيل بيضاء مطفية من الأرض للسقف مع أدراج إغلاق هادئ ومقابض أنيقة.",
    details:
      "Bespoke floor-to-ceiling storage cabinets fabricated and fitted in a modern Msheireb residence. Built with moisture-resistant boards, silent soft-close hinges, organized interior shelving, and sleek architectural lines.",
    detailsAr:
      "خزائن تخزين تفصيل من الأرض للسقف تم تصنيعها وتركيبها في سكن عصري بمشيرب. مصنوعة من ألواح مقاومة للرطوبة مع مفصلات إغلاق هادئ وأرفف داخلية منظمة وخطوط معمارية أنيقة.",
    completionTime: "8 Days",
    completionTimeAr: "8 أيام",
    highlights: [
      "Floor-to-ceiling custom fit maximizing wall storage",
      "Premium soft-close hinges & smooth drawer channels",
      "Moisture-resistant easy-clean matte cabinet doors",
      "Tailored internal shelves, rails & optional warm LEDs",
    ],
    highlightsAr: [
      "تفصيل من الأرض للسقف لأقصى استغلال لمساحة الجدار",
      "مفصلات إغلاق هادئ عالية الجودة وأدراج سلسة",
      "أبواب خزائن مطفية مقاومة للرطوبة وسهلة التنظيف",
      "أرفف داخلية منظمة مع خيار إضاءة LED دافئة",
    ],
    gallery: [
      "/wall cabinet/IMG-20261224-WA0041.jpg.jpeg",
      "/wall cabinet/IMG-20261231-WA0132.jpg.jpeg",
      "/wall cabinet/IMG-20261231-WA0147.jpg.jpeg",
    ],
  },
  {
    id: "p8",
    slug: "3d-stone-feature-wallpaper-doha",
    serviceSlug: "wallpaper",
    title: "3D Natural Stone Feature Wall Wallpaper",
    titleAr: "ورق جدران حجري ثلاثي الأبعاد لجدار الديكور",
    category: "Wallpaper",
    location: "Doha Residence",
    locationAr: "سكن الدوحة",
    image: "/walpaper/IMG-20261231-WA0039.jpg.jpeg",
    summary:
      "Washable 3D textured stone wallpaper installed seamlessly across full feature walls.",
    summaryAr:
      "ورق جدران ثلاثي الأبعاد بنقشة الحجر قابل للغسل تم تركيبه بسلاسة على كامل جدران الديكور.",
    details:
      "A clean 1-day feature wall transformation in Doha using washable European 3D textured wallpaper. Installed completely bubble-free with invisible seam alignment and zero paint smell or mess.",
    detailsAr:
      "تجديد نظيف لجدار الديكور خلال يوم واحد في الدوحة باستخدام ورق جدران أوروبي ثلاثي الأبعاد قابل للغسل، تم تركيبه بدون أي فقاعات وبفواصل غير مرئية وبدون أي رائحة طلاء أو فوضى.",
    completionTime: "1 Day",
    completionTimeAr: "يوم واحد",
    highlights: [
      "Washable European & Korean 3D textured vinyl paper",
      "Bubble-free installation with invisible seam matching",
      "1-day room refresh with zero paint odor or mess",
      "Durable wipeable surface ideal for halls & bedrooms",
    ],
    highlightsAr: [
      "ورق جدران فينيل أوروبي وكوري ثلاثي الأبعاد قابل للغسل",
      "تركيب خالٍ من الفقاعات بمحاذاة دقيقة للفواصل",
      "تجديد كامل للغرفة في يوم واحد بدون رائحة أو فوضى",
      "سطح متين قابل للمسح مثالي للصالات وغرف النوم",
    ],
    gallery: [
      "/walpaper/IMG-20261231-WA0037.jpg.jpeg",
      "/walpaper/IMG-20261231-WA0135.jpg.jpeg",
      "/walpaper/IMG-20261231-WA0145.jpg.jpeg",
    ],
  },
];

export function getProjectBySlug(slug: string): BilingualProject | undefined {
  return projects.find((project) => project.slug === slug);
}
