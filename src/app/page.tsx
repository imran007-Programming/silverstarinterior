import { ChooseServicesSection } from "@/components/sections/ChooseServicesSection";
import { CollectionsBentoSection } from "@/components/sections/CollectionsBentoSection";
import { CustomWorkSplitSection } from "@/components/sections/CustomWorkSplitSection";
import { FAQSection } from "@/components/sections/FAQSection";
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
        src="/banner_images/curtains_banner.jpeg"
        alt="Custom luxury curtains banner showcase"
      />
      <ProcessSection />
      <VisualBreakBanner
        src="/banner_images/mojlis_sofa.jpeg"
        alt="Custom Arabic Majlis and luxury sofa banner showcase"
      />
      <ShowroomSplitSection />
      <CustomWorkSplitSection />
      <ChooseServicesSection />
      <VisualBreakBanner
        src="/banner_images/Gemini_Generated_Image_23f07e0e4e3bc294.jpeg"
        alt="Waterproof Floor SPC planks installation banner showcase"
      />
      <PortfolioSection
        showFilter={false}
        limit={6}
        showViewAll
        variant="muted"
      />
      <LocationMapSection />
      <LatestJournalSection />
      <FAQSection />
    </>
  );
}
