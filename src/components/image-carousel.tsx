"use client";

import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ImageLightbox } from "./image-lightbox";

type CarouselImage = {
  src: string;
  alt: string;
  caption: string;
};

type ImageCarouselProps = {
  images: readonly CarouselImage[];
  label: string;
  variant?: "about" | "experience";
  autoPlayMs?: number;
};

function normalizeIndex(index: number, length: number) {
  return (index + length) % length;
}

export function ImageCarousel({
  images,
  label,
  variant = "experience",
  autoPlayMs = 4200,
}: ImageCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scrollTimerRef = useRef<number | null>(null);
  const autoResumeAtRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isAbout = variant === "about";
  const hasFewImages = images.length <= 2;

  const slideWidthClass = isAbout
    ? "w-[72%] sm:w-[49%] xl:w-[47%]"
    : hasFewImages
      ? "w-[74%] sm:w-[48%] xl:w-[38%]"
      : "w-[74%] sm:w-[46%] xl:w-[32%]";

  const aspectClass = isAbout ? "aspect-[5/4]" : "aspect-[4/3]";

  const lockAutoplay = () => {
    autoResumeAtRef.current = Date.now() + autoPlayMs * 1.4;
  };

  const releaseProgrammaticScroll = () => {
    if (programmaticTimerRef.current) {
      window.clearTimeout(programmaticTimerRef.current);
    }

    programmaticTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, prefersReducedMotion ? 80 : 460);
  };

  const syncIndexFromScroll = (markAsManual: boolean) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;

      const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
      const distance = Math.abs(slideCenter - viewportCenter);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveIndex((current) =>
      current === nearestIndex ? current : nearestIndex
    );

    if (markAsManual) {
      lockAutoplay();
    }
  };

  const scrollViewportToIndex = (
    index: number,
    behavior: ScrollBehavior = "smooth"
  ) => {
    const viewport = viewportRef.current;
    const slide = slideRefs.current[index];
    if (!viewport || !slide) return;

    const desiredLeft =
      slide.offsetLeft - (viewport.clientWidth - slide.clientWidth) / 2;
    const maxLeft = Math.max(0, viewport.scrollWidth - viewport.clientWidth);

    viewport.scrollTo({
      left: Math.min(Math.max(0, desiredLeft), maxLeft),
      behavior,
    });
  };

  const scrollToIndex = (
    index: number,
    options?: { manual?: boolean; instant?: boolean }
  ) => {
    const normalizedIndex = normalizeIndex(index, images.length);
    const viewport = viewportRef.current;
    const slide = slideRefs.current[normalizedIndex];
    if (!viewport || !slide) return;

    setActiveIndex(normalizedIndex);

    if (options?.manual) {
      lockAutoplay();
    }

    isProgrammaticScrollRef.current = true;
    scrollViewportToIndex(
      normalizedIndex,
      prefersReducedMotion || options?.instant ? "auto" : "smooth"
    );
    releaseProgrammaticScroll();
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.42 }
    );

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (viewportRef.current && slideRefs.current[0]) {
      isProgrammaticScrollRef.current = true;
      scrollViewportToIndex(0, "auto");
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      programmaticTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, prefersReducedMotion ? 80 : 460);
    }

    return () => {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }

      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, [images.length, prefersReducedMotion]);

  useEffect(() => {
    if (
      images.length <= 1 ||
      hovered ||
      lightboxIndex !== null ||
      !isVisible
    ) {
      return;
    }

    const waitTime = Math.max(autoPlayMs, autoResumeAtRef.current - Date.now());
    const timeout = window.setTimeout(() => {
      const nextIndex = normalizeIndex(activeIndex + 1, images.length);
      if (!viewportRef.current || !slideRefs.current[nextIndex]) return;

      setActiveIndex(nextIndex);
      isProgrammaticScrollRef.current = true;
      scrollViewportToIndex(nextIndex, prefersReducedMotion ? "auto" : "smooth");
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      programmaticTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, prefersReducedMotion ? 80 : 460);
    }, waitTime);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    autoPlayMs,
    hovered,
    images.length,
    isVisible,
    lightboxIndex,
    prefersReducedMotion,
  ]);

  const activeImage = images[activeIndex];

  return (
    <>
      <div
        className="grid gap-3"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="meta-label">
              {label}
            </span>
            <span className="meta-label">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          </div>

          {images.length > 1 ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1, { manual: true })}
                className="control-button"
                aria-label="Previous image"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1, { manual: true })}
                className="control-button"
                aria-label="Next image"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          ) : null}
        </div>

        <div
          ref={viewportRef}
          className="media-carousel-viewport scrollbar-none flex snap-x snap-mandatory"
          onScroll={() => {
            if (scrollTimerRef.current) {
              window.clearTimeout(scrollTimerRef.current);
            }

            scrollTimerRef.current = window.setTimeout(() => {
              syncIndexFromScroll(!isProgrammaticScrollRef.current);
            }, 120);
          }}
        >
          <div className="media-carousel-track">
            {images.map((image, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={`${image.src}-${index}`}
                  ref={(node) => {
                    slideRefs.current[index] = node;
                  }}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`media-carousel-slide group relative shrink-0 snap-center ${slideWidthClass} text-left`}
                  aria-label={image.alt}
                >
                  <div
                    className={`relative overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-elevated)] transition duration-200 ease-out sm:rounded-[var(--radius-lg)] ${
                      isActive ? "-translate-y-0.5" : ""
                    } ${aspectClass}`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      loading="lazy"
                      sizes={
                        isAbout
                          ? "(max-width: 767px) 72vw, (max-width: 1279px) 49vw, 22vw"
                          : "(max-width: 767px) 74vw, (max-width: 1279px) 46vw, 18vw"
                      }
                      className={`object-cover transition duration-300 ease-out ${
                        isActive
                          ? "brightness-[0.9] saturate-[0.88] group-hover:brightness-100 group-hover:saturate-100"
                          : "brightness-[0.82] saturate-[0.74] group-hover:scale-[1.015] group-hover:-translate-y-0.5 group-hover:brightness-[0.95] group-hover:saturate-[0.92]"
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--color-bg)_28%,transparent)] via-transparent to-transparent opacity-75" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-start justify-between gap-4">
          <p className="max-w-[32ch] text-pretty text-[length:var(--text-caption)] leading-6 text-[var(--color-text-soft)]">
            {activeImage.caption}
          </p>
          {images.length > 1 ? (
            <div className="flex items-center gap-1.5 pt-1">
              {images.map((image, index) => (
                <button
                  key={`${image.src}-indicator`}
                  type="button"
                  onClick={() => scrollToIndex(index, { manual: true })}
                  className="indicator-button"
                  data-active={index === activeIndex}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <ImageLightbox
        images={images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={(index) => setLightboxIndex(index)}
      />
    </>
  );
}
