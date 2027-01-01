export interface BlogSection {
  heading: string;
  headingAr: string;
  body: string;
  bodyAr: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  date: string;
  dateAr: string;
  readTime: string;
  readTimeAr: string;
  category: string;
  categoryAr: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  image: string;
  relatedServiceSlug: string;
  sections: BlogSection[];
  tips: {
    en: string[];
    ar: string[];
  };
}

export const journalPosts: BlogPost[] = [
  {
    id: "j1",
    slug: "choose-arabic-majlis-foam-velvet",
    date: "DECEMBER 21, 2026",
    dateAr: "21 ديسمبر 2026",
    readTime: "4 min read",
    readTimeAr: "4 دقائق للقراءة",
    category: "ARABIC MAJLIS & SOFAS",
    categoryAr: "المجالس العربية والكنب",
    title: "How to Choose the Ideal Foam Density & Velvet for Your Arabic Majlis",
    titleAr: "كيف تختار كثافة الإسفنج والمخمل المثالي لمجلسك العربي",
    excerpt:
      "Learn how high-density orthopedic foam, solid wood framing, and stain-resistant Turkish velvet keep your Majlis looking regal for years.",
    excerptAr:
      "تعرف على كيفية اختيار الإسفنج الطبي عالي الكثافة والخشب الصلب والمخمل التركي المقاوم للبقع ليبقى مجلسك فخماً لسنوات.",
    image: "/working sample/arabic-majlis-u-shape-villa.jpeg",
    relatedServiceSlug: "arabic-majlis-sofa",
    sections: [
      {
        heading: "Why Foam Density Matters Most",
        headingAr: "لماذا تعد كثافة الإسفنج العامل الأهم",
        body: "A formal Arabic Majlis hosts family and guests for hours at a time. Low-density sponge flattens within months, leaving uneven dips. We recommend 36–40 density orthopedic foam paired with a soft fiber wrap on top so cushions stay supportive yet plush.",
        bodyAr:
          "يستضيف المجلس العربي العائلة والضيوف لساعات طويلة. الإسفنج منخفض الكثافة يهبط خلال أشهر قليلة ويسبب عدم استواء في الجلوس. نوصي بإسفنج طبي بكثافة 36 إلى 40 مع طبقة فايبر ناعمة علوية لتبقى الجلسة مريحة ومتماسكة.",
      },
      {
        heading: "Choosing Fabrics Built for Qatar Homes",
        headingAr: "اختيار الأقمشة المناسبة لمنازل قطر",
        body: "Turkish velvet, jacquard, and tightly woven linen offer both elegance and easy wipe-down maintenance. Always inspect fabric swatches inside your actual Majlis lighting before deciding—warm LED coves can shift cream and taupe tones noticeably.",
        bodyAr:
          "يوفر المخمل التركي والجاكار والكتان المنسوج بإحكام مزيجاً من الفخامة وسهولة التنظيف. احرص دائماً على معاينة عينات الأقمشة تحت إضاءة مجلسك الفعلية قبل الاختيار لأن الإضاءة الدافئة تؤثر على درجات اللون الكريمي والبيج.",
      },
      {
        heading: "Maximizing Seating with Custom U-Shape Layouts",
        headingAr: "استغلال المساحة بتصاميم حرف U المخصصة",
        body: "Laser-measuring every wall, doorway, and corner pillar lets you fit up to 25% more guests comfortably compared to ready-made sets, while integrating matching corner tables and armrest storage.",
        bodyAr:
          "أخذ المقاسات بالليزر لكل جدار وباب وعمود يتيح لك استيعاب ما يصل إلى 25% ضيوف أكثر براحة مقارنة بالأطقم الجاهزة، مع دمج طاولات الزوايا والمساند المتطابقة.",
      },
    ],
    tips: {
      en: [
        "Choose 36–40 density orthopedic foam for long-term bounce.",
        "Request stain-resistant easy-clean velvet for busy family halls.",
        "Match curtain wave tones with Majlis bolster piping for a designer finish.",
      ],
      ar: [
        "اختر إسفنجاً طبياً بكثافة 36–40 للحفاظ على متانة الجلسة.",
        "اطلب مخملاً مقاوماً للبقع وسهل التنظيف للصالات العائلية.",
        "نسّق ألوان الستائر مع حواف وسائد المجلس لمظهر متكامل وفاخر.",
      ],
    },
  },
  {
    id: "j2",
    slug: "waterproof-spc-flooring-guide-qatar",
    date: "DECEMBER 12, 2026",
    dateAr: "12 ديسمبر 2026",
    readTime: "3 min read",
    readTimeAr: "3 دقائق للقراءة",
    category: "WATERPROOF FLOOR SPC",
    categoryAr: "أرضيات SPC المقاومة للماء",
    title:
      "Why Waterproof SPC Flooring Outperforms Traditional Wood in Humid Climates",
    titleAr:
      "لماذا تتفوق أرضيات SPC المقاومة للماء على الخشب التقليدي في المناخات الرطبة",
    excerpt:
      "Discover why Stone Plastic Composite (SPC) click-lock planks resist water, scratches, and heat—and install cleanly over existing tiles in 1–2 days.",
    excerptAr:
      "اكتشف لماذا تقاوم ألواح SPC بنظام الكليك لوك الماء والخدوش والحرارة ويتم تركيبها بنظافة فوق البلاط خلال يوم إلى يومين.",
    image: "/working sample/spc-grey-oak-living-room.jpeg",
    relatedServiceSlug: "waterproof-floor-spc",
    sections: [
      {
        heading: "100% Waterproof Rigid Stone Core",
        headingAr: "قلب حجري صلب مقاوم للماء 100%",
        body: "Unlike traditional laminate or engineered hardwood that swells when mopped heavily or exposed to summer humidity, SPC flooring has a rigid limestone-polymer core that never warps, cups, or absorbs moisture.",
        bodyAr:
          "على عكس الباركيه التقليدي الذي ينتفخ عند المسح بالماء أو التعرض لرطوبة الصيف، تتميز أرضيات SPC بقلب حجري بوليمري صلب لا يتمدد ولا يتقوس ولا يمتص الرطوبة أبداً.",
      },
      {
        heading: "Zero Demolition Over Existing Tiles",
        headingAr: "تركيب بدون تكسير فوق البلاط الموجود",
        body: "SPC click-lock planks install directly over level ceramic or marble tiles with a thin acoustic underlay. That means no dust, no loud jackhammers, and most apartments or villa rooms are finished in just 1–2 days.",
        bodyAr:
          "تُركّب ألواح SPC مباشرة فوق السيراميك أو الرخام المستوي مع طبقة عازل صوتي رقيقة، مما يعني عدم وجود غبار أو تكسير وإنجاز معظم الغرف خلال يوم إلى يومين فقط.",
      },
      {
        heading: "Choosing Between Oak, Walnut & Herringbone",
        headingAr: "الاختيار بين البلوط والجوز ونقشة الهيرنجبون",
        body: "Light natural oak and ash grey make apartments feel wider and brighter, while chevron and dark walnut add architectural richness to formal lounges and master bedrooms.",
        bodyAr:
          "تمنح درجات البلوط الفاتح والرمادي إحساساً بالاتساع والإشراق للشقق، بينما تضيف نقشة الشيفرون والجوز الداكن فخامة معمارية للصالات وغرف النوم الرئيسية.",
      },
    ],
    tips: {
      en: [
        "Always check for a 0.5mm wear layer for heavy family or office use.",
        "Pair planks with matching waterproof skirting and brass door trims.",
        "Safe for kitchens, hallways, staircases, and commercial offices.",
      ],
      ar: [
        "تأكد من وجود طبقة حماية علوية قوية للاستخدام العائلي والمكتبي الكثيف.",
        "استخدم نعلات مقاومة للماء وحواف أبواب مطابقة لإنهاء مثالي.",
        "مناسبة تماماً للمطابخ والممرات والدرج والمكاتب التجارية.",
      ],
    },
  },
  {
    id: "j3",
    slug: "wave-blackout-remote-control-curtains",
    date: "DECEMBER 04, 2026",
    dateAr: "04 ديسمبر 2026",
    readTime: "4 min read",
    readTimeAr: "4 دقائق للقراءة",
    category: "CURTAINS & INTERIORS",
    categoryAr: "الستائر والديكور الداخلي",
    title:
      "Double-Layer Wave Blackout & Remote Control Curtains: Keeping Villas Cool",
    titleAr:
      "ستائر الويف البلاك أوت المزدوجة والكهربائية بالريموت: الحفاظ على برودة الفلل",
    excerpt:
      "How thermal blackout linings, sheer wave drapes, and silent motorized tracks block harsh sun and elevate floor-to-ceiling windows.",
    excerptAr:
      "كيف تحجب بطانات البلاك أوت الحرارية وشيفون الويف والمسارات الكهربائية الصامتة حرارة الشمس وترتقي بنوافذ الفيلا.",
    image: "/working sample/curtains-warm-beige-wave.jpeg",
    relatedServiceSlug: "curtains",
    sections: [
      {
        heading: "Thermal Insulation That Cuts Heat",
        headingAr: "عزل حراري يقلل حرارة الشمس",
        body: "Triple-weave blackout curtains block up to 99% of direct sunlight and reduce heat transfer through panoramic villa glass—helping your AC maintain a cool, comfortable temperature effortlessly.",
        bodyAr:
          "تحجب ستائر البلاك أوت ثلاثية النسج حتى 99% من أشعة الشمس المباشرة وتقلل انتقال الحرارة عبر الزجاج الواسع، مما يساعد التكييف على الحفاظ على برودة الغرفة بسهولة.",
      },
      {
        heading: "Effortless Remote Control Motorized Tracks",
        headingAr: "مسارات كهربائية سلسة بالريموت كنترول",
        body: "For tall double-height windows and wide Majlis walls, motorized curtain tracks let you open and close heavy blackout drapes silently with a single button press—without tugging on fabric.",
        bodyAr:
          "للنوافذ المرتفعة وجدران المجالس العريضة، تتيح لك المسارات الكهربائية فتح وإغلاق الستائر الثقيلة بصمت تام بضغطة زر واحدة بدون شد القماش.",
      },
      {
        heading: "The Hotel-Style Double Wave Look",
        headingAr: "إطلالة الويف المزدوجة بطراز الفنادق",
        body: "Mounting a recessed ceiling track with airy white sheer in front and neutral beige or silver-grey blackout behind gives clean vertical ripples from ceiling to floor.",
        bodyAr:
          "تركيب مسار سقف مخفي مع شيفون أبيض ناعم وستارة بلاك أوت بدرجات البيج أو الرمادي يمنح تموجات عمودية متناسقة من السقف إلى الأرض.",
      },
    ],
    tips: {
      en: [
        "Mount tracks as close to the ceiling as possible to make rooms look taller.",
        "Use double tracks (sheer + blackout) for flexible daytime & nighttime privacy.",
        "Motorized tracks extend curtain life by preventing uneven hand pulling.",
      ],
      ar: [
        "ركّب المسار بأقرب ما يمكن للسقف لإعطاء الغرفة ارتفاعاً وفخامة أكبر.",
        "استخدم مساراً مزدوجاً (شيفون + بلاك أوت) للتحكم المرن في الإضاءة والخصوصية.",
        "المسارات الكهربائية تحافظ على القماش لسنوات لأنها تمنع الشد اليدوي غير المتساوي.",
      ],
    },
  },
  {
    id: "j4",
    slug: "mosjid-carpet-buying-installation-guide",
    date: "NOVEMBER 26, 2026",
    dateAr: "26 نوفمبر 2026",
    readTime: "4 min read",
    readTimeAr: "4 دقائق للقراءة",
    category: "MOSJID CARPET",
    categoryAr: "سجاد المساجد",
    title:
      "Complete Guide to Cushioned Mosjid Carpets, Saf Lines & Turkish Weaves",
    titleAr:
      "الدليل الشامل لاختيار سجاد المساجد المبطن وخطوط الصفوف والنسج التركي",
    excerpt:
      "What to look for in mosque and prayer hall carpeting: orthopedic underlay thickness, aligned saf rows, anti-static yarn, and seamless pillar fitting.",
    excerptAr:
      "أهم المعايير عند اختيار سجاد المساجد والمصليات: سماكة اللباد الطبي، محاذاة صفوف الصلاة، الألياف المضادة للكهرباء الساكنة، والتركيب المتقن.",
    image: "/masjid_carpets/Gemini_Generated_Image_29d663bab266031b.jpeg",
    relatedServiceSlug: "mosjid-carpet",
    sections: [
      {
        heading: "Orthopedic Underlay for Sujood Comfort",
        headingAr: "لباد طبي مبطن لراحة السجود",
        body: "Worshippers kneel and prostrate five times daily, so underlay quality matters just as much as the carpet surface. Pairing high-density 12mm–16mm orthopedic underlay beneath dense Turkish pile cushions knees and joints noticeably.",
        bodyAr:
          "يؤدي المصلون الصلوات الخمس يومياً، لذا فإن جودة اللباد السفلي لا تقل أهمية عن سطح السجاد. استخدام لباد طبي بسماكة 12–16 مم أسفل السجاد التركي الكثيف يوفر راحة ممتازة للركبتين والمفاصل.",
      },
      {
        heading: "Precision Saf Alignment & Mihrab Borders",
        headingAr: "محاذاة دقيقة لصفوف الصلاة وإطارات المحراب",
        body: "Clear, straight saf lines keep congregations aligned naturally. Our installers laser-align every roll toward the Qibla and custom-trim neatly around marble columns and wall niches with invisible seams.",
        bodyAr:
          "تساعد خطوط الصفوف الواضحة والمستقيمة على انتظام المصلين بسهولة. يقوم فريقنا بمحاذاة كل رول بالليزر نحو القبلة مع قص دقيق حول الأعمدة والزوايا بدون فواصل ظاهرة.",
      },
      {
        heading: "Anti-Static & Easy-Vacuum Durability",
        headingAr: "متانة عالية وسهولة في التنظيف اليومي",
        body: "Heat-set polypropylene and wool-blend Turkish/Belgian yarns resist matting, static shocks, and heavy daily vacuuming while keeping emerald green, burgundy, and navy colors vibrant.",
        bodyAr:
          "تقاوم الألياف التركية والبلجيكية المعالجة الانضغاط والكهرباء الساكنة والتنظيف اليومي بالمكنسة مع الحفاظ على ثبات ألوان الأخضر الزمردي والعنابي والكحلي.",
      },
    ],
    tips: {
      en: [
        "Choose 12mm–16mm high-density underlay for maximum knee comfort.",
        "Confirm Qibla angle with laser alignment before cutting carpet rolls.",
        "Request free sample rolls to test pile softness and color under hall lighting.",
      ],
      ar: [
        "اختر لباداً عالي الكثافة بسماكة 12–16 مم لأقصى راحة أثناء السجود.",
        "تأكد من ضبط اتجاه القبلة بالليزر قبل قص وتثبيت رولات السجاد.",
        "اطلب عينات مجانية لتجربة نعومة الوبر واللون تحت إضاءة المسجد.",
      ],
    },
  },
  {
    id: "j5",
    slug: "custom-upholstered-bed-bedroom-guide",
    date: "NOVEMBER 18, 2026",
    dateAr: "18 نوفمبر 2026",
    readTime: "3 min read",
    readTimeAr: "3 دقائق للقراءة",
    category: "CUSTOM BED",
    categoryAr: "أسرة تفصيل",
    title:
      "Custom Upholstered Beds & Tall Fluted Headboards: Hotel-Style Bedroom Tips",
    titleAr:
      "الأسرة المنجدة التفصيل والألواح الرأسية الطويلة: نصائح لغرفة نوم بطراز الفنادق",
    excerpt:
      "How a custom-made velvet bed frame, vertical fluted headboard, and warm LED accents turn any bedroom into a calm luxury suite.",
    excerptAr:
      "كيف يحول السرير المنجد بالمخمل واللوح الرأسي المضلع وإضاءة LED الدافئة غرفة نومك إلى جناح فندقي هادئ وفاخر.",
    image: "/working sample/bed-tall-headboard-grey.jpeg",
    relatedServiceSlug: "bed",
    sections: [
      {
        heading: "Why Custom Beds Beat Store-Bought Frames",
        headingAr: "لماذا تتفوق الأسرة التفصيل على الجاهزة",
        body: "Custom beds are built to your exact mattress dimensions (King, Super King, Queen, or kids' sizes) using reinforced kiln-dried hardwood frames—eliminating squeaks and matching your exact curtain and carpet shades.",
        bodyAr:
          "تُصنع الأسرة التفصيل وفق مقاس مرتبتك الدقيق باستخدام هياكل خشب صلب معزز يمنع أي أصوات أو صرير، مع إمكانية مطابقة لون القماش تماماً مع الستائر والسجاد.",
      },
      {
        heading: "Tall Fluted Headboards & Soft Velvet",
        headingAr: "ألواح رأسية طويلة مضلعة ومخمل ناعم",
        body: "Vertical channeled headboards draw the eye upward, creating a boutique hotel centerpiece. Soft grey, warm cream, and sand bouclé fabrics stay comfortable when leaning back to read or relax.",
        bodyAr:
          "تمنح الألواح الرأسية المضلعة عمودياً الغرفة ارتفاعاً وفخامة بطراز الفنادق البوتيكية، بينما توفر أقمشة المخمل الرمادي والكريمي والبوكليه راحة ناعمة عند الاستناد.",
      },
      {
        heading: "Smart Storage & Warm LED Details",
        headingAr: "تخزين ذكي ولمسات إضاءة LED دافئة",
        body: "Adding hydraulic lift-up under-bed storage keeps extra bedding neatly hidden, while concealed vertical LED strips along the headboard provide soft evening ambiance.",
        bodyAr:
          "إضافة تخزين هيدروليكي أسفل السرير يحفظ المفارش الإضافية بنظام، بينما تمنح إضاءة LED المخفية على جانبي اللوح الرأسي أجواء مسائية دافئة وهادئة.",
      },
    ],
    tips: {
      en: [
        "Coordinate headboard upholstery with your bedroom blackout curtains.",
        "Opt for rounded cushioned corners in family and kids' bedrooms.",
        "Pair with custom matching nightstands for a seamless built-in look.",
      ],
      ar: [
        "نسّق قماش اللوح الرأسي للسرير مع ألوان ستائر البلاك أوت في الغرفة.",
        "اختر حواف مبطنة ودائرية لمزيد من الأمان في غرف العائلة والأطفال.",
        "أضف طاولات جانبية مفصلة مطابقة لمظهر متكامل وأنيق.",
      ],
    },
  },
  {
    id: "j6",
    slug: "artificial-grass-custom-cabinet-tips",
    date: "NOVEMBER 09, 2026",
    dateAr: "09 نوفمبر 2026",
    readTime: "4 min read",
    readTimeAr: "4 دقائق للقراءة",
    category: "OUTDOOR & CABINETS",
    categoryAr: "العشب الصناعي والخزائن",
    title:
      "Upgrading Villa Gardens with UV Artificial Grass & Full-Height Custom Cabinets",
    titleAr:
      "تطوير حدائق الفلل بالعشب الصناعي المقاوم للشمس وخزائن التفصيل الكاملة",
    excerpt:
      "Two high-impact upgrades for Qatar villas: evergreen UV-stabilized garden turf with zero watering, and sleek floor-to-ceiling soft-close cabinets.",
    excerptAr:
      "تحديثان عمليان لفلل قطر: عشب صناعي أخضر مقاوم للشمس بدون ري، وخزائن تفصيل من الأرض للسقف بأدراج إغلاق هادئ.",
    image: "/working sample/artificial-grass-villa-courtyard.jpeg",
    relatedServiceSlug: "artificial-grass-carpet",
    sections: [
      {
        heading: "Evergreen Villa Yards Without Watering",
        headingAr: "حدائق خضراء طوال العام بدون ري",
        body: "Natural grass struggles in intense summer heat and consumes heavy water. Multi-tone 35mm–45mm UV-stabilized artificial turf stays soft, green, and drainable year-round for courtyards, rooftops, and kids' play zones.",
        bodyAr:
          "يصعب الحفاظ على العشب الطبيعي في حرارة الصيف ويستهلك الكثير من المياه. العشب الصناعي المقاوم للأشعة فوق البنفسجية بسماكة 35–45 مم يبقى ناعماً وأخضر طوال العام مع تصريف ممتاز للمياه.",
      },
      {
        heading: "Floor-to-Ceiling Custom Cabinets Maximize Space",
        headingAr: "خزائن من الأرض للسقف لأقصى استغلال للمساحة",
        body: "Extending wardrobes and kitchen cabinets all the way to the ceiling eliminates dusty top gaps and adds up to 30% extra storage. Matte white, warm taupe, and tinted glass doors with vertical LED strips keep rooms sleek.",
        bodyAr:
          "امتداد الخزائن والدواليب حتى السقف يمنع تراكم الغبار ويوفر حتى 30% مساحة تخزين إضافية، مع أبواب مطفية أو زجاجية داكنة وإضاءة LED داخلية أنيقة.",
      },
      {
        heading: "Combine Projects in One Free Site Visit",
        headingAr: "اجمع مشاريعك في زيارة معاينة مجانية واحدة",
        body: "Booking one measurement visit for your outdoor turf, indoor cabinets, and flooring saves time and ensures every finish across your villa feels cohesive.",
        bodyAr:
          "حجز زيارة معاينة واحدة للعشب الخارجي والخزائن الداخلية والأرضيات يوفر وقتك ويضمن تناسق جميع التشطيبات في فيلتك.",
      },
    ],
    tips: {
      en: [
        "Choose UV-stabilized turf with perforated drainage backing for outdoor yards.",
        "Always specify soft-close hinges and moisture-resistant carcasses for cabinets.",
        "Combine vertical grass walls with fluted wood slats and warm lights for patios.",
      ],
      ar: [
        "اختر عشباً صناعياً مقاوماً للأشعة فوق البنفسجية بقاعدة مثقبة لتصريف المياه.",
        "احرص على استخدام مفصلات سوفت كلوز وهياكل مقاومة للرطوبة في الخزائن.",
        "ادمج جدران العشب الصناعي مع شرائح بديل الخشب والإضاءة الدافئة للجلسات الخارجية.",
      ],
    },
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}
