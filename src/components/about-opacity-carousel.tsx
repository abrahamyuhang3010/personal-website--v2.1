"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import type { MediaItemData } from "@/data/site";

import { PhotoSwipeGallery } from "./photo-swipe-gallery";

type AboutOpacityCarouselProps = {
  images: readonly MediaItemData[];
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function AboutOpacityCarousel({
  images,
}: AboutOpacityCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const syncMobile = () => setIsMobile(mediaQuery.matches);

    syncMobile();
    if ("addEventListener" in mediaQuery) {
      mediaQuery.addEventListener("change", syncMobile);
      return () => mediaQuery.removeEventListener("change", syncMobile);
    }

    mediaQuery.addListener(syncMobile);
    return () => mediaQuery.removeListener(syncMobile);
  }, []);

  const autoplayPlugin = useMemo(
    () =>
      Autoplay({
        delay: 4200,
        playOnInit: !isMobile && !prefersReducedMotion,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
        stopOnInteraction: false,
        rootNode: (emblaRoot) => emblaRoot.parentElement,
      }),
    [isMobile, prefersReducedMotion]
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      dragFree: false,
    },
    [autoplayPlugin]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const tweenOpacity = (eventName?: string) => {
      const engine = emblaApi.internalEngine();
      const scrollProgress = emblaApi.scrollProgress();
      const slidesInView = emblaApi.slidesInView();
      const isScrollEvent = eventName === "scroll";
      const tweenFactor = 0.82 * emblaApi.scrollSnapList().length;

      emblaApi.scrollSnapList().forEach((scrollSnap, snapIndex) => {
        let diffToTarget = scrollSnap - scrollProgress;
        const slidesInSnap = engine.slideRegistry[snapIndex];

        slidesInSnap.forEach((slideIndex) => {
          if (isScrollEvent && !slidesInView.includes(slideIndex)) return;

          if (engine.options.loop) {
            engine.slideLooper.loopPoints.forEach((loopPoint) => {
              const target = loopPoint.target();

              if (slideIndex === loopPoint.index && target !== 0) {
                const sign = Math.sign(target);

                if (sign === -1) {
                  diffToTarget = scrollSnap - (1 + scrollProgress);
                }

                if (sign === 1) {
                  diffToTarget = scrollSnap + (1 - scrollProgress);
                }
              }
            });
          }

          const tweenValue = 1 - Math.abs(diffToTarget * tweenFactor);
          const opacity = clamp(tweenValue, 0.18, 1);
          const slideNode = emblaApi.slideNodes()[slideIndex];

          if (slideNode) {
            slideNode.style.opacity = `${opacity}`;
          }
        });
      });
    };

    const syncState = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      tweenOpacity();
    };

    const handleScroll = () => tweenOpacity("scroll");

    syncState();
    emblaApi.on("reInit", syncState);
    emblaApi.on("select", syncState);
    emblaApi.on("scroll", handleScroll);
    emblaApi.on("slideFocus", syncState);

    return () => {
      emblaApi.off("reInit", syncState);
      emblaApi.off("select", syncState);
      emblaApi.off("scroll", handleScroll);
      emblaApi.off("slideFocus", syncState);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    if (isMobile || prefersReducedMotion) {
      autoplayPlugin.stop();
      return;
    }

    autoplayPlugin.play();
  }, [autoplayPlugin, emblaApi, isMobile, prefersReducedMotion]);

  const activeImage = images[selectedIndex];

  const resetAutoplay = () => {
    if (!isMobile && !prefersReducedMotion) {
      autoplayPlugin.reset();
    }
  };

  const handlePrev = () => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    resetAutoplay();
  };

  const handleNext = () => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    resetAutoplay();
  };

  const handleDotClick = (index: number) => {
    if (!emblaApi) return;
    emblaApi.scrollTo(index);
    resetAutoplay();
  };

  return (
    <PhotoSwipeGallery className="max-w-[46rem]">
      <div className="grid gap-3 rounded-[var(--radius-xl)] border border-[color-mix(in_oklab,var(--color-border)_86%,transparent)] bg-[color-mix(in_oklab,var(--color-surface-elevated)_76%,transparent)] px-4 py-4 sm:gap-4 sm:px-5 sm:py-5">
        <div className="overflow-hidden" ref={emblaRef}>
          <div
            className="media-carousel-track"
            style={{ touchAction: "pan-y pinch-zoom" }}
          >
            {images.map((image, index) => {
              const isActive = index === selectedIndex;

              return (
                <a
                  key={image.src}
                  href={image.src}
                  target="_blank"
                  rel="noreferrer"
                  data-pswp-width={image.width}
                  data-pswp-height={image.height}
                  className="media-carousel-slide group relative min-w-0 flex-[0_0_68%] sm:flex-[0_0_67%] lg:flex-[0_0_59%]"
                >
                  <div
                    className={`relative aspect-[1.62/1] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-elevated)] transition duration-300 ease-out sm:aspect-[1.42/1] ${
                      isActive ? "-translate-y-0.5" : ""
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 639px) 68vw, (max-width: 1023px) 56vw, 32vw"
                      className={`object-cover transition duration-300 ease-out ${
                        isActive
                          ? "brightness-[0.84] saturate-[0.88] group-hover:brightness-[0.96] group-hover:saturate-[0.98] group-hover:scale-[1.012]"
                          : "brightness-[0.72] saturate-[0.7] group-hover:-translate-y-0.5 group-hover:brightness-[0.9] group-hover:saturate-[0.92] group-hover:scale-[1.018]"
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--color-bg)_24%,transparent)] via-transparent to-transparent opacity-80" />
                  </div>
                  <span className="pswp-caption-source hidden">{image.caption}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 sm:gap-4">
          <p className="hidden max-w-[28ch] text-pretty text-[length:var(--text-caption)] leading-6 text-[var(--color-text-soft)] sm:block">
            {activeImage.caption}
          </p>
          <p className="meta-label sm:hidden">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </p>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              {images.map((image, index) => (
                <button
                  key={`${image.src}-dot`}
                  type="button"
                  onClick={() => handleDotClick(index)}
                  className="indicator-button"
                  data-active={index === selectedIndex}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>

            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={handlePrev}
                className="control-button"
                aria-label="Previous image"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="control-button"
                aria-label="Next image"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </PhotoSwipeGallery>
  );
}
