import { ChooseServicesSection } from "@/components/sections/ChooseServicesSection";
import { CollectionsBentoSection } from "@/components/sections/CollectionsBentoSection";
import { CustomWorkSplitSection } from "@/components/sections/CustomWorkSplitSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { GoogleReviewsSection } from "@/components/sections/GoogleReviewsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsStrip } from "@/components/sections/HighlightsStrip";
import { LatestJournalSection } from "@/components/sections/LatestJournalSection";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ShowroomSplitSection } from "@/components/sections/ShowroomSplitSection";
import { VisualBreakBanner } from "@/components/sections/VisualBreakBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <CollectionsBentoSection />
      <VisualBreakBanner
        src="/banner_images/modern-curtains-banner.jpeg"
        alt="Modern luxury floor-to-ceiling wave curtains in a Qatar villa"
      />
      <ProcessSection />
      <VisualBreakBanner
        src="/banner_images/modern-majlis-sofa-banner.jpeg"
        alt="Contemporary luxury Arabic Majlis and curved modern sofa lounge"
      />
      <ShowroomSplitSection />
      <CustomWorkSplitSection />
      <ChooseServicesSection />
      <VisualBreakBanner
        src="/banner_images/modern-spc-flooring-banner.jpeg"
        alt="Modern herringbone waterproof SPC wood flooring in a luxury hall"
      />
      <PortfolioSection
        showFilter={false}
        limit={6}
        showViewAll
        variant="muted"
      />
      <GoogleReviewsSection />
      <LocationMapSection />
      <LatestJournalSection />
      <FAQSection />
    </>
  );
}
