import type { Metadata } from "next";
import {
  Cairo,
  Cinzel,
  Cormorant_Garamond,
  Geist_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { FreeVisitModalProvider } from "@/components/modals/FreeVisitModalProvider";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} | سيلفر ستار للديكور | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Silver Star Interior",
    "Silver Star Interior Qatar",
    "Silver Star Interior Doha",
    "Silver Star Interior Al Wakrah",
    "سيلفر ستار إنتيريور",
    "Waterproof Floor SPC Qatar",
    "SPC Flooring Doha",
    "Mosjid Carpet Qatar",
    "Mosque Carpet Installation Doha",
    "Floor Carpet Al Wakrah",
    "Remote Control Curtains Qatar",
    "Blackout Wave Curtains Doha",
    "Arabic Majlis Sofa Qatar",
    "New Modern Sofa Doha",
    "Custom Bed Qatar",
    "Artificial Grass Carpet Qatar",
    "Custom Cabinet Doha",
    "Wallpaper Installation Qatar",
    "سيلفر ستار للديكور قطر",
    "أرضيات SPC مقاومة للماء قطر",
    "سجاد مساجد قطر",
    "سجاد وموكيت الدوحة",
    "ستائر كهربائية بالريموت قطر",
    "مجالس عربية تفصيل قطر",
    "كنب مودرن الدوحة",
    "أسرة تفصيل قطر",
    "عشب صناعي الوكرة",
    "خزائن تفصيل قطر",
    "ورق جدران قطر",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_QA",
    alternateLocale: ["en_US"],
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/banner_images/modern-majlis-sofa-banner.jpeg",
        width: 1600,
        height: 900,
        alt: `${siteConfig.name} — Interior & Decor Services in Qatar`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/banner_images/modern-majlis-sofa-banner.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/logo/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: ["سيلفر ستار إنتيريور", "Silver Star Interior Qatar"],
  url: `${siteConfig.siteUrl}/`,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${siteConfig.siteUrl}/#organization`,
  name: siteConfig.name,
  alternateName: ["سيلفر ستار إنتيريور", "سيلفر ستار للديكور", "Silver Star Interior Qatar"],
  url: siteConfig.siteUrl,
  hasMap: siteConfig.mapUrl,
  sameAs: [
    siteConfig.instagramUrl,
    "https://g.page/r/CZbYAJzibFa6EAI",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "1",
    bestRating: "5",
    worstRating: "1",
  },
  logo: `${siteConfig.siteUrl}/logo/Gemini_Generated_Image_dca4e560f5e45ef7.png`,
  image: `${siteConfig.siteUrl}/masjid_carpets/Gemini_Generated_Image_29d663bab266031b.jpeg`,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phoneDisplay,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneDisplay,
      contactType: "customer service",
      areaServed: "QA",
      availableLanguage: ["Arabic", "English"],
    },
    {
      "@type": "ContactPoint",
      telephone: siteConfig.secondaryPhoneDisplay,
      contactType: "sales",
      areaServed: "QA",
      availableLanguage: ["Arabic", "English"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "993 Umm Bishr Street",
    addressLocality: "Al Wakrah",
    addressCountry: "QA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.210263664325897,
    longitude: 51.573708071163615,
  },
  areaServed: {
    "@type": "Country",
    name: "Qatar",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior & Decor Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        url: `${siteConfig.siteUrl}/services/${service.slug}/`,
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${plusJakarta.variable} ${cinzel.variable} ${cormorant.variable} ${cairo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([websiteJsonLd, localBusinessJsonLd]),
          }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>
            <FreeVisitModalProvider>
              <TopBar />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <FloatingActions />
            </FreeVisitModalProvider>
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
