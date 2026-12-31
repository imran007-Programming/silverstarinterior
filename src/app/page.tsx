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
        videoSrc="/working sample/WhatsApp Video 2026-12-31 at 10.48.29 AM.mp4"
        alt="Custom luxury curtains video showcase"
      />
      <ProcessSection />
      <VisualBreakBanner
        src="/banner_images/mojlis_sofa.jpeg"
        videoSrc="/working sample/WhatsApp Video 2026-12-31 at 10.47.41 AM.mp4"
        alt="Custom Arabic Majlis and luxury sofa video showcase"
      />
      <ShowroomSplitSection />
      <CustomWorkSplitSection />
      <ChooseServicesSection />
      <VisualBreakBanner
        src="/banner_images/Gemini_Generated_Image_23f07e0e4e3bc294.jpeg"
        videoSrc="/working sample/WhatsApp Video 2026-12-31 at 10.48.08 AM.mp4"
        alt="Waterproof Floor SPC planks installation video showcase"
      />
      <PortfolioSection showFilter showViewAll variant="muted" />
      <LocationMapSection />
      <LatestJournalSection />
      <FAQSection />
    </>
  );
}
