import type {
  FAQItem,
  FeatureItem,
  ProcessStep,
  StatItem,
  Testimonial,
} from "@/types/service";

export const siteConfig = {
  name: "Silver Star Interior",
  siteUrl: "https://silverstarinterior.com",
  tagline: "Premium Home, Mosque & Office Interior Services in Qatar",
  description:
    "Silver Star Interior (سيلفر ستار إنتيريور) — Qatar's trusted interior & decor specialist transforming villas, apartments, mosques, and offices in Doha & Al Wakrah with Waterproof Floor SPC, Floor Carpet, Mosjid Carpet, Curtains, Arabic Majlis Sofa, New Modern Sofa, Custom Bed, Artificial Grass Carpet, Cabinet, and Wallpaper.",
  phoneDisplay: "+974 7758 5837",
  phoneHref: "tel:+97477585837",
  secondaryPhoneDisplay: "+974 6663 1614",
  secondaryPhoneHref: "tel:+97466631614",
  whatsappNumber: "97477585837",
  whatsappMessage:
    "السلام عليكم، أهلاً وسهلاً بكم في سيلفر ستار إنتيريور. ما نوع الخدمة التي ترغبون بها؟",
  email: "silverstarinterior54@gmail.com",
  web3FormsAccessKey: "06d7a996-b438-40b2-b6ea-13a6626ade68",
  featurableWidgetId: "08b77ca3-fb40-49cf-b290-61f517dd4d87",
  googleWriteReviewUrl: "https://g.page/r/CZbYAJzibFa6EAI/review",
  instagramUrl:
    "https://www.instagram.com/silverstarinterior.qa?fqnt=MXJoMjk1OXdjdjU4eQ%3D%3D",
  instagramHandle: "@silverstarinterior.qa",
  location: "993 Umm Bishr Street, Al Wakrah, Qatar",
  mapUrl:
    "https://www.google.com/maps?q=25.210263664325897,51.573708071163615",
  mapEmbedUrl:
    "https://www.google.com/maps?q=25.210263664325897,51.573708071163615&t=k&z=17&output=embed",
  workingHours: "Open 24 Hours",
};

export function getWhatsAppUrl(customMessage?: string) {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export const stats: StatItem[] = [
  { value: "10+", label: "Years of Craftsmanship" },
  { value: "1,200+", label: "Spaces Transformed" },
  { value: "100%", label: "Transparent Pricing" },
  { value: "24h", label: "Fast Site Inspection" },
];

export const whyChooseUs: FeatureItem[] = [
  {
    icon: "Ruler",
    title: "Free Site Inspection & Samples",
    description:
      "Our specialists visit your home or office with fabric, wallpaper, and flooring catalogs so you can compare finishes in your actual lighting.",
  },
  {
    icon: "Wallet",
    title: "Transparent Upfront Quotes",
    description:
      "No hidden charges or surprise add-ons. You receive a clear, itemized estimate before any work begins.",
  },
  {
    icon: "Award",
    title: "Skilled Master Craftsmen",
    description:
      "From traditional Arabic Majlis upholstery to sleek modern TV walls, our team delivers clean, long-lasting finishing.",
  },
  {
    icon: "Clock",
    title: "On-Time Clean Delivery",
    description:
      "We respect your schedule and your space—protecting floors and furniture during work and leaving every room spotless.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    icon: "PhoneCall",
    title: "Book a Free Visit",
    description:
      "Reach out via WhatsApp, phone, or our contact form. We schedule a convenient on-site visit at zero cost.",
  },
  {
    step: "02",
    icon: "FileCheck",
    title: "Measure & Quote",
    description:
      "We take exact measurements, walk you through material samples, and share a transparent fixed-price quotation.",
  },
  {
    step: "03",
    icon: "Hammer",
    title: "Precision Execution",
    description:
      "Our dedicated artisans fabricate and install your decor with meticulous attention to alignment and durability.",
  },
  {
    step: "04",
    icon: "CheckCircle2",
    title: "Final Walkthrough",
    description:
      "We inspect every detail with you to ensure complete satisfaction, backed by our workmanship warranty.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Khalid Al-Mansoor",
    location: "West Bay, Doha",
    service: "Arabic Majlis Sofa & Curtains",
    rating: 5,
    quote:
      "They custom-built our living room Arabic Majlis sofa and installed blackout wave curtains. The fabric quality and stitching are outstanding.",
  },
  {
    id: "t2",
    name: "Sarah Al-Thani",
    location: "The Pearl",
    service: "Kitchen Cabinet & Wallpaper",
    rating: 5,
    quote:
      "Our new soft-close kitchen cabinets and textured bedroom wallpaper completely transformed the apartment. Finished on time with zero mess.",
  },
  {
    id: "t3",
    name: "Faisal Rahman",
    location: "Lusail",
    service: "Waterproof Floor SPC & Artificial Grass",
    rating: 5,
    quote:
      "Very transparent pricing from day one. The free site visit with SPC wood and artificial grass samples made choosing the right finish effortless.",
  },
];

export const faqs: FAQItem[] = [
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
];
