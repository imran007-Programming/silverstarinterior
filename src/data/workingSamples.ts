export interface WorkingSample {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  image: string;
  caption: string;
  captionAr: string;
}

export const workingSampleCategories = [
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

export const workingSamples: WorkingSample[] = [
  // Waterproof Floor SPC (9 samples)
  {
    id: "ws-01",
    title: "Grey Oak Waterproof SPC Living Room",
    titleAr: "أرضيات SPC بلوط رمادي مقاومة للماء للصالة",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.30 AM.jpeg",
    caption:
      "Wide-plank waterproof SPC wood flooring with seamless finish across open living space.",
    captionAr:
      "أرضيات خشبية SPC عريضة مقاومة للماء بتشطيب متجانس عبر صالة المعيشة المفتوحة.",
  },
  {
    id: "ws-02",
    title: "Light Natural Oak Waterproof SPC",
    titleAr: "أرضيات SPC بلوط طبيعي فاتح مقاومة للماء",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.32 AM.jpeg",
    caption:
      "Warm light-oak SPC click-lock flooring installed cleanly for modern apartments.",
    captionAr:
      "أرضيات SPC بلوط فاتح دافئ بنظام الكليك لوك تم تركيبها بنظافة للشقق العصرية.",
  },
  {
    id: "ws-17",
    title: "White Oak SPC with Brass Step Trim",
    titleAr: "أرضيات SPC بلوط أبيض مع حواف درج نحاسية",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.09 AM.jpeg",
    caption:
      "Bright white-washed SPC planks fitted around sunken living area with gold brass edging.",
    captionAr:
      "ألواح SPC باللون الأبيض المشرق تم تركيبها حول جلسة الصالة المنخفضة بحواف نحاسية ذهبية.",
  },
  {
    id: "ws-18",
    title: "Driftwood Grey Waterproof SPC Planks",
    titleAr: "ألواح SPC رمادي خشبي مقاومة للماء",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.18 AM.jpeg",
    caption:
      "Scratch-resistant driftwood grey SPC flooring with matching perimeter skirting.",
    captionAr:
      "أرضيات SPC رمادي خشبي مقاومة للخدش مع نعلات محيطية مطابقة تماماً.",
  },
  {
    id: "ws-19",
    title: "Chevron Oak Waterproof SPC Bedroom",
    titleAr: "أرضيات SPC بلوط شيفرون مقاومة للماء لغرفة النوم",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.47 AM.jpeg",
    caption:
      "Luxury chevron-pattern waterproof SPC flooring installed cleanly in a master bedroom.",
    captionAr:
      "أرضيات SPC فاخرة بنقشة شيفرون مقاومة للماء تم تركيبها بدقة في غرفة نوم رئيسية.",
  },
  {
    id: "ws-20",
    title: "Warm Honey Oak SPC Hallway Floor",
    titleAr: "أرضيات SPC بلوط عسلي دافئ للممرات والصالات",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.33 AM.jpeg",
    caption:
      "Rich honey oak waterproof SPC flooring with clean wall-to-wall skirting finish.",
    captionAr:
      "أرضيات SPC بلوط عسلي غني مقاومة للماء مع تشطيب نعلات نظيف من الجدار للجدار.",
  },
  {
    id: "ws-21",
    title: "Rustic Walnut SPC Staircase Fitting",
    titleAr: "تركيب أرضيات SPC جوز ريفي للدرج",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.35 AM.jpeg",
    caption:
      "Custom-cut waterproof SPC wood planks fitted step-by-step on villa staircase.",
    captionAr:
      "ألواح SPC خشبية مقاومة للماء مقصوصة حسب المقاس ومثبتة درجة بدرجة على درج الفيلا.",
  },
  {
    id: "ws-22",
    title: "Dark Walnut SPC Floor & Staircase",
    titleAr: "أرضيات ودرج SPC بلون الجوز الداكن",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.36 AM.jpeg",
    caption:
      "Seamless dark walnut SPC flooring extending smoothly up modern staircase risers.",
    captionAr:
      "أرضيات SPC جوز داكن متجانسة تمتد بسلاسة على درجات الدرج العصري.",
  },
  {
    id: "ws-23",
    title: "Warm Teak SPC Commercial Office Floor",
    titleAr: "أرضيات SPC خشب ساج دافئ للمكاتب التجارية",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.37 AM.jpeg",
    caption:
      "Heavy-duty waterproof teak SPC flooring designed for rolling chairs and office traffic.",
    captionAr:
      "أرضيات SPC ساج شديدة التحمل ومقاومة للماء مصممة لكراسي المكاتب والحركة اليومية.",
  },

  // Floor Carpet (4 samples)
  {
    id: "ws-04",
    title: "Plush Beige Staircase Floor Carpet",
    titleAr: "موكيت درج فاخر ناعم باللون البيج",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.09 PM.jpeg",
    caption:
      "Precision wall-to-wall beige plush carpet neatly fitted across full villa staircase.",
    captionAr:
      "موكيت بيج فاخر وناعم تم تركيبه بدقة متناهية على كامل درج الفيلا.",
  },
  {
    id: "ws-05",
    title: "Turkish Floor Carpet Sample Catalog",
    titleAr: "كتالوج عينات السجاد والموكيت التركي",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.12 PM.jpeg",
    caption:
      "Imported Turkish high-density carpet textures and shades brought to your home visit.",
    captionAr:
      "خامات وألوان موكيت تركي مستورد عالي الكثافة نحضرها معك أثناء الزيارة المنزلية.",
  },
  {
    id: "ws-24",
    title: "Commercial Blue & Grey Carpet Tiles",
    titleAr: "بلاط سجاد تجاري باللون الأزرق والرمادي",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.16 AM (1).jpeg",
    caption:
      "Durable geometric modular office carpet tiles installed with crisp seam alignment.",
    captionAr:
      "بلاط سجاد مكتبي هندسي متين تم تركيبه بمحاذاة دقيقة وفواصل مرتبة.",
  },
  {
    id: "ws-34",
    title: "Light Grey Woven Wall-to-Wall Carpet",
    titleAr: "موكيت رمادي فاتح منسوج من الجدار إلى الجدار",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.20 AM.jpeg",
    caption:
      "Clean light-grey patterned residential carpet fitted smoothly across bedroom and hall.",
    captionAr:
      "موكيت سكني رمادي فاتح بنقشة هادئة تم تركيبه بسلاسة في الغرفة والصالة.",
  },

  // Curtains (3 samples)
  {
    id: "ws-06",
    title: "Beige Blackout & White Sheer Curtains",
    titleAr: "ستائر بلاك أوت بيج مع شيفون أبيض",
    category: "Curtains",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.13 AM.jpeg",
    caption:
      "Double-layer thermal blackout curtain with soft sheer drape and matching tieback.",
    captionAr:
      "ستارة بلاك أوت عازلة للحرارة بطبقة مزدوجة مع شيفون ناعم وحزام ربط مطابق.",
  },
  {
    id: "ws-07",
    title: "Floor-to-Ceiling Warm Beige Wave Curtains",
    titleAr: "ستائر ويف بيج دافئ من السقف إلى الأرض",
    category: "Curtains",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.14 AM.jpeg",
    caption:
      "Concealed ceiling track with uniform ripple-fold blackout curtains in a modern living room.",
    captionAr:
      "مسار سقف مخفي مع ستائر بلاك أوت بتموجات ويف متناسقة في صالة معيشة عصرية.",
  },
  {
    id: "ws-25",
    title: "Center-Tieback Cream Blackout & Sheer",
    titleAr: "ستائر بلاك أوت كريمي وشيفون بربطة وسطية",
    category: "Curtains",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.11 AM.jpeg",
    caption:
      "Symmetrical pleated cream blackout curtains layered over full-width white sheer.",
    captionAr:
      "ستائر بلاك أوت كريمي بكسرات متناظرة فوق شيفون أبيض بعرض الجدار بالكامل.",
  },

  // Arabic Majlis Sofa (4 samples)
  {
    id: "ws-08",
    title: "U-Shape Villa Arabic Majlis & Curtains",
    titleAr: "مجلس عربي حرف U للفيلا مع ستائر متناسقة",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.07 PM.jpeg",
    caption:
      "Full-room custom U-shape Arabic Majlis seating with wood base and matching wave curtains.",
    captionAr:
      "مجلس عربي تفصيل حرف U لكامل الغرفة بقاعدة خشبية مع ستائر ويف متناسقة.",
  },
  {
    id: "ws-09",
    title: "Tufted Velvet Arabic Majlis Suite",
    titleAr: "طقم مجلس عربي مخمل كابيتونيه",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.12 AM.jpeg",
    caption:
      "Diamond-tufted velvet Majlis sofa set with matching bolsters, center table, and rug.",
    captionAr:
      "طقم مجلس مخملي بتنجيد كابيتونيه مع مساند مطابقة وطاولة وسط وسجادة.",
  },
  {
    id: "ws-26",
    title: "Royal Navy Velvet Arabic Majlis",
    titleAr: "مجلس عربي مخمل كحلي ملكي",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.42 AM.jpeg",
    caption:
      "Bespoke royal blue velvet Majlis seating with walnut wood armrests, gold trim, and coffee table.",
    captionAr:
      "جلسة مجلس تفصيل بالمخمل الأزرق الملكي مع مساند خشب جوز وإطارات ذهبية وطاولة ضيافة.",
  },
  {
    id: "ws-27",
    title: "Grand Hall Royal Blue Majlis Layout",
    titleAr: "تصميم مجلس ملكي أزرق لصالة الاستقبال الكبرى",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.43 AM.jpeg",
    caption:
      "Full-hall U-shape formal Arabic Majlis crafted with matching side tables and corner units.",
    captionAr:
      "مجلس عربي رسمي حرف U لصالة كاملة مصنوع مع طاولات جانبية ووحدات زوايا مطابقة.",
  },

  // New Modern Sofa (5 samples)
  {
    id: "ws-10",
    title: "Curved Cream Bouclé Modern Sofa",
    titleAr: "كنب مودرن منحني بقماش البوكليه الكريمي",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.05 PM.jpeg",
    caption:
      "Sculpted contemporary curved living room sofa upholstered in warm cream bouclé.",
    captionAr:
      "كنب صالة عصري بتصميم منحني أنيق منجد بقماش البوكليه الكريمي الدافئ.",
  },
  {
    id: "ws-11",
    title: "Sage-Green Textured Modern Sofa",
    titleAr: "كنب مودرن طويل باللون الأخضر الهادئ",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.08 PM.jpeg",
    caption:
      "Extra-long custom modern sofa with piped contrast cushions in woven sage fabric.",
    captionAr:
      "كنب مودرن طويل تفصيل خاص مع وسائد بحواف متباينة من القماش المنسوج الأخضر الهادئ.",
  },
  {
    id: "ws-12",
    title: "Custom Skirted Sofa & Tufted Ottoman",
    titleAr: "كنب تفصيل مع تنورة وبوف كابيتونيه مطابق",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.06 PM.jpeg",
    caption:
      "Tailored 3-seater modern sofa with burgundy trim detail and matching tufted ottoman.",
    captionAr:
      "كنب مودرن 3 مقاعد مفصل بحافة عنابية أنيقة مع بوف كابيتونيه مطابق.",
  },
  {
    id: "ws-28",
    title: "Curved Ivory & Espresso Trim Sofa",
    titleAr: "كنب مودرن منحني عاجي بإطار بني داكن",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.49 AM.jpeg",
    caption:
      "Architectural barrel-back modern sofa finished in ivory fabric with dark wood contrast piping.",
    captionAr:
      "كنب مودرن بتصميم دائري معماري منجد بقماش عاجي مع تحديد خشبي بني داكن متباين.",
  },
  {
    id: "ws-29",
    title: "Custom Upholstered Grey Velvet Bed",
    titleAr: "سرير منجد تفصيل بالمخمل الرمادي",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.48 AM.jpeg",
    caption:
      "Handcrafted custom upholstered bedroom frame with piped curved headboard in soft grey velvet.",
    captionAr:
      "هيكل سرير منجد يدوياً حسب الطلب بلوح رأسي منحني محدد بالمخمل الرمادي الناعم.",
  },

  // Artificial Grass Carpet (5 samples)
  {
    id: "ws-13",
    title: "Lush Villa Courtyard Artificial Grass",
    titleAr: "عشب صناعي أخضر كثيف لساحة الفيلا",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.31 AM.jpeg",
    caption:
      "UV-stabilized natural green artificial grass carpet installed cleanly in villa garden.",
    captionAr:
      "عشب صناعي أخضر طبيعي مقاوم لأشعة الشمس تم تركيبه بنظافة في حديقة الفيلا.",
  },
  {
    id: "ws-30",
    title: "Garden Border & Patio Artificial Turf",
    titleAr: "عشب صناعي لحواف الحديقة والفناء",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.23 AM.jpeg",
    caption:
      "Seamless artificial grass carpeting wrapped neatly over raised planter curbs and walkways.",
    captionAr:
      "عشب صناعي متجانس ملفوف بدقة فوق حواف الأحواض المرتفعة والممرات الخارجية.",
  },
  {
    id: "ws-35",
    title: "Indoor Lounge & Court Artificial Grass",
    titleAr: "عشب صناعي للجلسات والملاعب المغطاة",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.15 AM.jpeg",
    caption:
      "Dense, soft multi-tone artificial grass fitted cleanly inside covered outdoor seating bays.",
    captionAr:
      "عشب صناعي كثيف وناعم متعدد الدرجات تم تركيبه بدقة داخل جلسات خارجية مغطاة.",
  },
  {
    id: "ws-36",
    title: "Large Outdoor Commercial Artificial Turf",
    titleAr: "تركيب عشب صناعي لمساحات خارجية وتجارية واسعة",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.48.56 AM.jpeg",
    caption:
      "Heavy-traffic UV-resistant artificial lawn installed across wide commercial walkways.",
    captionAr:
      "عشب صناعي مقاوم للشمس والحركة الكثيفة تم تركيبه على ممرات وساحات خارجية واسعة.",
  },
  {
    id: "ws-37",
    title: "Illuminated Artificial Grass Wall & Wood Slats",
    titleAr: "جدار عشب صناعي مضاء مع شرائح بديل الخشب",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.48.59 AM.jpeg",
    caption:
      "Evening garden patio combining vertical green turf walls, fluted wood panels, and warm lighting.",
    captionAr:
      "جلسة حديقة مسائية تجمع بين جدران العشب الصناعي وألواح الخشب المضلعة والإضاءة الدافئة.",
  },

  // Kitchen Cabinet (2 samples)
  {
    id: "ws-14",
    title: "Full-Height Custom Matte White Cabinets",
    titleAr: "خزائن بيضاء مطفية تفصيل من الأرض للسقف",
    category: "Kitchen Cabinet",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.11 PM.jpeg",
    caption:
      "Floor-to-ceiling custom cabinetry with sleek brushed handles and recessed lighting.",
    captionAr:
      "خزائن تفصيل كاملة من الأرض للسقف بمقابض معدنية أنيقة وإضاءة سقفية مخفية.",
  },
  {
    id: "ws-31",
    title: "Matte White 5-Door Custom Cabinetry",
    titleAr: "خزانة بيضاء مطفية 5 أبواب تفصيل مع أدراج",
    category: "Kitchen Cabinet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.51 AM.jpeg",
    caption:
      "Clean modern built-in storage cabinets with center soft-close drawers and silver handles.",
    captionAr:
      "خزائن تخزين مدمجة بتصميم عصري مع أدراج وسطية بإغلاق هادئ ومقابض فضية.",
  },

  // Wallpaper (4 samples)
  {
    id: "ws-15",
    title: "Kids Bedroom Patterned Wallpaper",
    titleAr: "ورق جدران بنقشات لطيفة لغرفة الأطفال",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.14 PM.jpeg",
    caption:
      "Seamless washable patterned wallpaper installation paired with warm wooden blinds.",
    captionAr:
      "تركيب سلس لورق جدران منقوش قابل للغسل متناسق مع ستائر خشبية دافئة.",
  },
  {
    id: "ws-16",
    title: "Wallpaper Rolls & Precision Installation",
    titleAr: "لفائف ورق الجدران والتركيب الاحترافي الدقيق",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.28 AM.jpeg",
    caption:
      "Wide selection of floral, textured, and modern wallpaper rolls installed bubble-free.",
    captionAr:
      "تشكيلة واسعة من ورق الجدران المشجر والبارز والعصري يتم تركيبها بدون أي فقاعات.",
  },
  {
    id: "ws-32",
    title: "3D Natural Stone-Effect Wallpaper",
    titleAr: "ورق جدران ثلاثي الأبعاد بنقشة الحجر الطبيعي",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.29 AM.jpeg",
    caption:
      "Realistic rustic stone-brick 3D wallpaper applied seamlessly across full feature walls.",
    captionAr:
      "ورق جدران ثلاثي الأبعاد بشكل الحجر الطبيعي الواقعي تم تركيبه بسلاسة على كامل جدران الديكور.",
  },
  {
    id: "ws-33",
    title: "Fluted Wood Panel & LED Accent Wall",
    titleAr: "جدار ديكور ببديل الخشب مع إضاءة LED مخفية",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.26 AM.jpeg",
    caption:
      "Warm vertical wood slat feature wall with concealed ceiling LED cove lighting.",
    captionAr:
      "جدار ديكور بشرائح الخشب العمودية الدافئة مع إضاءة LED مخفية في السقف.",
  },
];
