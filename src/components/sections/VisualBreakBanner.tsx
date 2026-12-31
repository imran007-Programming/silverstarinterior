import { ParallaxImage } from "@/components/animations/ParallaxImage";

interface VisualBreakBannerProps {
  src: string;
  alt: string;
  videoSrc?: string;
}

export function VisualBreakBanner({
  src,
  alt,
  videoSrc,
}: VisualBreakBannerProps) {
  if (videoSrc) {
    return (
      <div className="relative h-[380px] w-full overflow-hidden bg-dark sm:h-[480px] lg:h-[560px]">
        <video
          src={videoSrc}
          poster={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21180f]/40 via-transparent to-[#21180f]/20" />
      </div>
    );
  }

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
