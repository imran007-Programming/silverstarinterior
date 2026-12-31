export interface WorkingSample {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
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
  // Waterproof Floor SPC (10 samples)
  {
    id: "ws-01",
    title: "Grey Oak Waterproof SPC Living Room",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.30 AM.jpeg",
    caption:
      "Wide-plank waterproof SPC wood flooring with seamless finish across open living space.",
  },
  {
    id: "ws-02",
    title: "Light Natural Oak Waterproof SPC",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.32 AM.jpeg",
    caption:
      "Warm light-oak SPC click-lock flooring installed cleanly for modern apartments.",
  },
  {
    id: "ws-03",
    title: "Natural Wood-Tone SPC & Bedroom Wall",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.48.20 AM.jpeg",
    caption:
      "Wood-pattern waterproof flooring paired with custom upholstered bedroom wall panels.",
  },
  {
    id: "ws-17",
    title: "White Oak SPC with Brass Step Trim",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Ima.jpeg",
    caption:
      "Bright white-washed SPC planks fitted around sunken living area with gold brass edging.",
  },
  {
    id: "ws-18",
    title: "Driftwood Grey Waterproof SPC Planks",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 0.47.09 AM.jpeg",
    caption:
      "Scratch-resistant driftwood grey SPC flooring with matching perimeter skirting.",
  },
  {
    id: "ws-19",
    title: "Chevron Oak Waterproof SPC Bedroom",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.47 AM.jpeg",
    caption:
      "Luxury chevron-pattern waterproof SPC flooring installed cleanly in a master bedroom.",
  },
  {
    id: "ws-20",
    title: "Warm Honey Oak SPC Hallway Floor",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.33 AM.jpeg",
    caption:
      "Rich honey oak waterproof SPC flooring with clean wall-to-wall skirting finish.",
  },
  {
    id: "ws-21",
    title: "Rustic Walnut SPC Staircase Fitting",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.35 AM.jpeg",
    caption:
      "Custom-cut waterproof SPC wood planks fitted step-by-step on villa staircase.",
  },
  {
    id: "ws-22",
    title: "Dark Walnut SPC Floor & Staircase",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.36 AM.jpeg",
    caption:
      "Seamless dark walnut SPC flooring extending smoothly up modern staircase risers.",
  },
  {
    id: "ws-23",
    title: "Warm Teak SPC Commercial Office Floor",
    category: "Waterproof Floor SPC",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.37 AM.jpeg",
    caption:
      "Heavy-duty waterproof teak SPC flooring designed for rolling chairs and office traffic.",
  },

  // Floor Carpet (3 samples)
  {
    id: "ws-04",
    title: "Plush Beige Staircase Floor Carpet",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.09 PM.jpeg",
    caption:
      "Precision wall-to-wall beige plush carpet neatly fitted across full villa staircase.",
  },
  {
    id: "ws-05",
    title: "Turkish Floor Carpet Sample Catalog",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.12 PM.jpeg",
    caption:
      "Imported Turkish high-density carpet textures and shades brought to your home visit.",
  },
  {
    id: "ws-24",
    title: "Commercial Blue & Grey Carpet Tiles",
    category: "Floor Carpet",
    image: "/working sample/WhatsApp ImageAM.jpeg",
    caption:
      "Durable geometric modular office carpet tiles installed with crisp seam alignment.",
  },

  // Curtains (3 samples)
  {
    id: "ws-06",
    title: "Beige Blackout & White Sheer Curtains",
    category: "Curtains",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.13 AM.jpeg",
    caption:
      "Double-layer thermal blackout curtain with soft sheer drape and matching tieback.",
  },
  {
    id: "ws-07",
    title: "Floor-to-Ceiling Corner Wave Curtains",
    category: "Curtains",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.48.21 AM.jpeg",
    caption:
      "Continuous curved ceiling track with uniform ripple-fold blackout curtains.",
  },
  {
    id: "ws-25",
    title: "Dual-Tieback Cream Blackout & Sheer",
    category: "Curtains",
    image: "/working sample/WhatsApp Image 2026-12-M.jpeg",
    caption:
      "Symmetrical pleated cream blackout curtains with center white sheer and medallion tiebacks.",
  },

  // Arabic Majlis Sofa (4 samples)
  {
    id: "ws-08",
    title: "U-Shape Villa Arabic Majlis & Curtains",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.07 PM.jpeg",
    caption:
      "Full-room custom U-shape Arabic Majlis seating with wood base and matching wave curtains.",
  },
  {
    id: "ws-09",
    title: "Tufted Velvet Arabic Majlis Suite",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.12 AM.jpeg",
    caption:
      "Diamond-tufted velvet Majlis sofa set with matching bolsters, center table, and rug.",
  },
  {
    id: "ws-26",
    title: "Royal Navy Velvet Arabic Majlis",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.42 AM.jpeg",
    caption:
      "Bespoke royal blue velvet Majlis seating with walnut wood armrests, gold trim, and coffee table.",
  },
  {
    id: "ws-27",
    title: "Grand Hall Royal Blue Majlis Layout",
    category: "Arabic Majlis Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.43 AM.jpeg",
    caption:
      "Full-hall U-shape formal Arabic Majlis crafted with matching side tables and corner units.",
  },

  // New Modern Sofa (5 samples)
  {
    id: "ws-10",
    title: "Curved Cream Bouclé Modern Sofa",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.05 PM.jpeg",
    caption:
      "Sculpted contemporary curved living room sofa upholstered in warm cream bouclé.",
  },
  {
    id: "ws-11",
    title: "Sage-Green Textured Modern Sofa",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.08 PM.jpeg",
    caption:
      "Extra-long custom modern sofa with piped contrast cushions in woven sage fabric.",
  },
  {
    id: "ws-12",
    title: "Custom Skirted Sofa & Tufted Ottoman",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.06 PM.jpeg",
    caption:
      "Tailored 3-seater modern sofa with burgundy trim detail and matching tufted ottoman.",
  },
  {
    id: "ws-28",
    title: "Curved Ivory & Espresso Trim Sofa",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.49 AM.jpeg",
    caption:
      "Architectural barrel-back modern sofa finished in ivory fabric with dark wood contrast piping.",
  },
  {
    id: "ws-29",
    title: "Custom Upholstered Grey Velvet Bed",
    category: "New Modern Sofa",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.48 AM.jpeg",
    caption:
      "Handcrafted custom upholstered bedroom frame with piped curved headboard in soft grey velvet.",
  },

  // Artificial Grass Carpet (2 samples)
  {
    id: "ws-13",
    title: "Lush Villa Courtyard Artificial Grass",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.31 AM.jpeg",
    caption:
      "UV-stabilized natural green artificial grass carpet installed cleanly in villa garden.",
  },
  {
    id: "ws-30",
    title: "Garden Border & Patio Artificial Turf",
    category: "Artificial Grass Carpet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.23 AM.jpeg",
    caption:
      "Seamless artificial grass carpeting wrapped neatly over raised planter curbs and walkways.",
  },

  // Kitchen Cabinet (2 samples)
  {
    id: "ws-14",
    title: "Full-Height Custom Matte White Cabinets",
    category: "Kitchen Cabinet",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.11 PM.jpeg",
    caption:
      "Floor-to-ceiling custom cabinetry with sleek brushed handles and recessed lighting.",
  },
  {
    id: "ws-31",
    title: "Matte White 5-Door Custom Cabinetry",
    category: "Kitchen Cabinet",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.51 AM.jpeg",
    caption:
      "Clean modern built-in storage cabinets with center soft-close drawers and silver handles.",
  },

  // Wallpaper (4 samples)
  {
    id: "ws-15",
    title: "Kids Bedroom Patterned Wallpaper",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-30 at 6.03.14 PM.jpeg",
    caption:
      "Seamless washable patterned wallpaper installation paired with warm wooden blinds.",
  },
  {
    id: "ws-16",
    title: "Wallpaper Rolls & Precision Installation",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.28 AM.jpeg",
    caption:
      "Wide selection of floral, textured, and modern wallpaper rolls installed bubble-free.",
  },
  {
    id: "ws-32",
    title: "3D Natural Stone-Effect Wallpaper",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.29 AM.jpeg",
    caption:
      "Realistic rustic stone-brick 3D wallpaper applied seamlessly across full feature walls.",
  },
  {
    id: "ws-33",
    title: "Fluted Wood Panel & LED Accent Wall",
    category: "Wallpaper",
    image: "/working sample/WhatsApp Image 2026-12-31 at 10.47.26 AM.jpeg",
    caption:
      "Warm vertical wood slat feature wall with concealed ceiling LED cove lighting.",
  },
];
