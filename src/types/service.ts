export type IconName =
  | "Armchair"
  | "Sofa"
  | "BedDouble"
  | "Landmark"
  | "Crown"
  | "Blinds"
  | "Tv"
  | "Paintbrush"
  | "Layers"
  | "LayoutGrid"
  | "Sprout"
  | "PanelTop"
  | "Wallpaper"
  | "ShieldCheck"
  | "Clock"
  | "Award"
  | "Wallet"
  | "Sparkles"
  | "Ruler"
  | "PhoneCall"
  | "FileCheck"
  | "Hammer"
  | "CheckCircle2";

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  icon: IconName;
  image: string;
  features: string[];
  benefits: string[];
  startingPrice: string;
  turnaround: string;
}

export interface Project {
  id: string;
  slug?: string;
  title: string;
  category: string;
  location: string;
  image: string;
  summary: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}
