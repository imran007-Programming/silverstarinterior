import type { Language } from "@/components/i18n/LanguageProvider";

export const categoryTranslations: Record<string, { ar: string; en: string }> = {
  All: { ar: "الكل", en: "All" },
  "Waterproof Floor SPC": { ar: "أرضيات SPC مقاومة للماء", en: "Waterproof Floor SPC" },
  "Floor Carpet": { ar: "سجاد وموكيت أرضيات", en: "Floor Carpet" },
  Curtains: { ar: "ستائر تفصيل", en: "Curtains" },
  "Arabic Majlis Sofa": { ar: "مجالس عربية", en: "Arabic Majlis Sofa" },
  "New Modern Sofa": { ar: "كنب مودرن جديد", en: "New Modern Sofa" },
  "Artificial Grass Carpet": { ar: "عشب صناعي", en: "Artificial Grass Carpet" },
  "Kitchen Cabinet": { ar: "خزائن ومطابخ", en: "Kitchen Cabinet" },
  Wallpaper: { ar: "ورق جدران", en: "Wallpaper" },
};

export function translateCategory(category: string, lang: Language): string {
  return categoryTranslations[category]?.[lang] ?? category;
}

export const serviceTranslations: Record<
  string,
  {
    title: string;
    shortTitle: string;
    shortDescription: string;
    description: string;
    features: string[];
    benefits: string[];
    startingPrice: string;
    turnaround: string;
  }
