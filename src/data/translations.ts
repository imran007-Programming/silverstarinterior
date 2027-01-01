import type { Language } from "@/components/i18n/LanguageProvider";

export const categoryTranslations: Record<string, { ar: string; en: string }> = {
  All: { ar: "الكل", en: "All" },
  "Waterproof Floor SPC": {
    ar: "أرضيات SPC مقاومة للماء",
    en: "Waterproof Floor SPC",
  },
  "Floor Carpet": { ar: "سجاد الأرضيات", en: "Floor Carpet" },
  "Mosjid Carpet": { ar: "سجاد المساجد", en: "Mosjid Carpet" },
  Curtains: { ar: "ستائر", en: "Curtains" },
  "Arabic Majlis Sofa": { ar: "كنب مجلس عربي", en: "Arabic Majlis Sofa" },
  "New Modern Sofa": { ar: "كنب مودرن جديد", en: "New Modern Sofa" },
  "Custom Bed": { ar: "أسرة تفصيل", en: "Custom Bed" },
  "Artificial Grass Carpet": {
    ar: "سجاد العشب الصناعي",
    en: "Artificial Grass Carpet",
  },
  Cabinet: { ar: "خزائن", en: "Cabinet" },
  Wallpaper: { ar: "ورق الجدران", en: "Wallpaper" },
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
    shortTitle: "أرضيات SPC مقاومة للماء",
    shortDescription:
      "أرضيات خشبية SPC (مركب الحجر والبلاستيك) مقاومة للماء 100% بنظام القفل بالكبس، مقاومة للخدش مع طبقة عازلة للصوت ونعلات مطابقة.",
    description:
      "قم بترقية منزلك أو مكتبك بأرضيات SPC فائقة المتانة والمقاومة للماء. مصممة بقلب حجري بوليمري صلب، تقاوم ألواح SPC الرطوبة والخدوش والحركة الكثيفة، ويتم تركيبها بنظافة فوق البلاط الموجود خلال 1–2 يوم فقط.",
    features: [
      "قلب SPC صلب مقاوم للماء 100%",
      "مقاومة للخدش والنمل الأبيض والبقع",
      "تركيب بنظام القفل بالكبس فوق البلاط الموجود",
      "نعلات مطابقة وحواف عتبات الأبواب",
    ],
    benefits: [
      "مثالية لغرف المعيشة وغرف النوم والمطابخ والمكاتب",
      "تركيب سريع بقليل من الغبار بدون تكسير الأرضية",
      "تشطيبات البلوط الطبيعي والجوز والشيفرون والرمادي العصري",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
  "floor-carpet": {
    title: "سجاد الأرضيات",
    shortTitle: "سجاد الأرضيات",
    shortDescription:
      "سجاد سكني ناعم من الجدار إلى الجدار، سجاد المجالس، سجاد الدرج، وبلاط سجاد تجاري شديد التحمل يتم تركيبه بدقة.",
    description:
      "أضف الدفء والراحة والعزل الصوتي لكل خطوة. نقوم بتوريد وتركيب سجاد غرف النوم الناعم من الجدار إلى الجدار، وسجاد المجالس الفاخر، وبلاط سجاد المكاتب المتين مع طبقة لباد صوتي عالية الكثافة.",
    features: [
      "سجاد ناعم وذو وبر حلقي من الجدار إلى الجدار",
      "بلاط سجاد معياري للمكاتب والاستخدام التجاري",
      "طبقة لباد سفلية مبطنة عالية الكثافة",
      "شد سلس للحواف وتشذيب مرتب",
    ],
    benefits: [
      "راحة ناعمة تحت القدمين مع تقليل فائق للضوضاء",
      "ألياف مقاومة للبقع مصممة لحركة العائلة والمكاتب",
      "كتالوج واسع من الألوان والقوام والأنماط الكلاسيكية",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
  "mosjid-carpet": {
    title: "سجاد المساجد",
    shortTitle: "سجاد المساجد",
    shortDescription:
      "سجاد مساجد وقاعات صلاة مبطن عالي الكثافة بخطوط صفوف متقنة وإطارات محراب وألياف تركية متينة مضادة للكهرباء الساكنة.",
    description:
      "نقوم بتوريد وتركيب سجاد المساجد الفاخر المصمم للصلوات اليومية والحركة الكثيفة. يتميز بتبطين طبي سميك ومحاذاة واضحة لصفوف الصلاة ونسج تركي وبلجيكي مقاوم للبقع.",
    features: [
      "صفوف صلاة متراصة وإطارات محراب كلاسيكية",
      "طبقة لباد سفلية سميكة مبطنة وعازلة للصوت",
      "ألياف متينة مضادة للكهرباء الساكنة وسهلة التنظيف",
      "قص ليزر دقيق حول الأعمدة والزوايا",
    ],
    benefits: [
      "راحة فائقة للركبتين والقدمين أثناء الصلوات الطويلة",
      "يحافظ على غنى اللون وارتفاع الوبر مع الاستخدام اليومي",
      "متوفر للمساجد ومصليات المنازل والمجالس",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "2–4 أيام",
  },
  curtains: {
    title: "ستائر",
    shortTitle: "ستائر",
    shortDescription:
      "ستائر بلاك أوت عازلة للحرارة مخيطة حسب الطلب، ستائر كهربائية بالريموت كنترول، ستائر شيفون ويف خفيفة، وستائر خشبية عصرية.",
    description:
      "تحكم في ضوء الشمس والحرارة والخصوصية بسهولة بستائر مفصلة من السقف إلى الأرض ومسارات كهربائية بالريموت كنترول. من ستائر الويف المزدوجة بطراز الفنادق إلى الستائر الكهربائية الذكية والستائر الخشبية.",
    features: [
      "مسارات ستائر كهربائية ذكية تعمل بالريموت كنترول",
      "أقمشة بلاك أوت عازلة للحرارة 100% وشيفون ويف",
      "طيات ويف عصرية وكسرات كلاسيكية",
      "قياس ليزر دقيق وستائر خشبية",
    ],
    benefits: [
      "فتح وإغلاق الستائر الطويلة بسهولة عبر الريموت كنترول",
      "تحجب أشعة الشمس القاسية وتخفض تكاليف التبريد الداخلي",
      "مسارات متينة صامتة وسلسة يدوية وكهربائية",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "2–4 أيام",
  },
  "arabic-majlis-sofa": {
    title: "كنب مجلس عربي",
    shortTitle: "كنب مجلس عربي",
    shortDescription:
      "جلسات مجلس عربي تقليدية وعصرية مصممة حسب الطلب بإسفنج طبي عالي الكثافة وأقمشة جاكار ومخمل غنية وخشب منحوت.",
    description:
      "اصنع مساحة استقبال فخمة ومريحة بكنب مجلس عربي مصنوع حسب الطلب. سواء كنت تفضل جلسات المجلس الأرضية الكلاسيكية بالوسائد المطرزة أو أطقم المجالس الفاخرة بإطار خشبي مرتفع، نقوم بتفصيل كل تفصيلة لتناسب غرفتك.",
    features: [
      "تصاميم مجالس مخصصة بشكل حرف U و L",
      "إسفنج طبي عالي الكثافة يدوم طويلاً",
      "أقمشة مخمل وجاكار وأقمشة تركية فاخرة",
      "مساند ووسائد ذراعين ووسائد زينة مطابقة",
    ],
    benefits: [
      "مصنوعة وفق أبعاد الغرفة الدقيقة لأكبر عدد من مقاعد الضيوف",
      "خيار بين الطراز التراثي التقليدي أو الفخامة المعاصرة",
      "متوفر أيضاً: إعادة التنجيد الكامل وتجديد الإسفنج",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "4–7 أيام",
  },
  "new-modern-sofa": {
    title: "كنب مودرن جديد",
    shortTitle: "كنب مودرن جديد",
    shortDescription:
      "كنب مودرن معاصر مصنوع حسب الطلب بشكل حرف L ومعياري وزاوية ولغرف المعيشة بهياكل خشب صلب وتنجيد مقاوم للبقع.",
    description:
      "صمم القطعة المحورية لغرفة معيشتك بكنب مودرن جديد تماماً مصمم حسب مساحتك الدقيقة ولوحة ألوانك. نصنع أطقم زوايا أنيقة وكنب منجد فخم وأطقم شقق مدمجة باستخدام هياكل خشب صلب مجفف وأقمشة فاخرة.",
    features: [
      "أطقم كنب مخصصة بشكل حرف L و U و 3+2+1",
      "هياكل هيكلية من الخشب الصلب المجفف",
      "أقمشة بوكليه وكتان ومخمل سهلة التنظيف",
      "مقاعد مريحة بنوابض جيبية وإسفنج ناعم",
    ],
    benefits: [
      "أبعاد مفصلة لتناسب تصميم غرفة معيشتك بدقة",
      "اختر ملمس القماش المفضل وتشطيب الأرجل ودرجة الصلابة",
      "حرفية مباشرة من الورشة بأسعار واضحة وعادلة",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "5–7 أيام",
  },
  bed: {
    title: "أسرة تفصيل",
    shortTitle: "أسرة تفصيل",
    shortDescription:
      "أسرة منجدة مصنوعة حسب الطلب، ألواح رأسية طويلة مضلعة، هياكل أسرة مخملية، أسرة بإضاءة LED، وطاولات جانبية مطابقة لغرفة نومك.",
    description:
      "حول غرفة نومك إلى جناح فندقي فاخر بسرير مصنوع حسب الطلب وفق مقاس مرتبتك الدقيق واختيارك للقماش. نصنع هياكل خشب صلب منجدة وألواح رأسية مبطنة من الأرض للسقف وأسرة أطفال مع طاولات جانبية مطابقة.",
    features: [
      "هياكل خشب صلب بمقاسات كينج وكوين ومقاسات خاصة",
      "ألواح رأسية طويلة عمودية مضلعة وكابيتونيه",
      "خيارات تنجيد بالمخمل الناعم والبوكليه والكتان",
      "تخزين هيدروليكي اختياري وإضاءة LED دافئة",
    ],
    benefits: [
      "متناسقة تماماً مع ستائر وأرضيات غرفة نومك",
      "هيكل خشبي معزز متين بدون أي صرير",
      "توصيل وتركيب نظيف مباشرة داخل غرفة نومك",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "4–6 أيام",
  },
  "artificial-grass-carpet": {
    title: "سجاد العشب الصناعي",
    shortTitle: "سجاد العشب الصناعي",
    shortDescription:
      "عشب صناعي بمظهر طبيعي مقاوم للأشعة فوق البنفسجية لحدائق الفلل والشرفات والأسطح والأفنية ومناطق اللعب مع تصريف مناسب للمياه.",
    description:
      "استمتع بحديقة خضراء طوال العام بدون ري أو قص. يبقى سجاد العشب الصناعي متعدد الدرجات والمقاوم للأشعة فوق البنفسجية ناعماً وبارداً ونابضاً بالحياة تحت الشمس القاسية — مثالي للشرفات وساحات الفلل وجوانب المسابح والأسطح.",
    features: [
      "ألياف خضراء كثيفة مقاومة للأشعة فوق البنفسجية والبهتان",
      "ارتفاعات وبر واقعية من 20 مم إلى 50 مم",
      "قاعدة مثقبة لتصريف المياه بسرعة",
      "مواد آمنة وناعمة ومناسبة للأطفال والحيوانات الأليفة",
    ],
    benefits: [
      "بدون ري أو قص أو تسميد أو صيانة",
      "تحويل خارجي فوري للشرفات وساحات الفلل",
      "لصق سلس ونظيف للفواصل وتثبيت محكم للمحيط",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
  cabinet: {
    title: "خزائن",
    shortTitle: "خزائن",
    shortDescription:
      "خزائن تفصيل من الأرض للسقف، دواليب ملابس، خزائن مطابخ، وحدات بأبواب زجاجية وإضاءة LED، أدراج إغلاق هادئ، وحلول تخزين ذكية.",
    description:
      "حقق أقصى استفادة من التخزين والأناقة في غرف النوم وغرف الملابس والمطابخ والصالات بخزائن مفصلة وفق أبعاد جدرانك الدقيقة. نصنع خزائن خشبية وألمنيوم مقاومة للرطوبة مع مفصلات إغلاق هادئ وأبواب مطفية أو زجاجية وإضاءة LED دافئة.",
    features: [
      "دواليب كاملة الارتفاع وخزائن ملابس ومطابخ",
      "مفصلات إغلاق هادئ ومجاري أدراج سلسة",
      "أبواب مطفية وأكريليك لامع وزجاج داكن",
      "أرفف مدمجة ووحدات سحب وإضاءة LED دافئة",
    ],
    benefits: [
      "مخططة حسب الطلب لاستغلال كل مساحة من الجدار",
      "أسطح متينة سهلة المسح مصممة للاستخدام اليومي",
      "تركيب كامل يشمل المقابض وأشرطة إضاءة LED",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "7–10 أيام",
  },
  wallpaper: {
    title: "ورق الجدران",
    shortTitle: "ورق الجدران",
    shortDescription:
      "توريد وتركيب سلس لورق جدران ثلاثي الأبعاد وكتان بارز وفينيل فاخر وجداريات مخصصة بفواصل غير مرئية.",
    description:
      "حول غرف النوم والصالات والمكاتب وجدران الديكور في يوم واحد. نقدم مئات المجموعات من ورق الجدران الأوروبي والكوري القابل للغسل — بما في ذلك ملمس الكتان الناعم وتأثيرات الرخام والتصاميم الهندسية وجداريات غرف الأطفال — بتركيب خالٍ من الفقاعات.",
    features: [
      "ورق فينيل قابل للغسل وثلاثي الأبعاد وأقمشة بارزة",
      "جداريات مخصصة لجدران الديكور وغرف الأطفال",
      "إزالة ورق الجدران القديم وتجهيز الجدار بسلاسة",
      "محاذاة سلسة للحواف بدون فقاعات وفواصل مخفية",
    ],
    benefits: [
      "تجديد للغرفة في يوم واحد بدون رائحة دهان أو فوضى",
      "أسطح متينة قابلة للمسح مثالية للممرات المزدحمة",
      "إحضار كتالوجات العينات مباشرة إلى منزلك",
    ],
    startingPrice: "عرض سعر مجاني",
    turnaround: "1–2 يوم",
  },
};

export const uiText = {
  ar: {
    brandName: "سيلفر ستار إنتيريور",
    brandSub: "خدمات الديكور والتصميم الداخلي",
    location: "993 شارع أم بشر، الوكرة، قطر",
    workingHours: "السبت – الخميس: 8:00 صباحاً – 9:00 مساءً",
    topBarPromo:
      "أرضيات SPC، سجاد، ستائر، مجالس عربية وخدمات ديكور داخلي مخصصة",
    bookFreeVisitShort: "احجز زيارة مجانية",
    nav: {
      "/": "الرئيسية",
      "/services": "الخدمات",
      "/working-sample": "نماذج العمل",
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
        tabLabel: "المجالس والكنب",
        eyebrow: "المجالس العربية والكنب المودرن",
        line1: "جلسات مفصلة لـ",
        line2: "تجمعات دافئة ودائمة.",
        subtitle:
          "جلسات مجلس عربي مصممة حسب الطلب وكنب مودرن مصنوع خصيصاً وفق أبعاد غرفتك الدقيقة ولوحة أقمشتك.",
        primaryLabel: "تصفح الخدمات",
        secondaryLabel: "احجز زيارة مجانية",
      },
      {
        id: "02",
        tabLabel: "الأرضيات و SPC",
        eyebrow: "أرضيات SPC المقاومة للماء والسجاد",
        line1: "أرضيات دقيقة",
        line2: "ترتقي بكل خطوة.",
        subtitle:
          "أرضيات خشبية SPC مقاومة للماء 100%، وسجاد أرضيات ناعم من الجدار إلى الجدار، وعشب صناعي مقاوم للأشعة فوق البنفسجية يتم تركيبها بنظافة خلال 1–2 يوم.",
        primaryLabel: "عرض الأرضيات",
        secondaryLabel: "عرض سعر واتساب",
      },
      {
        id: "03",
        tabLabel: "الستائر والديكور الداخلي",
        eyebrow: "الستائر والخزائن وورق الجدران",
        line1: "تشطيبات راقية لـ",
        line2: "حياة الفلل العصرية.",
        subtitle:
          "ستائر ويف بلاك أوت عازلة للحرارة، وخزائن مطبخ معيارية بإغلاق هادئ، وورق جدران بارز سلس يتم تركيبها بدقة متناهية.",
        primaryLabel: "تصفح الستائر",
        secondaryLabel: "نماذج العمل",
      },
    ],
    highlights: [
      {
        title: "قياس مجاني في الموقع",
        subtitle: "قياسات ليزر دقيقة في منزلك",
      },
      {
        title: "مقاسات وأقمشة مخصصة",
        subtitle: "كتالوجات العينات تصلك مباشرة إلى بابك",
      },
      {
        title: "عروض أسعار ثابتة وشفافة",
        subtitle: "تقديرات واضحة بدون أي رسوم مخفية",
      },
    ],
    trustPillars: [
      {
        badge: "10 سنوات",
        title: "10 سنوات خبرة وجودة تنفيذ",
        description:
          "تركيبات متينة ومواد مفحوصة الجودة مدعومة بخدمة ما بعد التركيب الموثوقة.",
      },
      {
        title: "حرفية متقنة",
        description:
          "متخصصون مكرسون لأرضيات SPC والسجاد والستائر والمجالس العربية والكنب وخزائن المطابخ.",
      },
      {
        title: "تركيب نظيف وفي الوقت المحدد",
        description:
          "توصيل مجدول وتركيب احترافي مع حماية كاملة للغرفة وتسليم مرتب.",
      },
    ],
    exploreService: {
      eyebrow: "اعثر على إلهامك",
      title: "تصفح حسب الخدمة",
      viewAllLink: "عرض جميع الخدمات",
      featuredBadge: "خدمة مميزة",
      freeSiteVisitTag: "زيارة مجانية للموقع",
      viewAllBtn: "عرض جميع الـ 10 خدمات",
    },
    process: {
      eyebrow: "قبل أن تحجز",
      title: "الخدمة، بشكل أوضح.",
      askTeam: "اسأل فريقنا",
      steps: [
        {
          step: "01",
          title: "احجز زيارة مجانية",
          description:
            "تواصل معنا عبر واتساب أو الهاتف أو نموذج التواصل. نحدد موعد زيارة مريحة في الموقع بدون أي تكلفة.",
        },
        {
          step: "02",
          title: "القياس وعرض السعر",
          description:
            "نأخذ المقاسات الدقيقة، ونستعرض معك عينات الخامات، ونشاركك عرض سعر ثابت وشفاف.",
        },
        {
          step: "03",
          title: "تنفيذ دقيق",
          description:
            "يقوم حرفيونا المتخصصون بتصنيع وتركيب ديكورك بعناية فائقة بالمحاذاة والمتانة.",
        },
        {
          step: "04",
          title: "المعاينة النهائية",
          description:
            "نفحص كل تفصيلة معك لضمان رضاك التام، مدعوماً بضمان جودة العمل لدينا.",
        },
      ],
    },
    showroom: {
      caption: "شاهد الأقمشة. المس التشطيب. قرر في منزلك.",
      eyebrow: "متخصصو الديكور والتصميم الداخلي المحليون لديك",
      title: "جرّبها بنفسك.",
      description:
        "اختيار أرضيات SPC أو السجاد أو الستائر أو أقمشة المجالس أو تشطيبات المطابخ يصبح أسهل عندما ترى العينات في إضاءة غرفتك الفعلية. يزور فريقنا فيلتك أو شقتك أو مكتبك بكتالوجات كاملة وقياسات ليزر دقيقة.",
      coverageSub: "معاينة مجانية في الموقع وزيارة بالعينات في جميع المناطق",
      cta: "احجز زيارة مجانية",
    },
    customWork: {
      title: "خصّص مساحتك معنا",
      paragraphs: [
        "لكل فيلا ومجلس وشقة أبعادها وإضاءتها الفريدة. بدلاً من القطع الجاهزة بمقاس واحد للجميع، تقوم ورشتنا ببناء وتركيب كل مشروع وفق مقاساتك الدقيقة.",
        "من جلسات المجلس العربي بشكل حرف U والكنب المودرن بشكل حرف L إلى خزائن المطابخ المقاومة للرطوبة وأرضيات SPC المقاومة للماء والستائر من السقف إلى الأرض — أنت تختار التشطيب والملمس واللون.",
        "شاركنا أبعاد غرفتك أو احجز استشارة مجانية في الموقع واحصل على عرض سعر واضح وشفاف قبل بدء العمل.",
      ],
      cta: "اتصل بنا",
    },
    chooseUs: {
      title: "اختر خدماتنا",
      subtitle:
        "متخصصون موثوقون في الديكور الداخلي للمنازل والمكاتب ملتزمون بالحرفية النظيفة والأسعار الصادقة.",
      learnMore: "اعرف المزيد",
      callWhatsapp: "تواصل واتساب",
      items: [
        {
          title: "معاينة مجانية للموقع مع العينات",
          description:
            "يزور متخصصونا منزلك أو مكتبك بكتالوجات الأقمشة وورق الجدران والأرضيات لتقارن التشطيبات في إضاءتك الفعلية.",
        },
        {
          title: "عروض أسعار مسبقة وشفافة",
          description:
            "لا توجد رسوم مخفية أو إضافات مفاجئة. تحصل على تقدير واضح ومفصل قبل بدء أي عمل.",
        },
        {
          title: "حرفيون مهرة وخبراء",
          description:
            "من تنجيد المجالس العربية التقليدية إلى أرضيات SPC المقاومة للماء وخزائن المطابخ، يقدم فريقنا تشطيباً نظيفاً يدوم طويلاً.",
        },
        {
          title: "تسليم نظيف وفي الوقت المحدد",
          description:
            "نحترم جدولك ومساحتك — نحمي الأرضيات والأثاث أثناء العمل ونترك كل غرفة نظيفة تماماً.",
        },
      ],
    },
    portfolio: {
      eyebrow: "المشاريع الحديثة",
      title: "مساحات متقنة في الفلل والمكاتب",
      description:
        "تصفح مجموعة مختارة من أحدث تركيباتنا لأرضيات SPC والسجاد والستائر والمجالس والكنب المودرن والعشب الصناعي وخزائن المطابخ وورق الجدران.",
      viewFull: "عرض معرض الأعمال الكامل",
    },
    locationSection: {
      eyebrow: "تفضل بزيارتنا أو احجز خدمة منزلية",
      title: "اعثر علينا في الوكرة.",
      subtitle:
        "قم بزيارتنا في 993 شارع أم بشر، الوكرة، أو احجز زيارة منزلية مجانية في أي مكان في قطر.",
      badgeLabel: "تغطية الخدمة",
      cardTitle: "يسعدنا زيارة مساحتك.",
      coverageAreas:
        "زيارات مجانية في الموقع في الوكرة، الدوحة، الخليج الغربي، اللؤلؤة، لوسيل وجميع المناطق الرئيسية في قطر.",
      directions: "افتح الاتجاهات في خرائط جوجل",
      whatsappBtn: "راسلنا على واتساب",
    },
    journal: {
      title: "أدلة وأفكار التصميم الداخلي",
      subtitle:
        "نصائح عملية لاختيار أرضيات SPC والستائر وجلسات المجالس وتشطيبات المطابخ لمساحتك.",
      posts: [
        {
          id: "j1",
          date: "21 ديسمبر 2026",
          category: "المجالس العربية والكنب",
          title: "كيف تختار كثافة الإسفنج والمخمل المثالي لمجلسك العربي",
          href: "/services/arabic-majlis-sofa",
        },
        {
          id: "j2",
          date: "12 ديسمبر 2026",
          category: "أرضيات SPC المقاومة للماء",
          title: "لماذا تتفوق أرضيات SPC المقاومة للماء على الخشب التقليدي في المناخات الرطبة",
          href: "/services/waterproof-floor-spc",
        },
        {
          id: "j3",
          date: "04 ديسمبر 2026",
          category: "الستائر والديكور الداخلي",
          title: "ستائر الويف البلاك أوت المزدوجة: الحفاظ على الفلل باردة وهادئة",
          href: "/services/curtains",
        },
      ],
    },
    faq: {
      eyebrow: "بعض الإجابات المفيدة",
      title: "قبل أن تحجز زيارتك.",
      moreQuestions: "المزيد من الأسئلة؟ تحدث معنا",
      items: [
        {
          question: "هل معاينة الموقع وعرض السعر مجانية حقاً؟",
          answer:
            "نعم! نقدم قياساً مجانياً بالكامل في الموقع واستشارة تصميم وعرض سعر مكتوب بدون أي التزام.",
        },
        {
          question: "هل تحضرون عينات الأرضيات والسجاد والأقمشة وورق الجدران إلى منزلنا؟",
          answer:
            "بالتأكيد. رؤية الألوان والملمس تحت الإضاءة الطبيعية لغرفتك تصنع فرقاً كبيراً، لذلك يحضر فريقنا عينات SPC والسجاد والستائر وأقمشة الكنب والعشب الصناعي وورق الجدران مباشرة إليك.",
        },
        {
          question: "كم يستغرق التركيب لأرضيات SPC أو الستائر أو الكنب المخصص؟",
          answer:
            "أرضيات SPC المقاومة للماء وسجاد الأرضيات والعشب الصناعي وورق الجدران تستغرق عادة 1–2 يوم. الستائر تستغرق 2–4 أيام، والمجالس العربية أو الكنب المودرن المخصص 4–7 أيام، وخزائن المطابخ المخصصة 7–10 أيام.",
        },
        {
          question: "هل تتعاملون مع الفلل السكنية والمكاتب التجارية معاً؟",
          answer:
            "نعم، نخدم الشقق والفلل الخاصة وغرف المجالس والشرفات والحدائق والمكاتب التجارية بمواعيد مرنة.",
        },
      ],
    },
    footer: {
      description:
        "تحويل الفلل والشقق والمكاتب بأرضيات SPC المقاومة للماء، سجاد الأرضيات، الستائر، كنب المجلس العربي، الكنب المودرن الجديد، سجاد العشب الصناعي، خزائن المطبخ، وورق الجدران.",
      talkWhatsapp: "تحدث معنا على واتساب",
      exploreHeading: "استكشف",
      servicesContactHeading: "الخدمات والتواصل",
      rights: "جميع الحقوق محفوظة.",
    },
    modal: {
      badge: "بدون أي التزام • العينات تصلك إليك",
      title: "احجز زيارة مجانية للموقع",
      successTitle: "تم استلام طلب الزيارة المجانية!",
      successDesc1: "شكراً لك،",
      successDesc2:
        "سيتواصل معك فريقنا قريباً لتأكيد زيارتك. يمكنك أيضاً إرسال طلبك مباشرة على واتساب للحصول على رد فوري.",
      sendWhatsapp: "أرسل على واتساب",
      close: "إغلاق",
      nameLabel: "الاسم الكامل *",
      namePlaceholder: "اسمك",
      phoneLabel: "الهاتف / واتساب *",
      serviceLabel: "اختر الخدمة",
      multipleServices: "خدمات متعددة",
      locationLabel: "المنطقة / الموقع",
      locationPlaceholder: "مثال: الوكرة، الدوحة، لوسيل",
      notesLabel: "ملاحظات (اختياري)",
      notesPlaceholder: "حجم الغرفة، وقت الزيارة المفضل، أو أفكار الألوان...",
      submit: "تأكيد الزيارة المجانية",
    },
    workingSamples: {
      pageEyebrow: "عرض الأعمال الحقيقية",
      pageTitle: "نماذج العمل",
      pageDesc:
        "استكشف صوراً حقيقية لتركيباتنا المكتملة وعينات الخامات عبر جميع الخدمات الـ 8. اضغط على أي صورة لمعاينتها بملء الشاشة أو طلب عمل مشابه على واتساب.",
      sectionEyebrow: "صور مشاريع حقيقية",
      sectionTitleSuffix: "نماذج عمل",
      allSamplesLink: "جميع نماذج العمل",
      requestSimilar: "اطلب عملاً مشابهاً",
      ctaTitle: "هل أعجبك ما تراه؟ احجز زيارة مجانية",
      ctaDesc:
        "أرسل لنا صورة لغرفتك على واتساب أو حدد موعداً لقياس مجاني في الموقع مع إحضار عينات الخامات إلى بابك.",
    },
    serviceDetail: {
      turnaround: "مدة التنفيذ المعتادة",
      pricing: "التسعير",
      whatsIncluded: "ما الذي تشمله الخدمة",
      scope: "نطاق الخدمة",
      whyLove: "لماذا يحب العملاء هذه الخدمة",
      quoteWhatsapp: "عرض سعر عبر واتساب",
      relatedEyebrow: "استكشف المزيد",
      relatedTitle: "خدمات ديكور داخلي ذات صلة",
      relatedDesc:
        "اجمع عدة خدمات في زيارة واحدة لتناسق سلس للألوان وإنجاز أسرع.",
      needServicePrefix: "هل تحتاج",
    },
    pages: {
      servicesEyebrow: "ماذا نقدم",
      servicesTitle: "خدمات ديكور مخصصة للمنازل والمكاتب",
      servicesDesc:
        "تشمل كل خدمة قياساً مجانياً في الموقع، وكتالوجات عينات مختارة تصلك إلى بابك، وأسعاراً ثابتة وشفافة.",
      servicesSectionEyebrow: "الكتالوج الكامل",
      servicesSectionTitle: "اختر الخدمة التي تحتاجها",
      servicesSectionDesc:
        "اضغط على أي خدمة أدناه لاستكشاف الميزات المشمولة ومواعيد التنفيذ وصور نماذج العمل الحقيقية.",
      portfolioEyebrow: "أعمالنا",
      portfolioTitle: "تحويلات داخلية مكتملة",
      portfolioDesc:
        "قم بالتصفية حسب فئة الخدمة لاستكشاف حرفيتنا في الفلل السكنية والشقق والمكاتب.",
      aboutEyebrow: "من نحن",
      aboutTitle: "حرفية تشعرك وكأنك في منزلك",
      aboutDesc:
        "بخبرة عملية تزيد عن 10 سنوات في التشطيبات الداخلية، نساعد أصحاب المنازل والشركات على ترقية مساحاتهم بنظافة وموثوقية وشفافية.",
      contactEyebrow: "تواصل معنا",
      contactTitle: "احجز معاينة مجانية للموقع",
      contactDesc:
        "هل لديك غرفة لتجديدها أو فيلا كاملة لترقيتها؟ تواصل عبر الهاتف أو واتساب أو النموذج أدناه لزيارة بدون أي التزام.",
      directContact: "التواصل المباشر",
      directContactDesc:
        "تفضل التحدث مباشرة؟ اتصل أو راسلنا على واتساب بصورة لمساحتك للحصول على تقدير سريع.",
      phoneLabel: "الهاتف / واتساب",
      emailLabel: "البريد الإلكتروني",
      coverageLabel: "العنوان والتغطية",
      hoursLabel: "ساعات العمل",
      instantWhatsapp: "محادثة واتساب فورية",
      formTitle: "احجز معاينتك المجانية للموقع",
      formDesc: "املأ النموذج أدناه وسنعود إليك خلال بضع ساعات.",
      formSubmit: "طلب معاينة مجانية",
      formAnother: "إرسال طلب آخر",
      ctaBadge: "معاينة مجانية للموقع",
      ctaDefaultTitle: "هل أنت مستعد لتجديد منزلك أو مكتبك؟",
      ctaDefaultDesc:
        "حدد موعداً لمعاينة مجانية في الموقع اليوم. نحضر عينات الخامات، ونقيس مساحتك، ونقدم لك عرض سعر شفافاً بدون أي التزام.",
      chatWhatsapp: "تحدث على واتساب",
      stats: [
        { value: "+10", label: "سنوات من الحرفية" },
        { value: "+1,200", label: "مساحة تم تحويلها" },
        { value: "100%", label: "أسعار شفافة" },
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
        badge: "10Y",
        title: "10 Years Experience & Workmanship",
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
      viewAllBtn: "View All 10 Services",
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
        "With over 10 years of hands-on interior finishing experience, we help homeowners and businesses upgrade their spaces cleanly, reliably, and transparently.",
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
        { value: "10+", label: "Years of Craftsmanship" },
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
