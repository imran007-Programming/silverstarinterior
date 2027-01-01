"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Move,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export interface LightboxImageItem {
  src: string;
  alt: string;
}

interface ZoomableLightboxModalProps {
  images: LightboxImageItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  footer?: ReactNode;
}

export function ZoomableLightboxModal({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
  footer,
}: ZoomableLightboxModalProps) {
  const { lang } = useLanguage();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 900, height: 520 });
  const [naturalSize, setNaturalSize] = useState({ width: 1200, height: 800 });
  const didDragRef = useRef(false);
  const zoomRef = useRef(1);
  const pinchRef = useRef<{ startDist: number; startZoom: number } | null>(null);
  const [isPinching, setIsPinching] = useState(false);

  useEffect(() => {
    zoomRef.current = zoomLevel;
  }, [zoomLevel]);

  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;
  const activeImage = isOpen ? images[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    function measure() {
      if (!stageRef.current) return;
      setStageSize({
        width: stageRef.current.clientWidth || 900,
        height: stageRef.current.clientHeight || 520,
      });
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [isOpen]);

  const resetZoomAndPan = () => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePrev = () => {
    if (currentIndex === null || images.length <= 1) return;
    resetZoomAndPan();
    onChangeIndex((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (currentIndex === null || images.length <= 1) return;
    resetZoomAndPan();
    onChangeIndex((currentIndex + 1) % images.length);
  };

  // Desktop mouse-wheel zoom + Mobile two-finger pinch-to-zoom
  useEffect(() => {
    const stage = stageRef.current;
    if (!isOpen || !stage) return;

    function getTouchDistance(touches: TouchList) {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    }

    function onWheel(e: WheelEvent) {
      e.preventDefault();
      e.stopPropagation();
      const delta = -e.deltaY * 0.0022;
      setZoomLevel((prev) => {
        const next = Math.min(3.5, Math.max(1, prev + delta));
        if (next <= 1.02) {
          setPan({ x: 0, y: 0 });
          return 1;
        }
        return Number(next.toFixed(3));
      });
    }

    function onTouchStart(e: TouchEvent) {
      if (e.touches.length === 2) {
        e.preventDefault();
        pinchRef.current = {
          startDist: getTouchDistance(e.touches),
          startZoom: zoomRef.current,
        };
        setIsPinching(true);
        didDragRef.current = true;
      }
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length === 2 && pinchRef.current) {
        e.preventDefault();
        const dist = getTouchDistance(e.touches);
        if (pinchRef.current.startDist > 0) {
          const ratio = dist / pinchRef.current.startDist;
          const next = Math.min(3.5, Math.max(1, pinchRef.current.startZoom * ratio));
          if (next <= 1.02) {
            setZoomLevel(1);
            setPan({ x: 0, y: 0 });
          } else {
            setZoomLevel(Number(next.toFixed(3)));
          }
        }
      }
    }

    function onTouchEnd(e: TouchEvent) {
      if (e.touches.length < 2 && pinchRef.current) {
        pinchRef.current = null;
        setIsPinching(false);
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 80);
      }
    }

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: false });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    stage.addEventListener("touchend", onTouchEnd);
    stage.addEventListener("touchcancel", onTouchEnd);

    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [isOpen]);

  const handleZoomIn = () => {
    setZoomLevel((z) => Math.min(3.5, Number((z + 0.5).toFixed(1))));
  };

  const handleZoomOut = () => {
    setZoomLevel((z) => {
      const next = Math.max(1, Number((z - 0.5).toFixed(1)));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        resetZoomAndPan();
        onClose();
      } else if (e.key === "ArrowRight" && images.length > 1) {
        resetZoomAndPan();
        onChangeIndex((currentIndex! + 1) % images.length);
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        resetZoomAndPan();
        onChangeIndex((currentIndex! - 1 + images.length) % images.length);
      } else if (e.key === "+" || e.key === "=") {
        setZoomLevel((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
      } else if (e.key === "-") {
        setZoomLevel((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(1)));
          if (next <= 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  // Exact rendered dimensions of the object-contain image inside the stage
  const paddedW = Math.max(1, stageSize.width - 16);
  const paddedH = Math.max(1, stageSize.height - 16);
  const stageRatio = paddedW / paddedH;
  const imgRatio = naturalSize.width / Math.max(1, naturalSize.height);

  const renderedW = imgRatio > stageRatio ? paddedW : paddedH * imgRatio;
  const renderedH = imgRatio > stageRatio ? paddedW / imgRatio : paddedH;

  // Clamp pan strictly to the actual zoomed image boundaries (zero extra black space)
  const maxPanX = Math.max(0, (renderedW * zoomLevel - stageSize.width) / 2);
  const maxPanY = Math.max(0, (renderedH * zoomLevel - stageSize.height) / 2);

  const clampedPanX = Math.max(-maxPanX, Math.min(maxPanX, pan.x));
  const clampedPanY = Math.max(-maxPanY, Math.min(maxPanY, pan.y));

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (zoomLevel > 1) {
      const nextX = Math.max(-maxPanX, Math.min(maxPanX, clampedPanX + info.offset.x));
      const nextY = Math.max(-maxPanY, Math.min(maxPanY, clampedPanY + info.offset.y));
      setPan({ x: nextX, y: nextY });
    } else if (images.length > 1) {
      if (info.offset.x < -60) {
        handleNext();
      } else if (info.offset.x > 60) {
        handlePrev();
      }
    }
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  }

  function handleStageClick() {
    if (didDragRef.current) return;
    if (zoomLevel > 1) {
      resetZoomAndPan();
    } else {
      setZoomLevel(2);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && activeImage && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
          onClick={() => {
            resetZoomAndPan();
            onClose();
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#120d08]/95 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomable image viewer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#d7b57d]/30 bg-primary text-[#fffaf4] shadow-2xl"
          >
            {/* Top Zoom Controls Bar */}
            <div
              dir="ltr"
              className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#18120c] px-4 py-2.5 text-xs"
            >
              <span className="font-semibold text-[#d7b57d]">
                {currentIndex + 1} / {images.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 1}
                  aria-label="Zoom out"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#fffaf4] transition-colors hover:border-[#d7b57d] hover:text-[#d7b57d] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[46px] text-center text-[11px] font-semibold text-[#f8f5ef]/85">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 3.5}
                  aria-label="Zoom in"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#fffaf4] transition-colors hover:border-[#d7b57d] hover:text-[#d7b57d] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                {zoomLevel > 1 && (
                  <button
                    type="button"
                    onClick={resetZoomAndPan}
                    aria-label="Reset zoom"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#fffaf4] transition-colors hover:border-[#d7b57d] hover:text-[#d7b57d]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  resetZoomAndPan();
                  onClose();
                }}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#d7b57d]/40 text-[#fffaf4] transition-colors hover:bg-[#d7b57d] hover:text-[#1e1812]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Swipe / Pan / Zoom Stage */}
            <div
              ref={stageRef}
              dir="ltr"
              className="relative h-[58vh] w-full select-none overflow-hidden bg-[#120d08] touch-none sm:h-[62vh]"
            >
              <motion.div
                key={`${currentIndex}-${zoomLevel > 1 ? "zoomed" : "fit"}`}
                drag={
                  isPinching
                    ? false
                    : zoomLevel > 1
                      ? true
                      : images.length > 1
                        ? "x"
                        : false
                }
                dragConstraints={
                  zoomLevel > 1
                    ? {
                        left: -maxPanX,
                        right: maxPanX,
                        top: -maxPanY,
                        bottom: maxPanY,
                      }
                    : { left: 0, right: 0 }
                }
                dragElastic={zoomLevel > 1 ? 0.04 : 0.25}
                dragMomentum={false}
                onDragStart={() => {
                  didDragRef.current = true;
                }}
                onDragEnd={handleDragEnd}
                onClick={handleStageClick}
                animate={{
                  scale: zoomLevel,
                  x: zoomLevel > 1 ? clampedPanX : 0,
                  y: zoomLevel > 1 ? clampedPanY : 0,
                }}
                transition={
                  isPinching
                    ? { duration: 0 }
                    : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
                }
                className={`relative h-full w-full origin-center ${
                  zoomLevel > 1
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-zoom-in"
                }`}
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 1024px) 100vw, 1000px"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalWidth && img.naturalHeight) {
                      setNaturalSize({
                        width: img.naturalWidth,
                        height: img.naturalHeight,
                      });
                    }
                  }}
                  className="pointer-events-none object-contain p-2"
                />
              </motion.div>

              {/* Subtle Swipe / Pan Hint Pill */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7b57d]/30 bg-[#18120c]/85 px-3 py-1 text-[11px] font-medium text-[#f8f5ef]/85 backdrop-blur-sm">
                  <Move className="h-3 w-3 text-[#d7b57d]" />
                  <span>
                    {zoomLevel > 1
                      ? lang === "ar"
                        ? "اسحب للتحريك • مرّر أو قرّب بأصبعين للتكبير"
                        : "Drag to pan • Scroll / pinch to zoom"
                      : lang === "ar"
                        ? "مرّر أو قرّب بأصبعين للتكبير • اسحب للتنقل"
                        : "Scroll / pinch to zoom • Swipe to browse"}
                  </span>
                </span>
              </div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#d7b57d]/40 bg-[#1e1812]/85 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#d7b57d]/40 bg-[#1e1812]/85 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-highlight hover:text-primary"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {footer && (
              <div className="border-t border-white/10">{footer}</div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