> = {
  "waterproof-floor-spc": {
    title: "أرضيات SPC مقاومة للماء",
    shortTitle: "أرضيات SPC",
    shortDescription:
      "أرضيات باركيه SPC مقاومة للماء 100% بنظام الكليك لوك، مقاومة للخدش مع عازل صوتي ونعلات مطابقة.",
    description:
      "جدد منزلك أو مكتبك بأرضيات SPC المقاومة للماء والرطوبة. مصممة بقلب حجري متين مقاوم للخدوش والحركة الكثيفة، ويتم تركيبها بنظافة فوق البلاط الموجود خلال يوم إلى يومين فقط.",
    features: [
      "قلب SPC صلب مقاوم للماء 100%",
      "مقاومة للخدش والرطوبة والبقع",
      "تركيب كليك لوك فوق البلاط بدون تكسير",
      "نعلات وحواف أبواب مطابقة للون",
    ],
    benefits: [
      "مثالية لغرف المعيشة والنوم والمطابخ والمكاتب",
      "تركيب سريع ونظيف بدون غبار أو إزالة الأرضية القديمة",
      "تشكيلة ألوان خشب البلوط والجوز والرمادي العصري",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
  "floor-carpet": {
    title: "سجاد وموكيت أرضيات",
    shortTitle: "سجاد وموكيت",
    shortDescription:
      "توريد وتركيب موكيت فاخر للغرف والدرج والمجالس وبلاط سجاد للمكاتب بأعلى دقة ونعومة.",
    description:
      "أضف الدفء والراحة وعزل الصوت لكل خطوة في منزلك أو مكتبك. نوفر ونركب موكيت غرف النوم الفاخر وموكيت الدرج والمجالس وبلاط السجاد المكتبي مع لباد عالي الكثافة.",
    features: [
      "موكيت فاخر ناعم وعالي الكثافة للغرف والدرج",
      "بلاط سجاد مكتبي وتجاري متين",
      "طبقة لباد سفلية مريحة وعازلة للصوت",
      "شد وتثبيت متقن للحواف والزوايا",
    ],
    benefits: [
      "راحة فائقة تحت القدمين مع تقليل الضوضاء",
      "ألياف مقاومة للبقع وسهلة التنظيف",
      "كتالوج واسع من الألوان والنقشات التركية والحديثة",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
  curtains: {
    title: "ستائر تفصيل",
    shortTitle: "ستائر",
    shortDescription:
      "تفصيل وتركيب ستائر بلاك أوت عازلة للحرارة والشمس، ستائر شيفون ويف، ومسارات مخفية وكهربائية.",
    description:
      "تحكم بالإضاءة والخصوصية والعزل الحراري بستائر مفصلة حسب المقاس من السقف للأرض. من ستائر الويف الفندقية المزدوجة إلى الستائر الكهربائية وبلاك أوت غرف النوم.",
    features: [
      "ستائر بلاك أوت عازلة للحرارة 100% مع شيفون",
      "تفصيل ويف عصري وكسرات كلاسيكية",
      "مسارات سقف مخفية ويدوية وكهربائية",
      "قياس ليزر دقيق وتركيب احترافي",
    ],
    benefits: [
      "تحجب أشعة الشمس الحارة وتساعد في تقليل استهلاك التكييف",
      "تفصيل خاص يناسب ارتفاع وعرض نوافذك بدقة",
      "مسارات متينة وسلسة للاستخدام اليومي",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "2–4 أيام",
  },
  "arabic-majlis-sofa": {
    title: "مجالس عربية",
    shortTitle: "مجالس عربية",
    shortDescription:
      "تفصيل مجالس عربية تقليدية وعصرية بإسفنج طبي عالي الكثافة وأقمشة مخمل وجاكار فاخرة مع خشب متين.",
    description:
      "اصنع مجلساً فخماً ومريحاً لاستقبال ضيوفك بتفصيل خاص يناسب مساحة غرفتك. سواء كنت تفضل المجالس الأرضية التراثية أو المجالس الخشبية المرتفعة الفاخرة، ننفذ كل التفاصيل بإتقان.",
    features: [
      "تصميم مجالس حرف U و L حسب مقاس الغرفة",
      "إسفنج طبي عالي الكثافة يدوم طويلاً",
      "أقمشة مخمل وجاكار وتركي فاخر",
      "مساند ووسائد وطاولات جانبية مطابقة",
    ],
    benefits: [
      "استغلال مثالي لمساحة المجلس لأكبر عدد من الضيوف",
      "خيارات متعددة بين التراثي الفخم والمودرن الراقي",
      "متوفر أيضاً خدمة التنجيد وتجديد الإسفنج",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "4–7 أيام",
  },
  "new-modern-sofa": {
    title: "كنب مودرن جديد",
    shortTitle: "كنب مودرن",
    shortDescription:
      "تفصيل كنب مودرن جديد حرف L وطقم صالات بأخشاب طبيعية متينة وأقمشة بوكليه وكتان ومخمل مقاوم للبقع.",
    description:
      "صمم قطعة الجلوس الرئيسية في صالتك بكنب مودرن جديد مفصل خصيصاً لمساحتك وألوان ديكورك. نستخدم أخشاباً متينة وإسفنجاً مريحاً مع أقمشة فاخرة سهلة التنظيف.",
    features: [
      "تفصيل كنب حرف L و U وأطقم صالات كاملة",
      "هياكل خشب صلب معالج عالي المتانة",
      "أقمشة بوكليه وكتان ومخمل سهلة التنظيف",
      "جلسات مريحة بدعم ممتاز للظهر والوسائد",
    ],
    benefits: [
      "مقاسات مخصصة تناسب صالتك تماماً بدون فراغات",
      "اختر نوع القماش واللون ودرجة النعومة بنفسك",
      "تنفيذ مباشر من الورشة بأسعار واضحة وعادلة",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "5–7 أيام",
  },
  "artificial-grass-carpet": {
    title: "عشب صناعي",
    shortTitle: "عشب صناعي",
    shortDescription:
      "تركيب عشب صناعي طبيعي المظهر مقاوم لأشعة الشمس للحدائق والأحواش والشرفات والأسطح مع تصريف للمياه.",
    description:
      "استمتع بحديقة خضراء طوال العام بدون ري أو قص. نوفر عشباً صناعياً مقاوماً للأشعة فوق البنفسجية يحافظ على لونه ونعومته تحت حرارة الصيف للفلل والشرفات والأسطح.",
    features: [
      "ألياف مقاومة للشمس والحرارة ولا يبهت لونها",
      "ارتفاعات متعددة من 20 مم إلى 50 مم",
      "قاعدة مثقبة لتصريف مياه الأمطار والتنظيف",
      "آمن وناعم للأطفال والحيوانات الأليفة",
    ],
    benefits: [
      "لا يحتاج ري أو قص أو صيانة مستمرة",
      "تحويل فوري للأحواش والشرفات وحدائق الفلل",
      "تثبيت محكم وفواصل غير مرئية",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
  "kitchen-cabinet": {
    title: "خزائن ومطابخ",
    shortTitle: "خزائن ومطابخ",
    shortDescription:
      "تفصيل خزائن مطابخ وملابس مقاومة للرطوبة بأدراج إغلاق هادئ (سوفت كلوز) وتشطيبات مطفية ولامعة.",
    description:
      "استغل كل سنتيمتر في مطبخك أو غرفة الملابس بخزائن مفصلة تدوم لسنوات. نصمم وننفذ خزائن مقاومة للرطوبة والحرارة مع مفصلات سوفت كلوز وتنظيم ذكي للأدراج والأرفف.",
    features: [
      "هياكل خزائن مقاومة للرطوبة والحرارة",
      "مفصلات وسكك أدراج إغلاق هادئ (سوفت كلوز)",
      "أبواب مطفية وأكريليك لامع وخشب عصري",
      "توزيع ذكي للأدراج والزوايا ووحدات التخزين",
    ],
    benefits: [
      "تصميم مخصص يناسب مساحة مطبخك أو غرفتك بدقة",
      "أسطح سهلة المسح والتنظيف ضد البخار والدهون",
      "تركيب شامل المقابض والإضاءة المخفية",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "7–10 أيام",
  },
  wallpaper: {
    title: "ورق جدران",
    shortTitle: "ورق جدران",
    shortDescription:
      "توريد وتركيب ورق جدران ثلاثي الأبعاد وكتان وفينيل قابل للغسل وبديل الخشب بفواصل غير مرئية.",
    description:
      "جدد غرف النوم والصالات والمكاتب خلال يوم واحد فقط. نوفر مئات التصاميم من ورق الجدران القابل للغسل والمناظر الجدارية وبديل الخشب مع تركيب متقن بدون فقاعات أو فواصل ظاهرة.",
    features: [
      "ورق جدران فينيل قابل للغسل وثلاثي الأبعاد",
      "تصاميم غرف أطفال وجدران ديكور مميزة",
      "إزالة الورق القديم وتجهيز الجدار قبل التركيب",
      "تركيب سلس بدون فقاعات وفواصل مخفية",
    ],
    benefits: [
      "تغيير كامل للغرفة في يوم واحد بدون رائحة دهان",
      "خامات متينة قابلة للمسح ومناسبة للممرات",
      "إحضار كتالوجات العينات مباشرة إلى منزلك",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
};

export const uiText = {
  ar: {
    brandName: "سيلفر ستار للديكور",
    brandSub: "خدمات الديكور والتصميم الداخلي",
    location: "993 شارع أم بشر، الوكرة، قطر",
    workingHours: "السبت – الخميس: 8:00 صباحاً – 9:00 مساءً",
    topBarPromo:
      "أرضيات SPC، سجاد، ستائر، مجالس عربية وخدمات ديكور متكاملة في قطر",
    bookFreeVisitShort: "احجز زيارة مجانية",
    nav: {
      "/": "الرئيسية",
      "/services": "خدماتنا",
      "/working-sample": "نماذج أعمالنا",
      "/portfolio": "معرض الأعمال",
      "/about": "من نحن",
      "/contact": "اتصل بنا",
    } as Record<string, string>,
    whatsapp: "واتساب",
    freeVisit: "زيارة مجانية",
    bookFreeVisit: "احجز زيارة مجانية",
    callNow: "اتصل الآن",
    home: "الرئيسية",
    heroSlides: [
      {
        id: "01",
        tabLabel: "مجالس وكنب",
        eyebrow: "مجالس عربية وكنب مودرن تفصيل",
        line1: "جلسات مصممة خصيصاً",
        line2: "لفخامة ودفء مجلسك.",
        subtitle:
          "تفصيل مجالس عربية فاخرة وكنب مودرن جديد حسب مقاسات غرفتك بدقة مع أجود الأقمشة والإسفنج الطبي.",
        primaryLabel: "تصفح خدماتنا",
        secondaryLabel: "احجز زيارة مجانية",
      },
      {
        id: "02",
        tabLabel: "أرضيات SPC وسجاد",
        eyebrow: "أرضيات SPC مقاومة للماء وسجاد",
        line1: "أرضيات متقنة تمنح",
        line2: "منزلك أناقة تدوم.",
        subtitle:
          "أرضيات SPC مقاومة للماء 100%، سجاد وموكيت فاخر، وعشب صناعي يتم تركيبها بنظافة خلال يوم إلى يومين.",
        primaryLabel: "عرض الأرضيات",
        secondaryLabel: "عرض سعر واتساب",
      },
      {
        id: "03",
        tabLabel: "ستائر وديكور",
        eyebrow: "ستائر، خزائن مطابخ وورق جدران",
        line1: "تشطيبات راقية تليق",
        line2: "بفيلا وشقق قطر.",
        subtitle:
          "ستائر بلاك أوت ويف عازلة للحرارة، خزائن مطابخ مفصلة، وورق جدران سلس بتركيب احترافي ونظيف.",
        primaryLabel: "تصفح الستائر",
        secondaryLabel: "نماذج أعمالنا",
      },
    ],
    highlights: [
      {
        title: "معاينة وقياس مجاني",
        subtitle: "قياسات ليزر دقيقة في منزلك أو مكتبك",
      },
      {
        title: "مقاسات وأقمشة حسب الطلب",
        subtitle: "نحضر كتالوجات العينات مباشرة إلى بابك",
      },
      {
        title: "أسعار واضحة وثابتة",
        subtitle: "عرض سعر شفاف بدون أي رسوم مخفية",
      },
    ],
    trustPillars: [
      {
        badge: "5 سنوات",
        title: "ضمان جودة التنفيذ",
        description:
          "تركيب متقن وخامات مختارة بعناية مع التزام تام بدعم ما بعد الخدمة.",
      },
      {
        title: "حرفيون متخصصون",
        description:
          "فريق متخصص لأرضيات SPC والسجاد والستائر والمجالس العربية والكنب والمطابخ.",
      },
      {
        title: "تركيب نظيف وفي الموعد",
        description:
          "التزام دقيق بالمواعيد مع حماية كاملة للأثاث وتسليم المكان نظيفاً.",
      },
    ],
    exploreService: {
      eyebrow: "استلهم لمساحتك",
      title: "تصفح حسب الخدمة",
      viewAllLink: "عرض جميع الخدمات",
      featuredBadge: "خدمة مميزة",
      freeSiteVisitTag: "معاينة مجانية",
      viewAllBtn: "عرض جميع الـ 8 خدمات",
    },
    process: {
      eyebrow: "قبل أن تبدأ",
      title: "خطوات بسيطة وواضحة.",
      askTeam: "تحدث مع فريقنا",
      steps: [
        {
          step: "01",
          title: "احجز زيارة مجانية",
          description:
            "تواصل معنا عبر واتساب أو الهاتف أو النموذج لتحديد موعد زيارة مجانية في الوقت المناسب لك.",
        },
        {
          step: "02",
          title: "القياس وعرض السعر",
          description:
            "نأخذ المقاسات الدقيقة ونعرض عليك عينات الخامات ونقدم عرض سعر ثابت وواضح.",
        },
        {
          step: "03",
          title: "التنفيذ والتركيب",
          description:
            "يقوم فريقنا المتخصص بالتفصيل والتركيب بأعلى دقة واهتمام بكل التفاصيل.",
        },
        {
          step: "04",
          title: "الفحص والتسليم",
          description:
            "نراجع معك كل تفصيلة للتأكد من رضاك التام مع ضمان جودة العمل.",
        },
      ],
    },
    showroom: {
      caption: "شاهد الخامات. المس الجودة. اختر في منزلك.",
      eyebrow: "متخصصو الديكور الداخلي في قطر",
      title: "جرب الخامات في مساحتك.",
      description:
        "اختيار أرضيات SPC أو السجاد أو الستائر أو أقمشة المجالس وخزائن المطابخ يصبح أسهل عندما ترى العينات تحت إضاءة غرفتك الحقيقية. فريقنا يزورك في الفيلا أو الشقة أو المكتب مجاناً.",
      coverageSub: "معاينة مجانية وإحضار العينات لجميع مناطق قطر",
      cta: "احجز زيارة مجانية",
    },
    customWork: {
      title: "صمم ديكور مساحتك معنا",
      paragraphs: [
        "كل فيلا ومجلس وشقة لها مقاساتها وإضاءتها الخاصة. بدلاً من الحلول الجاهزة، نقوم بتفصيل وتركيب كل مشروع بدقة تناسب مساحتك تماماً.",
        "من المجالس العربية والكنب المودرن إلى خزائن المطابخ المقاومة للرطوبة وأرضيات SPC والستائر والعشب الصناعي — أنت تختار اللون والخامة والتشطيب.",
        "شاركنا مقاسات غرفتك أو احجز زيارة معاينة مجانية لتحصل على عرض سعر واضح وشفاف قبل البدء.",
      ],
      cta: "تواصل معنا",
    },
    chooseUs: {
      title: "لماذا تختار خدماتنا؟",
      subtitle:
        "متخصصون موثوقون في ديكور المنازل والمكاتب بجودة تنفيذ عالية وأسعار شفافة.",
      learnMore: "المزيد",
      callWhatsapp: "تواصل واتساب",
      items: [
        {
          title: "معاينة مجانية مع العينات",
          description:
            "نزور منزلك أو مكتبك مع كتالوجات الأقمشة وورق الجدران وأرضيات SPC لتختار بثقة.",
        },
        {
          title: "أسعار واضحة بدون مفاجآت",
          description:
            "تحصل على عرض سعر مفصل وواضح قبل بدء أي عمل بدون أي تكاليف إضافية مخفية.",
        },
        {
          title: "فنيون وحرفيون مهرة",
          description:
            "خبرة عملية في المجالس العربية والستائر وأرضيات SPC والخزائن بأعلى مستوى تشطيب.",
        },
        {
          title: "تسليم نظيف وفي الموعد",
          description:
            "نحترم وقتك ومنزلك — نعمل بنظام ونظافة كاملة ونلتزم بموعد التسليم المتفق عليه.",
        },
      ],
    },
    portfolio: {
      eyebrow: "أحدث مشاريعنا",
      title: "مساحات منفذة في فلل ومكاتب قطر",
      description:
        "تصفح مجموعة من أعمالنا المنفذة في أرضيات SPC والسجاد والستائر والمجالس والكنب والعشب الصناعي والمطابخ وورق الجدران.",
      viewFull: "عرض معرض الأعمال الكامل",
    },
    locationSection: {
      eyebrow: "زرنا أو اطلب خدمة منزلية",
      title: "موقعنا في الوكرة.",
      subtitle:
        "زرنا في 993 شارع أم بشر، الوكرة، أو احجز زيارة معاينة مجانية في أي منطقة في قطر.",
      badgeLabel: "تغطية الخدمة",
      cardTitle: "يسعدنا زيارة مساحتك.",
      coverageAreas:
        "زيارات معاينة مجانية في الوكرة، الدوحة، الخليج الغربي، اللؤلؤة، لوسيل وجميع مناطق قطر.",
      directions: "افتح الاتجاهات في خرائط جوجل",
      whatsappBtn: "راسلنا على واتساب",
    },
    journal: {
      title: "أدلة وأفكار للديكور",
      subtitle:
        "نصائح عملية لاختيار أرضيات SPC والستائر والمجالس العربية وخزائن المطابخ لمنزلك.",
      posts: [
        {
          id: "j1",
          date: "21 ديسمبر 2026",
          category: "مجالس عربية وكنب",
          title: "كيف تختار كثافة الإسفنج والقماش المناسب لمجلسك العربي؟",
          href: "/services/arabic-majlis-sofa",
        },
        {
          id: "j2",
          date: "12 ديسمبر 2026",
          category: "أرضيات SPC مقاومة للماء",
          title: "لماذا تتفوق أرضيات SPC المقاومة للماء على الخشب التقليدي في قطر؟",
          href: "/services/waterproof-floor-spc",
        },
        {
          id: "j3",
          date: "04 ديسمبر 2026",
          category: "ستائر وديكور",
          title: "ستائر الويف البلاك أوت المزدوجة: أناقة وعزل حراري مثالي للفلل",
          href: "/services/curtains",
        },
      ],
    },
    faq: {
      eyebrow: "إجابات مفيدة",
      title: "قبل أن تحجز زيارتك.",
      moreQuestions: "لديك أسئلة أخرى؟ تواصل معنا",
      items: [
        {
          question: "هل المعاينة وأخذ المقاسات وعرض السعر مجانية فعلاً؟",
          answer:
            "نعم! نقدم خدمة المعاينة في الموقع وأخذ المقاسات الدقيقة وعرض السعر المكتوب مجاناً بالكامل وبدون أي التزام.",
        },
        {
          question: "هل تحضرون عينات الأرضيات والسجاد والستائر والأقمشة للمنزل؟",
          answer:
            "بالتأكيد. رؤية الألوان والخامات تحت إضاءة غرفتك الحقيقية تصنع فرقاً كبيراً، لذلك نحضر كتالوجات العينات مباشرة إلى منزلك.",
        },
        {
          question: "كم يستغرق وقت التركيب للأرضيات أو الستائر أو المجالس؟",
          answer:
            "أرضيات SPC والسجاد والعشب الصناعي وورق الجدران تستغرق عادة 1–2 يوم. الستائر 2–4 أيام، المجالس والكنب 4–7 أيام، وخزائن المطابخ 7–10 أيام.",
        },
        {
          question: "هل تخدمون الفلل السكنية والشقق والمكاتب التجارية؟",
          answer:
            "نعم، ننفذ مشاريع الفلل والشقق والمجالس والشرفات والحدائق والمكاتب التجارية في جميع مناطق قطر.",
        },
      ],
    },
    footer: {
      description:
        "تحويل الفلل والشقق والمكاتب بخدمات أرضيات SPC المقاومة للماء، السجاد، الستائر، المجالس العربية، الكنب المودرن، العشب الصناعي، خزائن المطابخ وورق الجدران.",
      talkWhatsapp: "تحدث معنا على واتساب",
      exploreHeading: "تصفح الموقع",
      servicesContactHeading: "الخدمات والتواصل",
      rights: "جميع الحقوق محفوظة.",
    },
    modal: {
      badge: "بدون أي التزام • العينات تصلك لباب منزلك",
      title: "احجز زيارة معاينة مجانية",
      successTitle: "تم استلام طلب الزيارة المجانية!",
      successDesc1: "شكراً لك،",
      successDesc2:
        "سيتواصل معك فريقنا قريباً لتأكيد موعد الزيارة. للرد الفوري يمكنك إرسال تفاصيلك مباشرة عبر واتساب.",
      sendWhatsapp: "إرسال عبر واتساب",
      close: "إغلاق",
      nameLabel: "الاسم الكامل *",
      namePlaceholder: "اكتب اسمك",
      phoneLabel: "رقم الهاتف / واتساب *",
      serviceLabel: "اختر الخدمة",
      multipleServices: "عدة خدمات",
      locationLabel: "المنطقة / المدينة",
      locationPlaceholder: "مثال: الوكرة، الدوحة، لوسيل",
      notesLabel: "ملاحظات (اختياري)",
      notesPlaceholder: "مساحة الغرفة، الوقت المناسب للزيارة، أو تفاصيل إضافية...",
      submit: "تأكيد حجز الزيارة المجانية",
    },
    workingSamples: {
      pageEyebrow: "معرض أعمالنا الحقيقية",
      pageTitle: "نماذج أعمالنا",
      pageDesc:
        "تصفح صوراً حقيقية من أعمالنا المنفذة وعينات الخامات في جميع الخدمات الـ 8. اضغط على أي صورة للتكبير أو طلب عمل مشابه عبر واتساب.",
      sectionEyebrow: "صور من أرض الواقع",
      sectionTitleSuffix: "نماذج أعمال",
      allSamplesLink: "جميع نماذج الأعمال",
      requestSimilar: "اطلب عملاً مشابهاً",
      ctaTitle: "أعجبك أحد الأعمال؟ احجز زيارة مجانية",
      ctaDesc:
        "أرسل لنا صورة غرفتك عبر واتساب أو احجز زيارة معاينة وقياس مجانية مع عينات الخامات.",
    },
    serviceDetail: {
      turnaround: "مدة التنفيذ المتوقعة",
      pricing: "التسعير",
      whatsIncluded: "ما تشمله الخدمة",
      scope: "نطاق العمل",
      whyLove: "لماذا يفضل عملاؤنا هذه الخدمة",
      quoteWhatsapp: "اطلب عرض سعر واتساب",
      relatedEyebrow: "اكتشف المزيد",
      relatedTitle: "خدمات ديكور أخرى قد تهمك",
      relatedDesc:
        "اجمع أكثر من خدمة في زيارة واحدة لتناسق الألوان وسرعة الإنجاز.",
      needServicePrefix: "هل تحتاج خدمة",
    },
    pages: {
      servicesEyebrow: "ماذا نقدم",
      servicesTitle: "خدمات ديكور متكاملة للمنازل والمكاتب",
      servicesDesc:
        "كل خدمة تشمل معاينة وقياس مجاني في الموقع، كتالوجات عينات تصل إلى بابك، وأسعاراً واضحة وثابتة.",
      servicesSectionEyebrow: "جميع الخدمات",
      servicesSectionTitle: "اختر الخدمة التي تحتاجها",
      servicesSectionDesc:
        "اضغط على أي خدمة لمعرفة التفاصيل ومشاهدة صور نماذج أعمالنا الحقيقية.",
      portfolioEyebrow: "أعمالنا",
      portfolioTitle: "تحويلات داخلية منفذة",
      portfolioDesc:
        "تصفح أعمالنا حسب الفئة في الفلل والشقق والمكاتب.",
      aboutEyebrow: "من نحن",
      aboutTitle: "حرفية وتنفيذ يشعرك بالراحة في منزلك",
      aboutDesc:
        "بخبرة تزيد عن 5 سنوات في التشطيبات والديكور الداخلي في قطر، نساعد أصحاب المنازل والشركات على تجديد مساحاتهم بنظافة وموثوقية وشفافية.",
      contactEyebrow: "تواصل معنا",
      contactTitle: "احجز زيارة معاينة مجانية",
      contactDesc:
        "هل ترغب بتجديد غرفة أو تجهيز فيلا كاملة؟ تواصل معنا عبر الهاتف أو واتساب أو النموذج أدناه لزيارة مجانية بدون التزام.",
      directContact: "التواصل المباشر",
      directContactDesc:
        "تفضل التحدث مباشرة؟ اتصل بنا أو أرسل صورة مساحتك على واتساب لتقدير سريع.",
      phoneLabel: "الهاتف / واتساب",
      emailLabel: "البريد الإلكتروني",
      coverageLabel: "العنوان والتغطية",
      hoursLabel: "ساعات العمل",
      instantWhatsapp: "محادثة واتساب فورية",
      formTitle: "احجز معاينتك المجانية الآن",
      formDesc: "املأ النموذج أدناه وسيتواصل معك فريقنا خلال ساعات قليلة.",
      formSubmit: "طلب معاينة مجانية",
      formAnother: "إرسال طلب آخر",
      ctaBadge: "معاينة مجانية",
      ctaDefaultTitle: "جاهز لتجديد منزلك أو مكتبك؟",
      ctaDefaultDesc:
        "احجز زيارة معاينة مجانية اليوم. نحضر لك العينات ونأخذ المقاسات ونقدم عرض سعر شفاف بدون أي التزام.",
      chatWhatsapp: "تواصل عبر واتساب",
      stats: [
        { value: "+5", label: "سنوات خبرة وحرفية" },
        { value: "+1,200", label: "مساحة تم تنفيذها" },
        { value: "100%", label: "أسعار واضحة وشفافة" },
        { value: "24 ساعة", label: "معاينة سريعة للموقع" },
      ],
    },
  },
  en: {
    brandName: "Silver Star Interior",
    brandSub: "INTERIOR & DECOR SERVICES",
    location: "993 Umm Bishr Street, Al Wakrah, Qatar",
    workingHours: "Sat – Thu: 8:00 AM – 9:00 PM",
    topBarPromo:
      "SPC Flooring, Carpets, Curtains, Arabic Majlis & Custom Interior Services",
    bookFreeVisitShort: "Book free visit",
    nav: {
      "/": "Home",
      "/services": "Services",
      "/working-sample": "Working Sample",
      "/portfolio": "Portfolio",
      "/about": "About",
      "/contact": "Contact",
    } as Record<string, string>,
    whatsapp: "WhatsApp",
    freeVisit: "Free Visit",
    bookFreeVisit: "Book Free Visit",
    callNow: "Call Now",
    home: "Home",
    heroSlides: [
      {
        id: "01",
        tabLabel: "MAJLIS & SOFAS",
        eyebrow: "ARABIC MAJLIS & MODERN SOFAS",
        line1: "Tailored seating for",
        line2: "warm, lasting gatherings.",
        subtitle:
          "Bespoke Arabic Majlis seating and custom-crafted modern sofas built to your exact room dimensions and fabric palette.",
        primaryLabel: "Explore Services",
        secondaryLabel: "Book Free Visit",
      },
      {
        id: "02",
        tabLabel: "FLOORING & SPC",
        eyebrow: "WATERPROOF FLOOR SPC & CARPETS",
        line1: "Precision floors that",
        line2: "elevate every step.",
        subtitle:
          "100% waterproof SPC wood flooring, plush wall-to-wall floor carpets, and UV-stabilized artificial grass installed cleanly in 1–2 days.",
        primaryLabel: "View Flooring",
        secondaryLabel: "WhatsApp Quote",
      },
      {
        id: "03",
        tabLabel: "CURTAINS & INTERIORS",
        eyebrow: "CURTAINS, CABINETS & WALLPAPER",
        line1: "Refined finishes for",
        line2: "modern villa living.",
        subtitle:
          "Thermal blackout wave curtains, modular soft-close kitchen cabinets, and seamless textured wallpaper fitted with white-glove precision.",
        primaryLabel: "Explore Curtains",
        secondaryLabel: "Working Samples",
      },
    ],
    highlights: [
      {
        title: "Free On-Site Measurement",
        subtitle: "Accurate laser measurements at your home",
      },
      {
        title: "Custom Sizes & Fabrics",
        subtitle: "Sample books brought right to your door",
      },
      {
        title: "Transparent Fixed Quotes",
        subtitle: "Clear estimates with zero hidden charges",
      },
    ],
    trustPillars: [
      {
        badge: "5Y",
        title: "5 Years Workmanship",
        description:
          "Durable installations and quality-checked materials backed by dependable after-service support.",
      },
      {
        title: "Master Craftsmanship",
        description:
          "Dedicated specialists for SPC floors, carpets, curtains, Arabic Majlis, sofas, and kitchen cabinets.",
      },
      {
        title: "Clean & On-Time Fitting",
        description:
          "Scheduled delivery and white-glove installation with full room protection and tidy handover.",
      },
    ],
    exploreService: {
      eyebrow: "Find Your Inspiration",
      title: "Explore by service",
      viewAllLink: "View All Services",
      featuredBadge: "Featured Service",
      freeSiteVisitTag: "Free Site Visit",
      viewAllBtn: "View All 8 Services",
    },
    process: {
      eyebrow: "Before You Book",
      title: "Service, made clearer.",
      askTeam: "Ask Our Team",
      steps: [
        {
          step: "01",
          title: "Book a Free Visit",
          description:
            "Reach out via WhatsApp, phone, or our contact form. We schedule a convenient on-site visit at zero cost.",
        },
        {
          step: "02",
          title: "Measure & Quote",
          description:
            "We take exact measurements, walk you through material samples, and share a transparent fixed-price quotation.",
        },
        {
          step: "03",
          title: "Precision Execution",
          description:
            "Our dedicated artisans fabricate and install your decor with meticulous attention to alignment and durability.",
        },
        {
          step: "04",
          title: "Final Walkthrough",
          description:
            "We inspect every detail with you to ensure complete satisfaction, backed by our workmanship warranty.",
        },
      ],
    },
    showroom: {
      caption: "SEE THE FABRICS. FEEL THE FINISH. DECIDE AT HOME.",
      eyebrow: "Your Local Interior & Decor Specialists",
      title: "Experience it in person.",
      description:
        "Choosing SPC flooring, carpets, curtains, Majlis fabrics, or kitchen finishes is easier when you see samples in your actual room lighting. Our team visits your villa, apartment, or office with full catalogs and exact laser measurements.",
      coverageSub: "Free on-site inspection & sample visit across all areas",
      cta: "Book Free Visit",
    },
    customWork: {
      title: "Customize Your Space With Us",
      paragraphs: [
        "Every villa, Majlis, and apartment has unique proportions and lighting. Instead of one-size-fits-all pieces, our workshop builds and installs every project around your exact measurements.",
        "From custom U-shape Arabic Majlis seating and modern L-shape sofas to moisture-resistant kitchen cabinets, waterproof SPC flooring, and floor-to-ceiling curtains — you choose the finish, texture, and color.",
        "Share your room dimensions or book a free on-site consultation and receive a clear, transparent quote before work begins.",
      ],
      cta: "Contact Us",
    },
    chooseUs: {
      title: "Choose Our Services",
      subtitle:
        "Reliable home & office interior specialists committed to clean craftsmanship and honest pricing.",
      learnMore: "Learn More",
      callWhatsapp: "Call WhatsApp",
      items: [
        {
          title: "Free Site Inspection & Samples",
          description:
            "Our specialists visit your home or office with fabric, wallpaper, and flooring catalogs so you can compare finishes in your actual lighting.",
        },
        {
          title: "Transparent Upfront Quotes",
          description:
            "No hidden charges or surprise add-ons. You receive a clear, itemized estimate before any work begins.",
        },
        {
          title: "Skilled Master Craftsmen",
          description:
            "From traditional Arabic Majlis upholstery to waterproof SPC floors and kitchen cabinets, our team delivers clean, long-lasting finishing.",
        },
        {
          title: "On-Time Clean Delivery",
          description:
            "We respect your schedule and your space—protecting floors and furniture during work and leaving every room spotless.",
        },
      ],
    },
    portfolio: {
      eyebrow: "Recent Projects",
      title: "Crafted Spaces Across Villas & Offices",
      description:
        "Browse a selection of our recent SPC flooring, carpet, curtain, Majlis, modern sofa, artificial grass, kitchen cabinet, and wallpaper installations.",
      viewFull: "View Full Portfolio",
    },
    locationSection: {
      eyebrow: "Come Visit Or Book Home Service",
      title: "Find us in Al Wakrah.",
      subtitle:
        "Visit us at 993 Umm Bishr Street, Al Wakrah, or book a free home visit anywhere in Qatar.",
      badgeLabel: "SERVICE COVERAGE",
      cardTitle: "We'd love to visit your space.",
      coverageAreas:
        "Free on-site visits across Al Wakrah, Doha, West Bay, The Pearl, Lusail & all major areas in Qatar.",
      directions: "Open Directions on Google Maps",
      whatsappBtn: "Message Us on WhatsApp",
    },
    journal: {
      title: "Interior Guides & Ideas",
      subtitle:
        "Practical tips on selecting SPC flooring, curtains, Majlis seating, and kitchen finishes for your space.",
      posts: [
        {
          id: "j1",
          date: "DECEMBER 21, 2026",
          category: "ARABIC MAJLIS & SOFAS",
          title: "How to Choose the Ideal Foam Density & Velvet for Your Arabic Majlis",
          href: "/services/arabic-majlis-sofa",
        },
        {
          id: "j2",
          date: "DECEMBER 12, 2026",
          category: "WATERPROOF FLOOR SPC",
          title: "Why Waterproof SPC Flooring Outperforms Traditional Wood in Humid Climates",
          href: "/services/waterproof-floor-spc",
        },
        {
          id: "j3",
          date: "DECEMBER 04, 2026",
          category: "CURTAINS & INTERIORS",
          title: "Double-Layer Wave Blackout Curtains: Keeping Villas Cool & Serene",
          href: "/services/curtains",
        },
      ],
    },
    faq: {
      eyebrow: "A Few Helpful Answers",
      title: "Before you book your visit.",
      moreQuestions: "More Questions? Talk To Us",
      items: [
        {
          question: "Is the site inspection and quotation really free?",
          answer:
            "Yes! We provide a completely free on-site measurement, design consultation, and written quotation with zero obligation.",
        },
        {
          question: "Do you bring flooring, carpet, fabric, and wallpaper samples to our home?",
          answer:
            "Absolutely. Seeing colors and textures under your room's natural lighting makes a huge difference, so our team brings SPC, carpet, curtain, sofa fabric, artificial grass, and wallpaper samples directly to you.",
        },
        {
          question: "How long does installation take for SPC flooring, curtains, or custom sofas?",
          answer:
            "Waterproof SPC flooring, floor carpet, artificial grass, and wallpaper usually take 1–2 days. Curtains take 2–4 days, custom Arabic Majlis or modern sofas take 4–7 days, and custom kitchen cabinets take 7–10 days.",
        },
        {
          question: "Do you handle both residential villas and commercial offices?",
          answer:
            "Yes, we serve apartments, private villas, Majlis rooms, balconies, gardens, and commercial offices with flexible scheduling.",
        },
      ],
    },
    footer: {
      description:
        "Transforming villas, apartments, and offices with Waterproof Floor SPC, Floor Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Artificial Grass Carpet, Kitchen Cabinets, and Wallpaper.",
      talkWhatsapp: "Talk to us on WhatsApp",
      exploreHeading: "Explore",
      servicesContactHeading: "Services & Contact",
      rights: "All rights reserved.",
    },
    modal: {
      badge: "Zero Obligation • Samples Brought to You",
      title: "Book a Free Site Visit",
      successTitle: "Free Visit Request Received!",
      successDesc1: "Thank you,",
      successDesc2:
        "Our team will contact you shortly to confirm your visit. You can also send your request directly on WhatsApp for an instant reply.",
      sendWhatsapp: "Send on WhatsApp",
      close: "Close",
      nameLabel: "Full Name *",
      namePlaceholder: "Your name",
      phoneLabel: "Phone / WhatsApp *",
      serviceLabel: "Select Service",
      multipleServices: "Multiple Services",
      locationLabel: "Area / Location",
      locationPlaceholder: "e.g. Al Wakrah, Doha, Lusail",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "Room size, preferred visit time, or color ideas...",
      submit: "Confirm Free Visit",
    },
    workingSamples: {
      pageEyebrow: "Real Work Showcase",
      pageTitle: "Working Samples",
      pageDesc:
        "Explore real photos of our completed installations and material samples across all 8 services. Click any photo to inspect full screen or request similar work on WhatsApp.",
      sectionEyebrow: "Real Project Photos",
      sectionTitleSuffix: "Working Samples",
      allSamplesLink: "All Working Samples",
      requestSimilar: "Request Similar",
      ctaTitle: "Like What You See? Book a Free Visit",
      ctaDesc:
        "Send us a photo of your room on WhatsApp or schedule a free on-site measurement with material samples brought to your door.",
    },
    serviceDetail: {
      turnaround: "Typical Turnaround",
      pricing: "Pricing",
      whatsIncluded: "What's Included",
      scope: "Service Scope",
      whyLove: "Why Clients Love This Service",
      quoteWhatsapp: "Quote via WhatsApp",
      relatedEyebrow: "Explore More",
      relatedTitle: "Related Interior Services",
      relatedDesc:
        "Combine multiple services in one visit for seamless color matching and faster completion.",
      needServicePrefix: "Need",
    },
    pages: {
      servicesEyebrow: "What We Do",
      servicesTitle: "Tailored Home & Office Decor Services",
      servicesDesc:
        "Every service includes a free on-site measurement, curated sample books brought to your door, and transparent fixed pricing.",
      servicesSectionEyebrow: "Full Catalog",
      servicesSectionTitle: "Choose the Service You Need",
      servicesSectionDesc:
        "Click any service below to explore included features, turnaround times, and real working sample photos.",
      portfolioEyebrow: "Our Work",
      portfolioTitle: "Completed Interior Transformations",
      portfolioDesc:
        "Filter by service category to explore our craftsmanship across residential villas, apartments, and offices.",
      aboutEyebrow: "About Us",
      aboutTitle: "Craftsmanship That Feels Like Home",
      aboutDesc:
        "With over 5 years of hands-on interior finishing experience, we help homeowners and businesses upgrade their spaces cleanly, reliably, and transparently.",
      contactEyebrow: "Get In Touch",
      contactTitle: "Book a Free Site Inspection",
      contactDesc:
        "Have a room to refresh or a full villa to upgrade? Reach out by phone, WhatsApp, or the form below for a zero-obligation visit.",
      directContact: "Direct Contact",
      directContactDesc:
        "Prefer talking directly? Call or message us on WhatsApp with a photo of your space for a quick estimate.",
      phoneLabel: "Phone / WhatsApp",
      emailLabel: "Email",
      coverageLabel: "Address & Coverage",
      hoursLabel: "Working Hours",
      instantWhatsapp: "Instant WhatsApp Chat",
      formTitle: "Book Your Free Site Inspection",
      formDesc:
        "Fill out the form below and we will get back to you within a few hours.",
      formSubmit: "Request Free Inspection",
      formAnother: "Submit Another Request",
      ctaBadge: "Free Site Inspection",
      ctaDefaultTitle: "Ready to Refresh Your Home or Office?",
      ctaDefaultDesc:
        "Schedule a free on-site inspection today. We bring material samples, measure your space, and give you a transparent quote with zero obligation.",
      chatWhatsapp: "Chat on WhatsApp",
      stats: [
        { value: "5+", label: "Years of Craftsmanship" },
        { value: "1,200+", label: "Spaces Transformed" },
        { value: "100%", label: "Transparent Pricing" },
        { value: "24h", label: "Fast Site Inspection" },
      ],
    },
  },
};

export function getLocalizedService(
  service: {
    slug: string;
    title: string;
    shortTitle: string;
    shortDescription: string;
    description: string;
    features: string[];
    benefits: string[];
    startingPrice: string;
    turnaround: string;
  },
  lang: Language
) {
  if (lang === "en") return service;
  const ar = serviceTranslations[service.slug];
  if (!ar) return service;
  return { ...service, ...ar };
}
