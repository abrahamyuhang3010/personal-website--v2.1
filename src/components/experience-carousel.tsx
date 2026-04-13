"use client";

import Autoplay from "embla-carousel-autoplay";
import ClassNames from "embla-carousel-class-names";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import type { ExperienceItemData } from "@/data/site";

import { PhotoSwipeGallery } from "./photo-swipe-gallery";

type ExperienceCarouselProps = {
  label: string;
  images: ExperienceItemData["media"];
};

function circularDistance(from: number, to: number, total: number) {
  const forward = (to - from + total) % total;
  const backward = (from - to + total) % total;
  return Math.min(forward, backward);
}

export function ExperienceCarousel({
  label,
  images,
}: ExperienceCarouselProps) {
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
        delay: 4400,
        playOnInit: images.length > 1 && !isMobile && !prefersReducedMotion,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
        stopOnInteraction: false,
        rootNode: (emblaRoot) => emblaRoot.parentElement,
      }),
    [images.length, isMobile, prefersReducedMotion]
  );

  const classNamesPlugin = useMemo(
    () =>
      ClassNames({
        snapped: "is-snapped",
        inView: "is-in-view",
        draggable: "is-draggable",
        dragging: "is-dragging",
      }),
    []
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: images.length > 1,
      dragFree: false,
      containScroll: images.length > 2 ? false : "trimSnaps",
      skipSnaps: false,
    },
    [classNamesPlugin, autoplayPlugin]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const syncSelected = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    syncSelected();
    emblaApi.on("select", syncSelected);
    emblaApi.on("reInit", syncSelected);

    return () => {
      emblaApi.off("select", syncSelected);
      emblaApi.off("reInit", syncSelected);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    if (isMobile || prefersReducedMotion || images.length <= 1) {
      autoplayPlugin.stop();
      return;
    }

    autoplayPlugin.play();
  }, [autoplayPlugin, emblaApi, images.length, isMobile, prefersReducedMotion]);

  const slideBasisClass =
    images.length <= 2
      ? "flex-[0_0_62%] sm:flex-[0_0_52%] xl:flex-[0_0_43%]"
      : "flex-[0_0_58%] sm:flex-[0_0_38%] xl:flex-[0_0_29%]";

  const resetAutoplay = () => {
    if (images.length > 1 && !isMobile && !prefersReducedMotion) {
      autoplayPlugin.reset();
    }
  };

  const handlePrev = () => {
    if (!emblaApi || images.length <= 1) return;
    emblaApi.scrollPrev();
    resetAutoplay();
  };

  const handleNext = () => {
    if (!emblaApi || images.length <= 1) return;
    emblaApi.scrollNext();
    resetAutoplay();
  };

  const activeImage = images[selectedIndex];

  return (
    <PhotoSwipeGallery className="experience-embla">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="meta-label">
            {label}
          </span>
          <span className="hidden sm:inline-flex meta-label">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>

        {images.length > 1 ? (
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
        ) : null}
      </div>

      <div className="experience-embla__viewport mt-3 overflow-hidden" ref={emblaRef}>
        <div className="experience-embla__container media-carousel-track">
          {images.map((image, index) => {
            const distance = circularDistance(selectedIndex, index, images.length);
            const isNear = distance === 1;

            return (
                <a
                  key={image.src}
                  href={image.src}
                  target="_blank"
                  rel="noreferrer"
                  data-pswp-width={image.width}
                  data-pswp-height={image.height}
                  className={`experience-embla__slide media-carousel-slide ${slideBasisClass} ${
                    isNear ? "is-near" : ""
                  }`}
                >
                <div className="experience-embla__media relative aspect-[1.52/1] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-elevated)] sm:aspect-[1.22/1]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes={
                      images.length <= 2
                        ? "(max-width: 639px) 62vw, (max-width: 1279px) 52vw, 20vw"
                        : "(max-width: 639px) 58vw, (max-width: 1279px) 38vw, 15vw"
                    }
                    className="experience-embla__image object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--color-bg)_22%,transparent)] via-transparent to-transparent opacity-75" />
                </div>
                <span className="pswp-caption-source hidden">{image.caption}</span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 sm:gap-4">
        <p className="hidden max-w-[32ch] text-pretty text-[length:var(--text-caption)] leading-6 text-[var(--color-text-soft)] sm:block">
          {activeImage.caption}
        </p>
        <p className="meta-label sm:hidden">
          {String(selectedIndex + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </p>

        {images.length > 1 ? (
          <div className="flex items-center gap-1.5 pt-1">
            {images.map((image, index) => (
              <button
                key={`${image.src}-indicator`}
                type="button"
                onClick={() => {
                  if (!emblaApi) return;
                  emblaApi.scrollTo(index);
                  resetAutoplay();
                }}
                className="indicator-button"
                data-active={index === selectedIndex}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </PhotoSwipeGallery>
  );
}
