import { ParallaxImage } from "@/components/animations/ParallaxImage";

interface VisualBreakBannerProps {
  src: string;
  alt: string;
}

export function VisualBreakBanner({ src, alt }: VisualBreakBannerProps) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden bg-surface-sand sm:h-[480px] lg:h-[580px]">
      <ParallaxImage
        src={src}
        alt={alt}
        sizes="100vw"
        offset={45}
        className="h-full w-full"
      />
    </div>
  );
}
