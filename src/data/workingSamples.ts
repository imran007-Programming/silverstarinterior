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
  "Mosjid Carpet",
  "Curtains",
  "Arabic Majlis Sofa",
  "New Modern Sofa",
  "Custom Bed",
  "Artificial Grass Carpet",
  "Cabinet",
  "Wallpaper",
] as const;

export const workingSamples: WorkingSample[] = [
  // Waterproof Floor SPC — public/floor (9 samples)
  {
    id: "ws-spc-1",
    title: "Waterproof SPC Wood Flooring — Living Hall",
    titleAr: "أرضيات SPC خشبية مقاومة للماء — الصالة",
    category: "Waterproof Floor SPC",
    image: "/floor/1798734472405.jpg.jpeg",
    caption:
      "100% waterproof rigid-core SPC click-lock flooring installed cleanly over existing tiles.",
    captionAr:
      "أرضيات SPC مقاومة للماء 100% بنظام الكليك لوك تم تركيبها بنظافة فوق البلاط.",
  },
  {
    id: "ws-spc-2",
    title: "Natural Oak SPC Flooring Finish",
    titleAr: "تشطيب أرضيات SPC بلون البلوط الطبيعي",
    category: "Waterproof Floor SPC",
    image: "/floor/1798734474135.jpg.jpeg",
    caption:
      "Scratch-resistant natural oak SPC planks with acoustic underlay and matching skirting.",
    captionAr:
      "ألواح SPC بلوط طبيعي مقاومة للخدش مع عازل صوتي ونعلات مطابقة تماماً.",
  },
  {
    id: "ws-spc-3",
    title: "Modern Villa Waterproof SPC Installation",
    titleAr: "تركيب أرضيات SPC مقاومة للماء لفيلا عصرية",
    category: "Waterproof Floor SPC",
    image: "/floor/1798734476426.jpg.jpeg",
    caption:
      "Seamless wide-plank SPC wood flooring completed with precision edge trims.",
    captionAr:
      "أرضيات SPC خشبية عريضة متجانسة تم إنجازها بحواف وتشطيبات دقيقة.",
  },
  {
    id: "ws-spc-4",
    title: "Herringbone & Parquet Style SPC Floor",
    titleAr: "أرضيات SPC بنقشة باركيه وهيرنجبون",
    category: "Waterproof Floor SPC",
    image: "/floor/1798734478304.jpg.jpeg",
    caption:
      "Designer waterproof SPC flooring tailored for bright living rooms and offices.",
    captionAr:
      "أرضيات SPC مقاومة للماء بتصميم فاخر للصالات المشرقة والمكاتب.",
  },
  {
    id: "ws-spc-5",
    title: "Warm Tone Waterproof SPC Flooring",
    titleAr: "أرضيات SPC مقاومة للماء بدرجة دافئة",
    category: "Waterproof Floor SPC",
    image: "/floor/1798734480957.jpg.jpeg",
    caption:
      "Low-maintenance waterproof SPC flooring built for busy family rooms.",
    captionAr:
      "أرضيات SPC مقاومة للماء وسهلة التنظيف مصممة لغرف العائلة.",
  },
  {
    id: "ws-spc-6",
    title: "Contemporary Ash & Oak SPC Planks",
    titleAr: "ألواح SPC رمادي وبلوط عصري",
    category: "Waterproof Floor SPC",
    image: "/floor/1798734483471.jpg.jpeg",
    caption:
      "Crisp interlocking SPC planks with zero-gap joints and durable wear layer.",
    captionAr:
      "ألواح SPC متشابكة بدقة بدون فواصل مع طبقة حماية علوية متينة.",
  },
  {
    id: "ws-spc-7",
    title: "Residential SPC Flooring & Skirting",
    titleAr: "أرضيات SPC سكنية مع نعلات مطابقة",
    category: "Waterproof Floor SPC",
    image: "/floor/IMG-20261224-WA0060.jpg.jpeg",
    caption:
      "Complete room SPC flooring installation finished in 1–2 days with zero dust.",
    captionAr:
      "تركيب كامل لأرضيات SPC للغرفة خلال يوم إلى يومين بدون غبار أو تكسير.",
  },
  {
    id: "ws-spc-8",
    title: "Luxury Wood-Grain SPC Interior Floor",
    titleAr: "أرضيات SPC داخلية بنقشة الخشب الفاخر",
    category: "Waterproof Floor SPC",
    image: "/floor/IMG-20261231-WA0082.jpg.jpeg",
    caption:
      "Moisture-proof wood-grain SPC planks ideal for Qatar apartments and villas.",
    captionAr:
      "ألواح SPC بنقشة خشبية مقاومة للرطوبة مثالية لشقق وفلل قطر.",
  },
  {
    id: "ws-spc-9",
    title: "Precision-Fitted SPC Corridor & Hall",
    titleAr: "تركيب دقيق لأرضيات SPC للممرات والصالات",
    category: "Waterproof Floor SPC",
    image: "/floor/IMG-20261231-WA0262.jpg.jpeg",
    caption:
      "Clean doorway transitions and waterproof SPC finish across open hallways.",
    captionAr:
      "توصيلات أبواب نظيفة وتشطيب SPC مقاوم للماء عبر الممرات المفتوحة.",
  },

  // Floor Carpet — public/home carpet (12 samples)
  {
    id: "ws-fc-1",
    title: "Plush Beige Staircase Floor Carpet",
    titleAr: "موكيت درج فاخر ناعم باللون البيج",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0271.jpg.jpeg",
    caption:
      "Precision wall-to-wall beige plush carpet neatly fitted across full villa staircase.",
    captionAr:
      "موكيت بيج فاخر وناعم تم تركيبه بدقة متناهية على كامل درج الفيلا.",
  },
  {
    id: "ws-fc-2",
    title: "Luxury Cream Textured Hall Carpet",
    titleAr: "سجاد وموكيت كريمي فاخر للصالات",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0108.jpg.jpeg",
    caption:
      "Soft cream textured carpet fitted cleanly across bright marble villa halls.",
    captionAr:
      "موكيت كريمي ناعم بنقشة راقية تم تركيبه بنظافة في صالات الفلل الرخامية.",
  },
  {
    id: "ws-fc-3",
    title: "Geometric Cream & Beige Majlis Carpet",
    titleAr: "سجاد وموكيت هندسي كريمي وبيج للمجالس",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0137.jpg.jpeg",
    caption:
      "Elegant geometric patterned carpet delivering soft comfort and refined style.",
    captionAr:
      "سجاد بنقشة هندسية أنيقة يمنح راحة ناعمة ومظهراً راقياً للمجالس.",
  },
  {
    id: "ws-fc-4",
    title: "Plush Staircase Carpet with Gold Trim",
    titleAr: "موكيت درج ناعم مع حافة ذهبية أنيقة",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0277.jpg.jpeg",
    caption:
      "Thick velvet-pile staircase carpeting finished with crisp gold brass edging.",
    captionAr:
      "موكيت درج مخملي سميك مع تشطيب حواف نحاسية ذهبية دقيقة.",
  },
  {
    id: "ws-fc-5",
    title: "Soft Plush Charcoal-Grey Hall Carpet",
    titleAr: "موكيت رمادي ناعم للصالات والمجالس",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0086.jpg.jpeg",
    caption:
      "High-density plush grey floor carpet built for family comfort and quiet acoustics.",
    captionAr:
      "موكيت رمادي ناعم عالي الكثافة مصمم لراحة العائلة والعزل الصوتي.",
  },
  {
    id: "ws-fc-6",
    title: "Commercial Blue & Grey Carpet Tiles",
    titleAr: "بلاط سجاد تجاري باللون الأزرق والرمادي",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0044.jpg.jpeg",
    caption:
      "Durable geometric modular office carpet tiles installed with crisp seam alignment.",
    captionAr:
      "بلاط سجاد مكتبي هندسي متين تم تركيبه بمحاذاة دقيقة وفواصل مرتبة.",
  },
  {
    id: "ws-fc-7",
    title: "Navy Blue Commercial Hall Carpet",
    titleAr: "موكيت كحلي فاخر للممرات والقاعات التجارية",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0122.jpg.jpeg",
    caption:
      "Wall-to-wall deep navy commercial corridor carpet built for high foot traffic.",
    captionAr:
      "موكيت كحلي داكن للممرات التجارية مصمم لتحمل الحركة اليومية الكثيفة.",
  },
  {
    id: "ws-fc-8",
    title: "On-Site Commercial Carpet Installation",
    titleAr: "تركيب سجاد وموكيت تجاري في الموقع",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0115.jpg.jpeg",
    caption:
      "Our installation team fitting heavy-duty seamless carpet across a wide hall.",
    captionAr:
      "فريق التركيب لدينا يقوم بتثبيت موكيت شديد التحمل بدون فواصل في قاعة واسعة.",
  },
  {
    id: "ws-fc-9",
    title: "Abstract Brown & Cream Patterned Carpet",
    titleAr: "موكيت بنقشة عصرية بالبني والكريمي",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0117.jpg.jpeg",
    caption:
      "Warm modern abstract patterned carpet roll ideal for bedrooms and hallways.",
    captionAr:
      "رول موكيت بنقشة عصرية دافئة مثالي لغرف النوم والممرات.",
  },
  {
    id: "ws-fc-10",
    title: "Office Carpet Tile Swatch Catalog",
    titleAr: "كتالوج بلاط السجاد المكتبي التجاري",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261231-WA0066.jpg.jpeg",
    caption:
      "Heavy-duty modular commercial carpet tile collections for corporate offices.",
    captionAr:
      "تشكيلات بلاط سجاد تجاري شديد التحمل للمكاتب الإدارية والقاعات.",
  },
  {
    id: "ws-fc-11",
    title: "European Plush Carpet Swatch Board",
    titleAr: "لوحة عينات الموكيت الأوروبي الناعم",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261224-WA0007.jpg.jpeg",
    caption:
      "Soft residential carpet shades brought directly to your home during our free visit.",
    captionAr:
      "درجات الموكيت السكني الناعم نحضرها مباشرة إلى منزلك أثناء الزيارة المجانية.",
  },
  {
    id: "ws-fc-12",
    title: "Turkish Floor Carpet Sample Catalog",
    titleAr: "كتالوج عينات السجاد والموكيت التركي",
    category: "Floor Carpet",
    image: "/home carpet/IMG-20261224-WA0022.jpg.jpeg",
    caption:
      "Imported Turkish high-density carpet textures and colors for custom fitting.",
    captionAr:
      "خامات وألوان موكيت تركي مستورد عالي الكثافة للتفصيل والتركيب.",
  },

  // Mosjid Carpet — public/mosjid carpet (9 samples)
  {
    id: "ws-mc-1",
    title: "Cushioned Mosjid Carpet — Aligned Saf Lines",
    titleAr: "سجاد مساجد مبطن — صفوف صلاة متراصة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0483.jpg.jpeg",
    caption:
      "High-density Turkish mosque carpet with crisp saf alignment and thick orthopedic underlay.",
    captionAr:
      "سجاد مساجد تركي عالي الكثافة بصفوف متراصة بدقة ولباد طبي سميك مريح للسجود.",
  },
  {
    id: "ws-mc-2",
    title: "Premium Prayer Hall Mosjid Carpet",
    titleAr: "سجاد مساجد فاخر لقاعات الصلاة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0484.jpg.jpeg",
    caption:
      "Anti-static, stain-resistant mosque carpet built for heavy daily prayer traffic.",
    captionAr:
      "سجاد مساجد مقاوم للبقع والكهرباء الساكنة مصمم لتحمل الحركة اليومية الكثيفة.",
  },
  {
    id: "ws-mc-3",
    title: "Mihrab Motif Mosque Carpet Design",
    titleAr: "تصميم سجاد مساجد بنقوش المحراب",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0485.jpg.jpeg",
    caption:
      "Classic decorative mihrab arches woven in rich, fade-resistant Turkish yarns.",
    captionAr:
      "أقواس محراب زخرفية كلاسيكية منسوجة بخيوط تركية فاخرة ثابتة الألوان.",
  },
  {
    id: "ws-mc-4",
    title: "Seamless Mosque Carpet Installation",
    titleAr: "تركيب سجاد مساجد بدون فواصل ظاهرة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0486.jpg.jpeg",
    caption:
      "Precision laser-aligned Qibla fitting neatly trimmed around columns and walls.",
    captionAr:
      "محاذاة دقيقة لاتجاه القبلة بالليزر مع قص متقن حول الأعمدة والجدران.",
  },
  {
    id: "ws-mc-5",
    title: "Orthopedic Cushioned Prayer Room Carpet",
    titleAr: "سجاد مصلى مبطن بطبقة طبية مريحة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0487.jpg.jpeg",
    caption:
      "12mm–16mm cushioned underlay paired with plush Turkish mosque carpet rolls.",
    captionAr:
      "لباد مبطن بسماكة 12–16 مم أسفل رولات سجاد المساجد التركي الفاخر.",
  },
  {
    id: "ws-mc-6",
    title: "Emerald & Gold Border Mosjid Carpet",
    titleAr: "سجاد مساجد باللون الزمردي وإطار ذهبي",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0488.jpg.jpeg",
    caption:
      "Timeless emerald and gold saf border pattern crafted for mosques and villa prayer rooms.",
    captionAr:
      "نقشة زمردية بإطار ذهبي أنيق للمساجد ومصليات الفلل والمجالس.",
  },
  {
    id: "ws-mc-7",
    title: "Royal Patterned Mosque Carpet Roll",
    titleAr: "رول سجاد مساجد بنقشة ملكية فاخرة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0490.jpg.jpeg",
    caption:
      "Dense, soft pile engineered to keep its height and luster through years of prayers.",
    captionAr:
      "وبر كثيف وناعم مصمم للحفاظ على ارتفاعه ورونقه عبر سنوات من الصلاة.",
  },
  {
    id: "ws-mc-8",
    title: "Custom Prayer Hall Saf Carpet Fitting",
    titleAr: "تفصيل وتركيب سجاد صفوف قاعة الصلاة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0491.jpg.jpeg",
    caption:
      "Clean wall-to-wall prayer hall carpet installation completed across Qatar.",
    captionAr:
      "تركيب سجاد قاعة صلاة كامل من الجدار إلى الجدار في جميع أنحاء قطر.",
  },
  {
    id: "ws-mc-9",
    title: "High-Density Belgian & Turkish Mosque Weave",
    titleAr: "سجاد مساجد بنسج تركي وبلجيكي عالي الكثافة",
    category: "Mosjid Carpet",
    image: "/mosjid carpet/IMG-20261231-WA0492.jpg.jpeg",
    caption:
      "Easy-vacuum, durable mosque carpeting with free on-site measurement and sample visit.",
    captionAr:
      "سجاد مساجد متين وسهل التنظيف مع زيارة معاينة وقياس وعينات مجانية.",
  },

  // Curtains — public/curtains (7 samples)
  {
    id: "ws-cur-1",
    title: "Floor-to-Ceiling Wave & Blackout Curtains",
    titleAr: "ستائر ويف وبلاك أوت من السقف إلى الأرض",
    category: "Curtains",
    image: "/curtains/1798734407777.jpg.jpeg",
    caption:
      "Double-layer sheer and 100% thermal blackout wave curtains custom-stitched for villas.",
    captionAr:
      "ستائر مزدوجة من الشيفون والبلاك أوت العازل للحرارة 100% مفصلة للفلل.",
  },
  {
    id: "ws-cur-2",
    title: "Remote Control Motorized Wave Curtains",
    titleAr: "ستائر ويف كهربائية بالريموت كنترول",
    category: "Curtains",
    image: "/curtains/1798734414847.jpg.jpeg",
    caption:
      "Silent motorized curtain tracks letting you open and close wide drapes via remote control.",
    captionAr:
      "مسارات ستائر كهربائية صامتة لفتح وإغلاق الستائر الواسعة بضغطة زر عبر الريموت.",
  },
  {
    id: "ws-cur-3",
    title: "Luxury Living Room Sheer & Drapery",
    titleAr: "ستائر شيفون ودرابيه فاخرة لغرفة المعيشة",
    category: "Curtains",
    image: "/curtains/1798734441793.jpg.jpeg",
    caption:
      "Soft daylight-filtering sheer paired with heavy thermal blackout side panels.",
    captionAr:
      "شيفون ناعم يفلتر ضوء النهار مع ستائر جانبية سميكة عازلة للحرارة.",
  },
  {
    id: "ws-cur-4",
    title: "Hotel-Style Recessed Track Curtains",
    titleAr: "ستائر بمسار سقف مخفي بطراز الفنادق",
    category: "Curtains",
    image: "/curtains/1798734445721.jpg.jpeg",
    caption:
      "Crisp vertical ripple-fold waves mounted flush to the ceiling for a tall luxury look.",
    captionAr:
      "تموجات عمودية أنيقة مثبتة بمحاذاة السقف لمظهر فندقي فخم ومرتفع.",
  },
  {
    id: "ws-cur-5",
    title: "Custom Bedroom Blackout Curtains",
    titleAr: "ستائر بلاك أوت تفصيل لغرف النوم",
    category: "Curtains",
    image: "/curtains/IMG-20261224-WA0057.jpg.jpeg",
    caption:
      "Complete sunlight and heat protection tailored to your exact window dimensions.",
    captionAr:
      "حماية كاملة من أشعة الشمس والحرارة مفصلة بدقة وفق مقاسات نافذتك.",
  },
  {
    id: "ws-cur-6",
    title: "Tailored Double-Layer Majlis Curtains",
    titleAr: "ستائر مجالس مزدوجة تفصيل حسب الطلب",
    category: "Curtains",
    image: "/curtains/IMG-20261224-WA0058.jpg.jpeg",
    caption:
      "Elegant tailored drapery designed to match Majlis upholstery and wall tones.",
    captionAr:
      "ستائر مفصلة بأناقة لتتناسق مع أقمشة المجلس وألوان الجدران.",
  },
  {
    id: "ws-cur-7",
    title: "Modern Villa Sheer & Blackout Set",
    titleAr: "طقم ستائر شيفون وبلاك أوت عصري للفلل",
    category: "Curtains",
    image: "/curtains/IMG-20261231-WA0165.jpg.jpeg",
    caption:
      "Laser-measured custom curtains with smooth heavy-duty manual or motorized tracks.",
    captionAr:
      "ستائر تفصيل بمقاسات الليزر مع مسارات متينة سلسة يدوية أو كهربائية.",
  },

  // Arabic Majlis Sofa — public/arabic majlis (5 samples)
  {
    id: "ws-maj-1",
    title: "Custom U-Shape Arabic Majlis Villa Hall",
    titleAr: "مجلس عربي تفصيل حرف U لصالة الفيلا",
    category: "Arabic Majlis Sofa",
    image: "/arabic majlis/arabic-majlis-u-shape-villa.jpeg",
    caption:
      "Regal full-room U-shape Arabic Majlis crafted with high-density orthopedic foam.",
    captionAr:
      "مجلس عربي فاخر بتصميم حرف U لكامل الغرفة بإسفنج طبي عالي الكثافة.",
  },
  {
    id: "ws-maj-2",
    title: "Tufted Luxury Velvet Arabic Majlis",
    titleAr: "مجلس عربي مخملي فاخر بتنجيد كابتونيه",
    category: "Arabic Majlis Sofa",
    image: "/arabic majlis/arabic-majlis-tufted-velvet.jpeg",
    caption:
      "Bespoke tufted velvet Majlis seating with matching bolsters and embroidered pillows.",
    captionAr:
      "جلسة مجلس عربي مخملي كابتونيه مع مساند ووسائد مطرزة مطابقة.",
  },
  {
    id: "ws-maj-3",
    title: "Royal Navy Velvet Arabic Majlis",
    titleAr: "مجلس عربي مخملي كحلي ملكي",
    category: "Arabic Majlis Sofa",
    image: "/arabic majlis/arabic-majlis-royal-navy-velvet.jpeg",
    caption:
      "Deep royal velvet Majlis tailored to exact room walls for maximum guest seating.",
    captionAr:
      "مجلس عربي مخملي كحلي ملكي مفصل على مقاس الجدران لأكبر سعة للضيوف.",
  },
  {
    id: "ws-maj-4",
    title: "Elevated Wooden-Frame Arabic Majlis",
    titleAr: "مجلس عربي مرتفع بإطار خشبي فاخر",
    category: "Arabic Majlis Sofa",
    image: "/arabic majlis/arabic-majlis-grey-wooden-frame-set.jpeg",
    caption:
      "Contemporary elevated Arabic Majlis combining solid carved wood with plush cushions.",
    captionAr:
      "مجلس عربي مرتفع عصري يجمع بين الخشب الصلب والوسائد الفاخرة المريحة.",
  },
  {
    id: "ws-maj-5",
    title: "Cream Heritage Arabic Majlis Suite",
    titleAr: "مجلس عربي كريمي بتصميم تراثي راقٍ",
    category: "Arabic Majlis Sofa",
    image: "/arabic majlis/arabic-majlis-cream-villa-hall.jpeg",
    caption:
      "Warm cream Arabic Majlis seating crafted for bright, welcoming family halls.",
    captionAr:
      "مجلس عربي باللون الكريمي الدافئ مصمم لصالات استقبال عائلية مشرقة.",
  },

  // New Modern Sofa — public/modern sofa (8 samples)
  {
    id: "ws-ms-1",
    title: "Contemporary Bespoke Living Room Sofa",
    titleAr: "كنب مودرن تفصيل لغرفة المعيشة",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734354041.jpg.jpeg",
    caption:
      "Made-to-order modern sofa handcrafted with solid hardwood frame and easy-clean upholstery.",
    captionAr:
      "كنب مودرن تفصيل مصنوع يدوياً بهيكل خشب صلب وقماش سهل التنظيف.",
  },
  {
    id: "ws-ms-2",
    title: "Luxury Curved & Sectional Modern Sofa",
    titleAr: "كنب مودرن منحني وزاوية فاخرة",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734370430.jpg.jpeg",
    caption:
      "Sculpted contemporary seating tailored to your living room dimensions and color palette.",
    captionAr:
      "جلسة عصرية بتصميم منحني مفصلة وفق مقاسات صالتك وألوان ديكورك.",
  },
  {
    id: "ws-ms-3",
    title: "Plush Velvet & Bouclé Modern Sofa Set",
    titleAr: "طقم كنب مودرن مخمل وبوكليه ناعم",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734371823.jpg.jpeg",
    caption:
      "Deep ergonomic cushions upholstered in stain-resistant bouclé and velvet fabrics.",
    captionAr:
      "وسائد مريحة عميقة منجدة بأقمشة بوكليه ومخمل مقاومة للبقع.",
  },
  {
    id: "ws-ms-4",
    title: "Custom L-Shape Family Sectional Sofa",
    titleAr: "كنب زاوية حرف L تفصيل للعائلة",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734373293.jpg.jpeg",
    caption:
      "Spacious L-shape sectional built with pocket-spring comfort and kiln-dried wood.",
    captionAr:
      "كنب زاوية واسع مصمم براحة عالية وهيكل خشب طبيعي معالج.",
  },
  {
    id: "ws-ms-5",
    title: "Designer Lounge Sofa & Accent Chairs",
    titleAr: "كنب صالة عصري مع كراسي جانبية",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734374921.jpg.jpeg",
    caption:
      "Coordinated modern sofa suite with refined stitching and custom leg finishes.",
    captionAr:
      "طقم كنب مودرن متناسق بخياطة متقنة وتشطيبات أرجل مخصصة.",
  },
  {
    id: "ws-ms-6",
    title: "Minimalist Neutral Modern Sofa",
    titleAr: "كنب مودرن بسيط بألوان محايدة",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734376880.jpg.jpeg",
    caption:
      "Calm neutral linen-textured sofa crafted for bright Qatar apartments and villas.",
    captionAr:
      "كنب مودرن بملمس الكتان المحايد مثالي لشقق وفلل قطر العصرية.",
  },
  {
    id: "ws-ms-7",
    title: "Tailored U-Shape Modern Lounge Sofa",
    titleAr: "كنب مودرن حرف U تفصيل للصالة",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734378513.jpg.jpeg",
    caption:
      "Generous modern lounge seating with custom firmness and throw cushions.",
    captionAr:
      "جلسة صالة عصرية رحبة بمرونة إسفنج مخصصة ووسائد متناسقة.",
  },
  {
    id: "ws-ms-8",
    title: "Signature Workshop Modern Sofa",
    titleAr: "كنب مودرن فاخر من ورشتنا مباشرة",
    category: "New Modern Sofa",
    image: "/modern sofa/1798734380660.jpg.jpeg",
    caption:
      "Direct workshop craftsmanship delivered and placed neatly in your home.",
    captionAr:
      "حرفية مباشرة من ورشتنا مع التوصيل والتركيب النظيف داخل منزلك.",
  },

  // Custom Bed — public/bed (7 samples)
  {
    id: "ws-bed-1",
    title: "Custom Upholstered Luxury Bed",
    titleAr: "سرير منجد تفصيل فاخر",
    category: "Custom Bed",
    image: "/bed/IMG-20261225-WA0051.jpg.jpeg",
    caption:
      "Handcrafted King/Queen upholstered bed built on a reinforced squeak-free hardwood frame.",
    captionAr:
      "سرير منجد تفصيل بمقاس كينج أو كوين بهيكل خشب صلب معزز بدون أصوات.",
  },
  {
    id: "ws-bed-2",
    title: "Tall Fluted Headboard Custom Bed",
    titleAr: "سرير تفصيل بلوح رأسي طويل مضلع",
    category: "Custom Bed",
    image: "/bed/IMG-20261231-WA0028.jpg.jpeg",
    caption:
      "Hotel-style vertical fluted padded headboard tailored in soft velvet or bouclé.",
    captionAr:
      "لوح رأسي مبطن مضلع عمودياً بطراز الفنادق منجد بالمخمل أو البوكليه.",
  },
  {
    id: "ws-bed-3",
    title: "Modern Velvet Bedroom Suite Bed",
    titleAr: "سرير مخمل عصري لجناح النوم",
    category: "Custom Bed",
    image: "/bed/IMG-20261231-WA0153.jpg.jpeg",
    caption:
      "Plush cushioned bed frame color-matched to your bedroom curtains and carpet.",
    captionAr:
      "إطار سرير مبطن ناعم متناسق اللون مع ستائر وموكيت غرفة النوم.",
  },
  {
    id: "ws-bed-4",
    title: "Curved Soft-Edge Upholstered Bed",
    titleAr: "سرير منجد بحواف دائرية ناعمة",
    category: "Custom Bed",
    image: "/bed/IMG-20261231-WA0245.jpg.jpeg",
    caption:
      "Contemporary rounded upholstered corners for a calm, family-friendly master bedroom.",
    captionAr:
      "حواف منجدة دائرية عصرية لغرفة نوم رئيسية هادئة وآمنة للعائلة.",
  },
  {
    id: "ws-bed-5",
    title: "Bespoke Padded Headboard & Frame",
    titleAr: "لوح رأسي مبطن وإطار سرير تفصيل",
    category: "Custom Bed",
    image: "/bed/IMG-20261231-WA0247.jpg.jpeg",
    caption:
      "Custom mattress sizing with optional hydraulic under-bed storage and warm LED accents.",
    captionAr:
      "مقاسات مخصصة للمرتبة مع خيار التخزين الهيدروليكي وإضاءة LED دافئة.",
  },
  {
    id: "ws-bed-6",
    title: "Designer Neutral Fabric Custom Bed",
    titleAr: "سرير تفصيل بقماش محايد أنيق",
    category: "Custom Bed",
    image: "/bed/IMG-20261231-WA0255.jpg.jpeg",
    caption:
      "Clean tailored seams and supportive slatted base assembled right inside your bedroom.",
    captionAr:
      "خياطة متقنة وقاعدة قوية يتم تركيبها وتجميعها مباشرة في غرفة نومك.",
  },
  {
    id: "ws-bed-7",
    title: "Luxury Master Suite Custom Bed",
    titleAr: "سرير تفصيل فاخر لغرفة النوم الرئيسية",
    category: "Custom Bed",
    image: "/bed/IMG-20261231-WA0258.jpg.jpeg",
    caption:
      "Statement custom bed design paired with matching upholstered bedside tables.",
    captionAr:
      "تصميم سرير تفصيل مميز مع طاولات جانبية منجدة مطابقة.",
  },

  // Artificial Grass Carpet — public/Artificial grass carpet (8 samples)
  {
    id: "ws-ag-1",
    title: "Lush Villa Courtyard Artificial Grass",
    titleAr: "عشب صناعي أخضر لساحة وحديقة الفيلا",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0068.jpg.jpeg",
    caption:
      "UV-stabilized 40mm natural-look turf installed seamlessly across outdoor villa courtyards.",
    captionAr:
      "عشب صناعي مقاوم للشمس بارتفاع 40 مم بمظهر طبيعي تم تركيبه بسلاسة في ساحة الفيلا.",
  },
  {
    id: "ws-ag-2",
    title: "Evergreen Garden & Patio Turf",
    titleAr: "عشب صناعي أخضر للحدائق والجلسات الخارجية",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0071.jpg.jpeg",
    caption:
      "Soft, pet- and kid-friendly artificial grass with perforated drainage backing.",
    captionAr:
      "عشب صناعي ناعم وآمن للأطفال والحيوانات مع قاعدة مثقبة لتصريف المياه.",
  },
  {
    id: "ws-ag-3",
    title: "Balcony & Rooftop Artificial Grass Carpet",
    titleAr: "عشب صناعي للشرفات وأسطح المنازل",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0155.jpg.jpeg",
    caption:
      "Instant evergreen makeover for balconies and terraces with zero watering needed.",
    captionAr:
      "تجديد أخضر فوري للشرفات والتراسات بدون الحاجة للري أو القص.",
  },
  {
    id: "ws-ag-4",
    title: "Poolside & Walkway Synthetic Lawn",
    titleAr: "عشب صناعي لمحيط المسبح والممرات",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0162.jpg.jpeg",
    caption:
      "Heat-resistant multi-tone grass blades that stay vibrant under Qatar sunshine.",
    captionAr:
      "ألياف عشب متعددة الدرجات مقاومة للحرارة تحافظ على لونها تحت شمس قطر.",
  },
  {
    id: "ws-ag-5",
    title: "Precision-Trimmed Villa Lawn Turf",
    titleAr: "تركيب دقيق للعشب الصناعي لحديقة الفيلا",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0167.jpg.jpeg",
    caption:
      "Invisible joint taping and secure perimeter fixing around stone pavers and borders.",
    captionAr:
      "تثبيت مخفي للفواصل وقص دقيق حول الممرات الحجرية وحدود الحديقة.",
  },
  {
    id: "ws-ag-6",
    title: "Family Play Area Artificial Grass",
    titleAr: "عشب صناعي لمنطقة لعب الأطفال والعائلة",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0170.jpg.jpeg",
    caption:
      "Thick cushioned turf surface ideal for outdoor family seating and kids' play zones.",
    captionAr:
      "سطح عشب صناعي كثيف ومريح مثالي لجلسات العائلة ومناطق لعب الأطفال.",
  },
  {
    id: "ws-ag-7",
    title: "Outdoor Lounge & Garden Wall Turf",
    titleAr: "عشب صناعي للجلسات وجدران الحدائق",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0173.jpg.jpeg",
    caption:
      "Lush evergreen turf bringing natural greenery to modern outdoor spaces.",
    captionAr:
      "عشب صناعي أخضر يمنح المساحات الخارجية لمسة طبيعية منعشة.",
  },
  {
    id: "ws-ag-8",
    title: "Commercial & Residential Turf Installation",
    titleAr: "تركيب عشب صناعي للمشاريع السكنية والتجارية",
    category: "Artificial Grass Carpet",
    image: "/Artificial grass carpet/IMG-20261231-WA0178.jpg.jpeg",
    caption:
      "Clean, fast 1–2 day outdoor artificial grass supply and fitting across Qatar.",
    captionAr:
      "توريد وتركيب سريع ونظيف للعشب الصناعي خلال يوم إلى يومين في قطر.",
  },

  // Cabinet — public/wall cabinet (11 samples)
  {
    id: "ws-cab-1",
    title: "Full-Height Custom Wall Cabinet",
    titleAr: "خزانة جدارية تفصيل من الأرض للسقف",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261224-WA0041.jpg.jpeg",
    caption:
      "Floor-to-ceiling bespoke cabinet fabricated with soft-close hinges and sleek handles.",
    captionAr:
      "خزانة تفصيل من الأرض للسقف بمفصلات إغلاق هادئ ومقابض عصرية أنيقة.",
  },
  {
    id: "ws-cab-2",
    title: "Modern Matte Wardrobe & Storage Cabinet",
    titleAr: "دولاب وخزانة تخزين مطفية عصرية",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261224-WA0043.jpg.jpeg",
    caption:
      "Precision-fitted bedroom wardrobe maximizing every inch of wall storage.",
    captionAr:
      "دولاب غرفة نوم مفصل بدقة لاستغلال كل سنتيمتر من مساحة الجدار.",
  },
  {
    id: "ws-cab-3",
    title: "Glass-Door & Warm LED Display Cabinet",
    titleAr: "خزانة بأبواب زجاجية وإضاءة LED دافئة",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0132.jpg.jpeg",
    caption:
      "Luxury tinted glass shutters paired with integrated vertical warm LED strip lighting.",
    captionAr:
      "أبواب زجاجية داكنة فاخرة مزودة بإضاءة شريطية LED دافئة مدمجة.",
  },
  {
    id: "ws-cab-4",
    title: "Bespoke Dressing Room Cabinet System",
    titleAr: "نظام خزائن تفصيل لغرفة الملابس",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0147.jpg.jpeg",
    caption:
      "Custom internal shelving, hanging rails, and smooth soft-close drawer channels.",
    captionAr:
      "أرفف داخلية مخصصة وقضبان تعليق وأدراج سلسة بنظام الإغلاق الهادئ.",
  },
  {
    id: "ws-cab-5",
    title: "Minimalist Built-In Wall Cabinets",
    titleAr: "خزائن جدارية مدمجة بتصميم بسيط",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0163.jpg.jpeg",
    caption:
      "Clean flush-mounted cabinet doors crafted from moisture-resistant boards.",
    captionAr:
      "أبواب خزائن مدمجة أنيقة مصنوعة من ألواح عالية الجودة مقاومة للرطوبة.",
  },
  {
    id: "ws-cab-6",
    title: "Custom Kitchen & Utility Cabinets",
    titleAr: "خزائن مطبخ وخدمات تفصيل حسب الطلب",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0244.jpg.jpeg",
    caption:
      "Easy-to-wipe durable cabinet finishes engineered for daily kitchen and home use.",
    captionAr:
      "تشطيبات خزائن متينة وسهلة التنظيف مصممة للاستخدام اليومي.",
  },
  {
    id: "ws-cab-7",
    title: "Luxury Wood-Finish Wall Cabinet Unit",
    titleAr: "وحدة خزائن جدارية بتشطيب خشبي فاخر",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0254.jpg.jpeg",
    caption:
      "Warm wood-grain cabinet doors with concealed hardware and custom partitioning.",
    captionAr:
      "أبواب خزائن بنقشة خشبية دافئة مع مفصلات مخفية وتقسيم داخلي مخصص.",
  },
  {
    id: "ws-cab-8",
    title: "Full-Wall TV & Storage Cabinet",
    titleAr: "خزانة جدارية كاملة للتلفزيون والتخزين",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0256.jpg.jpeg",
    caption:
      "Architectural built-in storage unit tailored cleanly to your living space.",
    captionAr:
      "وحدة تخزين مدمجة بتصميم معماري مفصلة بدقة لصالة المعيشة.",
  },
  {
    id: "ws-cab-9",
    title: "Walk-In Closet Shelving & Drawers",
    titleAr: "أرفف وأدراج غرفة الملابس المتكاملة",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0257.jpg.jpeg",
    caption:
      "Organized walk-in wardrobe layout built to exact room measurements.",
    captionAr:
      "تصميم منظم لغرفة الملابس مصنوع وفق المقاسات الدقيقة للغرفة.",
  },
  {
    id: "ws-cab-10",
    title: "Contemporary Multi-Door Wall Cabinet",
    titleAr: "خزانة جدارية عصرية متعددة الأبواب",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0261.jpg.jpeg",
    caption:
      "Sleek full-height doors with balanced proportions and silent closing hinges.",
    captionAr:
      "أبواب أنيقة كاملة الارتفاع بتناسق دقيق ومفصلات إغلاق صامتة.",
  },
  {
    id: "ws-cab-11",
    title: "Custom Fitted Bedroom & Hall Cabinet",
    titleAr: "خزانة تفصيل لغرف النوم والصالات",
    category: "Cabinet",
    image: "/wall cabinet/IMG-20261231-WA0264.jpg.jpeg",
    caption:
      "Complete custom cabinet fabrication and clean installation across Qatar.",
    captionAr:
      "تصنيع وتركيب كامل ونظيف لخزائن التفصيل في جميع أنحاء قطر.",
  },

  // Wallpaper — public/walpaper (6 samples)
  {
    id: "ws-wp-1",
    title: "Luxury Feature Wall Wallpaper",
    titleAr: "ورق جدران فاخر لجدار الديكور",
    category: "Wallpaper",
    image: "/walpaper/IMG-20261231-WA0037.jpg.jpeg",
    caption:
      "Washable European & Korean textured wallpaper installed bubble-free with invisible seams.",
    captionAr:
      "ورق جدران أوروبي وكوري قابل للغسل يتم تركيبه بدون فقاعات أو فواصل ظاهرة.",
  },
  {
    id: "ws-wp-2",
    title: "3D & Textured Modern Wallpaper",
    titleAr: "ورق جدران عصري ثلاثي الأبعاد وبملمس فاخر",
    category: "Wallpaper",
    image: "/walpaper/IMG-20261231-WA0039.jpg.jpeg",
    caption:
      "Architectural 3D wall texture transforming living rooms and bedrooms in a single day.",
    captionAr:
      "ورق جدران ثلاثي الأبعاد يجدد مظهر الصالات وغرف النوم خلال يوم واحد فقط.",
  },
  {
    id: "ws-wp-3",
    title: "Elegant Neutral Linen Wallpaper",
    titleAr: "ورق جدران بملمس الكتان المحايد الأنيق",
    category: "Wallpaper",
    image: "/walpaper/IMG-20261231-WA0135.jpg.jpeg",
    caption:
      "Subtle wipeable fabric-look wallpaper ideal for bright halls and villa corridors.",
    captionAr:
      "ورق جدران بمظهر قماشي ناعم وقابل للمسح مثالي للصالات وممرات الفلل.",
  },
  {
    id: "ws-wp-4",
    title: "Custom Accent Wall Mural & Paneling",
    titleAr: "جدارية ورق جدران مخصصة لجدار الديكور",
    category: "Wallpaper",
    image: "/walpaper/IMG-20261231-WA0145.jpg.jpeg",
    caption:
      "Statement mural wallpaper aligned with precision around wall trims and lighting.",
    captionAr:
      "ورق جدران جداري مميز مثبت بدقة حول ديكورات الجدار والإضاءة.",
  },
  {
    id: "ws-wp-5",
    title: "Bedroom & Living Room Designer Wallpaper",
    titleAr: "ورق جدران بتصميم راقٍ لغرف النوم والصالات",
    category: "Wallpaper",
    image: "/walpaper/IMG-20261231-WA0148.jpg.jpeg",
    caption:
      "Zero-mess 1-day wallpaper installation with complete sample books brought to your home.",
    captionAr:
      "تركيب ورق جدران نظيف خلال يوم واحد مع إحضار كتالوجات العينات إلى منزلك.",
  },
  {
    id: "ws-wp-6",
    title: "Washable Vinyl Interior Wallpaper",
    titleAr: "ورق جدران فينيل قابل للغسل للديكور الداخلي",
    category: "Wallpaper",
    image: "/walpaper/IMG-20261231-WA0174.jpg.jpeg",
    caption:
      "Durable moisture-resistant vinyl wallpaper fitted seamlessly from floor to ceiling.",
    captionAr:
      "ورق جدران فينيل متين مقاوم للرطوبة مركب بسلاسة من الأرض للسقف.",
  },
];
