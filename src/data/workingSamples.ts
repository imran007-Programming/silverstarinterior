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
  // Waterproof Floor SPC (8 samples)
  {
    id: "ws-01",
    title: "Grey Oak Waterproof SPC Living Room",
    titleAr: "أرضيات SPC بلوط رمادي مقاومة للماء للصالة",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-grey-oak-living-room.jpeg",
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
    image: "/working sample/spc-light-natural-oak.jpeg",
    caption:
      "Warm light-oak SPC click-lock flooring installed cleanly for modern apartments.",
    captionAr:
      "أرضيات SPC بلوط فاتح دافئ بنظام الكليك لوك تم تركيبها بنظافة للشقق العصرية.",
  },
  {
    id: "ws-03",
    title: "White Oak SPC with Brass Step Trim",
    titleAr: "أرضيات SPC بلوط أبيض مع حواف درج نحاسية",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-white-oak-brass-trim.jpeg",
    caption:
      "Bright white-washed SPC planks fitted around sunken living area with gold brass edging.",
    captionAr:
      "ألواح SPC باللون الأبيض المشرق تم تركيبها حول جلسة الصالة المنخفضة بحواف نحاسية ذهبية.",
  },
  {
    id: "ws-04",
    title: "Driftwood Grey Waterproof SPC Planks",
    titleAr: "ألواح SPC رمادي خشبي مقاومة للماء",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-driftwood-grey-planks.jpeg",
    caption:
      "Scratch-resistant driftwood grey SPC flooring with matching perimeter skirting.",
    captionAr:
      "أرضيات SPC رمادي خشبي مقاومة للخدش مع نعلات محيطية مطابقة تماماً.",
  },
  {
    id: "ws-05",
    title: "Chevron Honey Oak SPC Office Floor",
    titleAr: "أرضيات SPC بلوط عسلي شيفرون للمكاتب",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-chevron-honey-oak-office.jpeg",
    caption:
      "Luxury chevron-pattern waterproof SPC flooring installed across an open office space.",
    captionAr:
      "أرضيات SPC فاخرة بنقشة شيفرون مقاومة للماء تم تركيبها في مساحة مكتبية مفتوحة.",
  },
  {
    id: "ws-06",
    title: "Rustic Walnut SPC Staircase Fitting",
    titleAr: "تركيب أرضيات SPC جوز ريفي للدرج",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-rustic-walnut-staircase.jpeg",
    caption:
      "Custom-cut waterproof SPC wood planks fitted step-by-step on villa staircase.",
    captionAr:
      "ألواح SPC خشبية مقاومة للماء مقصوصة حسب المقاس ومثبتة درجة بدرجة على درج الفيلا.",
  },
  {
    id: "ws-07",
    title: "Dark Walnut SPC Floor & Staircase",
    titleAr: "أرضيات ودرج SPC بلون الجوز الداكن",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-dark-walnut-staircase.jpeg",
    caption:
      "Seamless dark walnut SPC flooring extending smoothly up modern staircase risers.",
    captionAr:
      "أرضيات SPC جوز داكن متجانسة تمتد بسلاسة على درجات الدرج العصري.",
  },
  {
    id: "ws-08",
    title: "Herringbone Light Grey SPC Room",
    titleAr: "أرضيات SPC هيرنجبون رمادي فاتح",
    category: "Waterproof Floor SPC",
    image: "/working sample/spc-herringbone-light-grey-room.jpeg",
    caption:
      "Modern herringbone waterproof SPC planks in soft light grey with crisp perimeter trim.",
    captionAr:
      "ألواح SPC هيرنجبون عصرية مقاومة للماء باللون الرمادي الفاتح مع تشطيب محيطي دقيق.",
  },

  // Floor Carpet (6 samples)
  {
    id: "ws-09",
    title: "Plush Beige Staircase Floor Carpet",
    titleAr: "موكيت درج فاخر ناعم باللون البيج",
    category: "Floor Carpet",
    image: "/working sample/floor-carpet-plush-beige-staircase-wide.jpeg",
    caption:
      "Precision wall-to-wall beige plush carpet neatly fitted across full villa staircase.",
    captionAr:
      "موكيت بيج فاخر وناعم تم تركيبه بدقة متناهية على كامل درج الفيلا.",
  },
  {
    id: "ws-10",
    title: "Turkish Floor Carpet Sample Catalog",
    titleAr: "كتالوج عينات السجاد والموكيت التركي",
    category: "Floor Carpet",
    image: "/working sample/floor-carpet-turkish-swatch-board.jpeg",
    caption:
      "Imported Turkish high-density carpet textures and shades brought to your home visit.",
    captionAr:
      "خامات وألوان موكيت تركي مستورد عالي الكثافة نحضرها معك أثناء الزيارة المنزلية.",
  },
  {
    id: "ws-11",
    title: "Commercial Blue & Grey Carpet Tiles",
    titleAr: "بلاط سجاد تجاري باللون الأزرق والرمادي",
    category: "Floor Carpet",
    image: "/working sample/floor-carpet-blue-grey-tiles.jpeg",
    caption:
      "Durable geometric modular office carpet tiles installed with crisp seam alignment.",
    captionAr:
      "بلاط سجاد مكتبي هندسي متين تم تركيبه بمحاذاة دقيقة وفواصل مرتبة.",
  },
  {
    id: "ws-12",
    title: "Light Grey Woven Wall-to-Wall Carpet",
    titleAr: "موكيت رمادي فاتح منسوج من الجدار إلى الجدار",
    category: "Floor Carpet",
    image: "/working sample/floor-carpet-light-grey-woven.jpeg",
    caption:
      "Clean light-grey patterned residential carpet fitted smoothly across bedroom and hall.",
    captionAr:
      "موكيت سكني رمادي فاتح بنقشة هادئة تم تركيبه بسلاسة في الغرفة والصالة.",
  },
  {
    id: "ws-13",
    title: "Office Carpet Tile Swatch Catalog",
    titleAr: "كتالوج بلاط السجاد المكتبي التجاري",
    category: "Floor Carpet",
    image: "/working sample/floor-carpet-office-tile-catalog.jpeg",
    caption:
      "Heavy-duty modular commercial carpet tile collections for corporate offices and halls.",
    captionAr:
      "تشكيلات بلاط سجاد تجاري شديد التحمل للمكاتب الإدارية والقاعات.",
  },
  {
    id: "ws-14",
    title: "Navy Blue Commercial Hall Carpet",
    titleAr: "موكيت كحلي فاخر للممرات والقاعات التجارية",
    category: "Floor Carpet",
    image: "/working sample/floor-carpet-navy-blue-commercial-hall.jpeg",
    caption:
      "Wall-to-wall deep navy commercial corridor carpet built for high foot traffic.",
    captionAr:
      "موكيت كحلي داكن للممرات التجارية مصمم لتحمل الحركة اليومية الكثيفة.",
  },

  // Mosjid Carpet (6 samples)
  {
    id: "ws-54",
    title: "Grand Mosque Emerald & Gold Saf Carpet",
    titleAr: "سجاد مسجد فاخر باللون الأخضر الزمردي والذهبي",
    category: "Mosjid Carpet",
    image: "/masjid_carpets/Gemini_Generated_Image_29d663bab266031b.jpeg",
    caption:
      "Full prayer hall emerald-green Turkish mosque carpet with aligned gold saf lines and cushioned underlay.",
    captionAr:
      "سجاد مسجد تركي فاخر باللون الأخضر الزمردي مع خطوط صفوف ذهبية متراصة ولباد مبطن.",
  },
  {
    id: "ws-55",
    title: "Aligned Saf & Mihrab Prayer Hall Carpet",
    titleAr: "سجاد مساجد بصفوف متراصة وإطارات محراب",
    category: "Mosjid Carpet",
    image: "/masjid_carpets/Gemini_Generated12.jpeg",
    caption:
      "Symmetrical prayer hall installation featuring crisp floral gold saf borders facing the mihrab.",
    captionAr:
      "تركيب متناسق لقاعة الصلاة بإطارات صفوف ذهبية مزخرفة باتجاه المحراب.",
  },
  {
    id: "ws-56",
    title: "Emerald, Burgundy & Navy Mosjid Carpet Rolls",
    titleAr: "تشكيلة رولات سجاد المساجد الأخضر والعنابي والكحلي",
    category: "Mosjid Carpet",
    image: "/masjid_carpets/Gemini_Generated_56.jpeg",
    caption:
      "Imported anti-static Turkish & Belgian mosque carpet rolls in emerald green, burgundy, and royal blue.",
    captionAr:
      "رولات سجاد مساجد تركية وبلجيكية مضادة للكهرباء الساكنة بألوان الأخضر والعنابي والأزرق الملكي.",
  },
  {
    id: "ws-57",
    title: "Plush Orthopedic Velvet Mosjid Carpet Weave",
    titleAr: "نسيج سجاد مساجد مخملي مبطن عالي الكثافة",
    category: "Mosjid Carpet",
    image: "/masjid_carpets/Gemini_Generated.jpeg",
    caption:
      "Close-up of thick orthopedic velvet pile with intricate gold geometric saf border weaving.",
    captionAr:
      "لقطة مقربة للوبر المخملي الطبي السميك مع نسج زخرفي ذهبي متقن لخطوط الصفوف.",
  },
  {
    id: "ws-46",
    title: "Gold-Border Cushioned Mosjid & Prayer Hall Carpet",
    titleAr: "سجاد مساجد وقاعات صلاة مبطن بإطار ذهبي",
    category: "Mosjid Carpet",
    image: "/working sample/floor-carpet-gold-border-corridor.jpeg",
    caption:
      "High-density cream prayer hall carpet with crisp gold border alignment and thick underlay.",
    captionAr:
      "سجاد قاعات صلاة كريمي عالي الكثافة بإطار ذهبي متقن وطبقة لباد سميكة مريحة.",
  },
  {
    id: "ws-47",
    title: "Classic Burgundy Floral Mosjid Carpet Roll",
    titleAr: "سجاد مساجد كلاسيكي عنابي بنقشة فاخرة",
    category: "Mosjid Carpet",
    image: "/working sample/floor-carpet-red-floral-roll.jpeg",
    caption:
      "Heavy-duty Turkish woven mosque carpet roll engineered for daily prayers and easy maintenance.",
    captionAr:
      "رول سجاد مساجد تركي منسوج شديد التحمل مصمم للصلوات اليومية وسهولة التنظيف.",
  },

  // Curtains (8 samples — including Remote Control Motorized Curtains)
  {
    id: "ws-15",
    title: "Floor-to-Ceiling Warm Beige Wave Curtains",
    titleAr: "ستائر ويف بيج دافئ من السقف إلى الأرض",
    category: "Curtains",
    image: "/working sample/curtains-warm-beige-wave.jpeg",
    caption:
      "Concealed ceiling track with uniform ripple-fold blackout curtains in a modern living room.",
    captionAr:
      "مسار سقف مخفي مع ستائر بلاك أوت بتموجات ويف متناسقة في صالة معيشة عصرية.",
  },
  {
    id: "ws-48",
    title: "Remote Control Motorized Double-Window Curtains",
    titleAr: "ستائر كهربائية بالريموت كنترول لنوافذ واسعة",
    category: "Curtains",
    image: "/working sample/curtains-grey-wave-double-window.jpeg",
    caption:
      "Silent remote-control motorized ceiling track wave curtains tailored for wide villa halls.",
    captionAr:
      "ستائر ويف بمسار سقف كهربائي صامت يعمل بالريموت كنترول مفصلة للصالات الواسعة.",
  },
  {
    id: "ws-49",
    title: "Remote Control Smart Motorized Wave Curtains",
    titleAr: "ستائر ويف ذكية تعمل بالريموت كنترول",
    category: "Curtains",
    image: "/working sample/curtains-light-grey-tall-wave.jpeg",
    caption:
      "Smooth one-touch remote control motorized blackout drapes with hidden ceiling pelmet.",
    captionAr:
      "ستائر بلاك أوت كهربائية سلسة تعمل بضغطة زر عبر الريموت كنترول مع مجرى سقف مخفي.",
  },
  {
    id: "ws-16",
    title: "Beige Symmetrical Tieback Blackout Curtains",
    titleAr: "ستائر بلاك أوت بيج متناظرة مع ربطات جانبية",
    category: "Curtains",
    image: "/working sample/curtains-beige-symmetrical-tieback.jpeg",
    caption:
      "Double-layer thermal blackout curtain with soft sheer drape and matching tiebacks.",
    captionAr:
      "ستارة بلاك أوت عازلة للحرارة بطبقة مزدوجة مع شيفون ناعم وربطات مطابقة.",
  },
  {
    id: "ws-17",
    title: "Center-Tieback Cream Blackout & Sheer",
    titleAr: "ستائر بلاك أوت كريمي وشيفون بربطة وسطية",
    category: "Curtains",
    image: "/working sample/curtains-cream-center-tieback.jpeg",
    caption:
      "Symmetrical pleated cream blackout curtains layered over full-width white sheer.",
    captionAr:
      "ستائر بلاك أوت كريمي بكسرات متناظرة فوق شيفون أبيض بعرض الجدار بالكامل.",
  },
  {
    id: "ws-18",
    title: "Silver-Grey Full-Wall Wave Curtains",
    titleAr: "ستائر ويف رمادي فضي بعرض الجدار بالكامل",
    category: "Curtains",
    image: "/working sample/curtains-silver-grey-full-wall-wave.jpeg",
    caption:
      "Hotel-style continuous wave curtains tailored for wide panoramic marble halls.",
    captionAr:
      "ستائر ويف بطراز فندقي مفصلة للصالات الرخامية الواسعة بعرض الجدار.",
  },
  {
    id: "ws-19",
    title: "Dark Brown Wooden Venetian Blinds",
    titleAr: "ستائر خشبية فينيسية باللون البني الداكن",
    category: "Curtains",
    image: "/working sample/curtains-dark-brown-wooden-blinds.jpeg",
    caption:
      "Moisture-resistant rich walnut wooden slat blinds with smooth light-control tilt.",
    captionAr:
      "ستائر شرائح خشبية باللون البني الجوزي مقاومة للرطوبة مع تحكم سلس في الإضاءة.",
  },
  {
    id: "ws-20",
    title: "Charcoal Blackout & White Sheer Curtains",
    titleAr: "ستائر بلاك أوت رمادي فحمي مع شيفون أبيض",
    category: "Curtains",
    image: "/working sample/curtains-charcoal-blackout-white-sheer.jpeg",
    caption:
      "Modern contrast charcoal thermal blackout drapes paired with airy white sheer.",
    captionAr:
      "ستائر بلاك أوت حرارية رمادية فحمية عصرية متناسقة مع شيفون أبيض ناعم.",
  },

  // Arabic Majlis Sofa (5 samples)
  {
    id: "ws-21",
    title: "U-Shape Villa Arabic Majlis & Curtains",
    titleAr: "مجلس عربي حرف U للفيلا مع ستائر متناسقة",
    category: "Arabic Majlis Sofa",
    image: "/working sample/arabic-majlis-u-shape-villa.jpeg",
    caption:
      "Full-room custom U-shape Arabic Majlis seating with wood base and matching wave curtains.",
    captionAr:
      "مجلس عربي تفصيل حرف U لكامل الغرفة بقاعدة خشبية مع ستائر ويف متناسقة.",
  },
  {
    id: "ws-22",
    title: "Tufted Velvet Arabic Majlis Suite",
    titleAr: "طقم مجلس عربي مخمل كابيتونيه",
    category: "Arabic Majlis Sofa",
    image: "/working sample/arabic-majlis-tufted-velvet.jpeg",
    caption:
      "Diamond-tufted velvet Majlis sofa set with matching bolsters, center table, and rug.",
    captionAr:
      "طقم مجلس مخملي بتنجيد كابيتونيه مع مساند مطابقة وطاولة وسط وسجادة.",
  },
  {
    id: "ws-23",
    title: "Royal Navy Velvet Arabic Majlis",
    titleAr: "مجلس عربي مخمل كحلي ملكي",
    category: "Arabic Majlis Sofa",
    image: "/working sample/arabic-majlis-royal-navy-velvet.jpeg",
    caption:
      "Bespoke royal blue velvet Majlis seating with walnut wood armrests, gold trim, and coffee table.",
    captionAr:
      "جلسة مجلس تفصيل بالمخمل الأزرق الملكي مع مساند خشب جوز وإطارات ذهبية وطاولة ضيافة.",
  },
  {
    id: "ws-24",
    title: "Cream Villa Hall Arabic Majlis",
    titleAr: "مجلس عربي كريمي فاخر لصالة الفيلا",
    category: "Arabic Majlis Sofa",
    image: "/working sample/arabic-majlis-cream-villa-hall.jpeg",
    caption:
      "Spacious cream leather and fabric U-shape Majlis with matching corner tables and center ottoman.",
    captionAr:
      "مجلس عربي واسع باللون الكريمي على شكل حرف U مع طاولات زوايا وطاولة وسط مطابقة.",
  },
  {
    id: "ws-25",
    title: "Grey Wooden-Frame Majlis Set",
    titleAr: "طقم مجلس رمادي بإطار خشبي أنيق",
    category: "Arabic Majlis Sofa",
    image: "/working sample/arabic-majlis-grey-wooden-frame-set.jpeg",
    caption:
      "Contemporary grey upholstered Majlis seating framed in natural wood with matching side tables.",
    captionAr:
      "جلسة مجلس رمادية عصرية بإطار خشبي طبيعي مع طاولات ضيافة وجانبية مطابقة.",
  },

  // New Modern Sofa (6 samples)
  {
    id: "ws-26",
    title: "Sculpted Curved Beige Modern Sofa",
    titleAr: "كنب مودرن منحني باللون البيج الأنيق",
    category: "New Modern Sofa",
    image: "/working sample/modern-sofa-sculpted-beige-curved.jpeg",
    caption:
      "Minimalist curved modern living room sofa with plush neutral upholstery and accent cushions.",
    captionAr:
      "كنب صالة عصري بتصميم منحني هادئ بتنجيد ناعم ووسائد متناسقة.",
  },
  {
    id: "ws-27",
    title: "Curved Cream Bouclé Lounge Armchairs",
    titleAr: "كراسي صالة مودرن منحنية بقماش البوكليه الكريمي",
    category: "New Modern Sofa",
    image: "/working sample/modern-sofa-curved-cream-boucle.jpeg",
    caption:
      "Pair of contemporary curved cream bouclé accent chairs tailored for luxury lounges.",
    captionAr:
      "زوج من كراسي الصالة العصرية المنحنية بقماش البوكليه الكريمي الدافئ.",
  },
  {
    id: "ws-28",
    title: "Sage-Green Textured Modern Sofa",
    titleAr: "كنب مودرن طويل باللون الأخضر الهادئ",
    category: "New Modern Sofa",
    image: "/working sample/modern-sofa-sage-green-long.jpeg",
    caption:
      "Extra-long custom modern sofa with piped contrast cushions in woven sage fabric.",
    captionAr:
      "كنب مودرن طويل تفصيل خاص مع وسائد بحواف متباينة من القماش المنسوج الأخضر الهادئ.",
  },
  {
    id: "ws-29",
    title: "Curved Cream Modern Living Room Set",
    titleAr: "طقم كنب مودرن منحني باللون الكريمي للصالة",
    category: "New Modern Sofa",
    image: "/working sample/modern-sofa-curved-cream-living-set.jpeg",
    caption:
      "Complete custom curved cream living room sofa set with matching armchairs and area rug.",
    captionAr:
      "طقم صالة كامل بتصميم منحني باللون الكريمي مع كراسي جانبية وسجادة متناسقة.",
  },
  {
    id: "ws-30",
    title: "Curved Ivory & Espresso Trim Sofa",
    titleAr: "كنب مودرن منحني عاجي بإطار بني داكن",
    category: "New Modern Sofa",
    image: "/working sample/modern-sofa-curved-ivory-espresso.jpeg",
    caption:
      "Architectural barrel-back modern sofa finished in ivory fabric with dark wood contrast piping.",
    captionAr:
      "كنب مودرن بتصميم دائري معماري منجد بقماش عاجي مع تحديد خشبي بني داكن متباين.",
  },
  {
    id: "ws-31",
    title: "Cream Lounge Sofa & Matching Curtains",
    titleAr: "طقم كنب صالة كريمي مع ستائر متناسقة",
    category: "New Modern Sofa",
    image: "/working sample/modern-sofa-cream-lounge-curtains.jpeg",
    caption:
      "Bespoke curved cream sectional and round swivel chairs coordinated with beige tieback curtains.",
    captionAr:
      "كنب زاوية كريمي مفصل مع كراسي دائرية متناسقة مع ستائر بيج أنيقة.",
  },

  // Bed (4 real custom upholstered bed samples)
  {
    id: "ws-50",
    title: "Tall Vertical-Fluted Headboard Bed",
    titleAr: "سرير تفصيل بلوح رأسي طويل مضلع",
    category: "Custom Bed",
    image: "/working sample/bed-tall-headboard-grey.jpeg",
    caption:
      "Custom king-size upholstered bed with floor-to-ceiling vertical fluted headboard and nightstands.",
    captionAr:
      "سرير تفصيل مقاس كينج منجد مع لوح رأسي عمودي مضلع وطاولات جانبية مطابقة.",
  },
  {
    id: "ws-51",
    title: "Custom Grey Velvet Curved Headboard Bed",
    titleAr: "سرير منجد تفصيل بالمخمل الرمادي",
    category: "Custom Bed",
    image: "/working sample/bed-grey-velvet-curved.jpeg",
    caption:
      "Handcrafted upholstered bed frame with piped curved headboard in soft grey velvet.",
    captionAr:
      "هيكل سرير منجد يدوياً بلوح رأسي منحني محدد بالمخمل الرمادي الناعم.",
  },
  {
    id: "ws-52",
    title: "Modern White Upholstered Bed Frame",
    titleAr: "سرير عصري منجد باللون الأبيض",
    category: "Custom Bed",
    image: "/working sample/bed-white-upholstered.jpeg",
    caption:
      "Crisp white cushioned platform bed frame built with solid wood base and rounded edges.",
    captionAr:
      "سرير عصري مبطن باللون الأبيض الناصع بقاعدة خشب صلب وحواف دائرية آمنة.",
  },
  {
    id: "ws-53",
    title: "Cream Upholstered Bed with LED Headboard",
    titleAr: "سرير كريمي منجد مع إضاءة LED جانبية",
    category: "Custom Bed",
    image: "/working sample/bed-cream-upholstered-led.jpeg",
    caption:
      "Custom cream fabric bed frame featuring integrated vertical ambient LED headboard accents.",
    captionAr:
      "سرير تفصيل بقماش كريمي فاخر مع إضاءة LED عمودية مدمجة في اللوح الرأسي.",
  },

  // Artificial Grass Carpet (5 samples)
  {
    id: "ws-32",
    title: "Lush Villa Courtyard Artificial Grass",
    titleAr: "عشب صناعي أخضر كثيف لساحة الفيلا",
    category: "Artificial Grass Carpet",
    image: "/working sample/artificial-grass-villa-courtyard.jpeg",
    caption:
      "UV-stabilized natural green artificial grass carpet installed cleanly in villa garden.",
    captionAr:
      "عشب صناعي أخضر طبيعي مقاوم لأشعة الشمس تم تركيبه بنظافة في حديقة الفيلا.",
  },
  {
    id: "ws-33",
    title: "Garden Border & Patio Artificial Turf",
    titleAr: "عشب صناعي لحواف الحديقة والفناء",
    category: "Artificial Grass Carpet",
    image: "/working sample/artificial-grass-garden-border.jpeg",
    caption:
      "Seamless artificial grass carpeting wrapped neatly over raised planter curbs and walkways.",
    captionAr:
      "عشب صناعي متجانس ملفوف بدقة فوق حواف الأحواض المرتفعة والممرات الخارجية.",
  },
  {
    id: "ws-34",
    title: "Indoor Lounge & Court Artificial Grass",
    titleAr: "عشب صناعي للجلسات والملاعب المغطاة",
    category: "Artificial Grass Carpet",
    image: "/working sample/artificial-grass-indoor-lounge.jpeg",
    caption:
      "Dense, soft multi-tone artificial grass fitted cleanly inside covered outdoor seating bays.",
    captionAr:
      "عشب صناعي كثيف وناعم متعدد الدرجات تم تركيبه بدقة داخل جلسات خارجية مغطاة.",
  },
  {
    id: "ws-35",
    title: "Large Outdoor Commercial Artificial Turf",
    titleAr: "تركيب عشب صناعي لمساحات خارجية وتجارية واسعة",
    category: "Artificial Grass Carpet",
    image: "/working sample/artificial-grass-commercial-lawn.jpeg",
    caption:
      "Heavy-traffic UV-resistant artificial lawn installed across wide commercial walkways.",
    captionAr:
      "عشب صناعي مقاوم للشمس والحركة الكثيفة تم تركيبه على ممرات وساحات خارجية واسعة.",
  },
  {
    id: "ws-36",
    title: "Illuminated Artificial Grass Wall & Wood Slats",
    titleAr: "جدار عشب صناعي مضاء مع شرائح بديل الخشب",
    category: "Artificial Grass Carpet",
    image: "/working sample/artificial-grass-illuminated-wall.jpeg",
    caption:
      "Evening garden patio combining vertical green turf walls, fluted wood panels, and warm lighting.",
    captionAr:
      "جلسة حديقة مسائية تجمع بين جدران العشب الصناعي وألواح الخشب المضلعة والإضاءة الدافئة.",
  },

  // Cabinet (4 samples)
  {
    id: "ws-37",
    title: "Full-Height Custom Matte White Cabinets",
    titleAr: "خزائن بيضاء مطفية تفصيل من الأرض للسقف",
    category: "Cabinet",
    image: "/working sample/kitchen-cabinet-matte-white-full-height.jpeg",
    caption:
      "Floor-to-ceiling custom cabinetry with sleek brushed handles and recessed lighting.",
    captionAr:
      "خزائن تفصيل كاملة من الأرض للسقف بمقابض معدنية أنيقة وإضاءة سقفية مخفية.",
  },
  {
    id: "ws-38",
    title: "Matte White 5-Door Custom Cabinetry",
    titleAr: "خزانة بيضاء مطفية 5 أبواب تفصيل مع أدراج",
    category: "Cabinet",
    image: "/working sample/kitchen-cabinet-matte-white-5-door.jpeg",
    caption:
      "Clean modern built-in storage cabinets with center soft-close drawers and silver handles.",
    captionAr:
      "خزائن تخزين مدمجة بتصميم عصري مع أدراج وسطية بإغلاق هادئ ومقابض فضية.",
  },
  {
    id: "ws-39",
    title: "Glass-Door Illuminated Cabinet Unit",
    titleAr: "خزانة بأبواب زجاجية وإضاءة LED داخلية",
    category: "Cabinet",
    image: "/working sample/kitchen-cabinet-glass-door-led-wardrobe.jpeg",
    caption:
      "Custom tinted glass-door wooden shelving cabinet with integrated warm vertical LED strips.",
    captionAr:
      "خزانة خشبية تفصيل بأبواب زجاجية داكنة وإضاءة LED داخلية عمودية دافئة.",
  },
  {
    id: "ws-40",
    title: "Taupe Matte L-Shape Custom Cabinets",
    titleAr: "خزائن تفصيل حرف L باللون الرمادي الدافئ المطفي",
    category: "Cabinet",
    image: "/working sample/kitchen-cabinet-taupe-l-shape-wardrobe.jpeg",
    caption:
      "Floor-to-ceiling matte taupe corner cabinetry maximizing vertical storage space.",
    captionAr:
      "خزائن زاوية مطفية باللون الرمادي الدافئ من الأرض للسقف لأقصى استغلال لمساحة التخزين.",
  },

  // Wallpaper (5 samples)
  {
    id: "ws-41",
    title: "Marble & Fluted Wall Feature Design",
    titleAr: "جدار ديكور رخامي مع ألواح بديل الخشب",
    category: "Wallpaper",
    image: "/working sample/wallpaper-marble-and-fluted-wall.jpeg",
    caption:
      "Luxury marble-effect center panel framed by symmetrical fluted vertical wall panels.",
    captionAr:
      "لوح ديكور مركزي بتأثير الرخام الفاخر محاط بألواح جدارية مضلعة متناظرة.",
  },
  {
    id: "ws-42",
    title: "3D Natural Stone-Effect Wallpaper",
    titleAr: "ورق جدران ثلاثي الأبعاد بنقشة الحجر الطبيعي",
    category: "Wallpaper",
    image: "/working sample/wallpaper-3d-natural-stone.jpeg",
    caption:
      "Realistic rustic stone-brick 3D wallpaper applied seamlessly across full feature walls.",
    captionAr:
      "ورق جدران ثلاثي الأبعاد بشكل الحجر الطبيعي الواقعي تم تركيبه بسلاسة على كامل جدران الديكور.",
  },
  {
    id: "ws-43",
    title: "3D Stone Wallpaper Corner Feature Wall",
    titleAr: "ورق جدران حجري ثلاثي الأبعاد لزاوية الغرفة",
    category: "Wallpaper",
    image: "/working sample/wallpaper-3d-stone-corner-wall.jpeg",
    caption:
      "Seamless corner alignment of textured 3D stone wallpaper over bright marble floors.",
    captionAr:
      "محاذاة سلسة لزوايا ورق الجدران الحجري ثلاثي الأبعاد فوق أرضيات الرخام المشرقة.",
  },
  {
    id: "ws-44",
    title: "Kids Room Castle Patterned Wallpaper",
    titleAr: "ورق جدران بنقشة القلعة لغرفة الأطفال",
    category: "Wallpaper",
    image: "/working sample/wallpaper-kids-castle-full-wall.jpeg",
    caption:
      "Washable pastel castle-theme kids bedroom wallpaper installed cleanly around walls.",
    captionAr:
      "ورق جدران لغرف الأطفال بنقشة القلعة قابل للغسل تم تركيبه بدقة ونظافة.",
  },
  {
    id: "ws-45",
    title: "Kids Room Cars Patterned Wallpaper",
    titleAr: "ورق جدران بنقشة السيارات لغرفة الأطفال",
    category: "Wallpaper",
    image: "/working sample/wallpaper-kids-cars-blue-wall.jpeg",
    caption:
      "Playful blue cars patterned washable wallpaper neatly trimmed around doors and ceilings.",
    captionAr:
      "ورق جدران أزرق مبهج بنقشة السيارات قابل للغسل ومقصوص بدقة حول الأبواب والأسقف.",
  },
];
