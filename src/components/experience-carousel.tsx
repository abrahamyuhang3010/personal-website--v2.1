"use client";

import Autoplay from "embla-carousel-autoplay";
import ClassNames from "embla-carousel-class-names";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
  const autoplayRef = useRef(
    Autoplay({
      delay: 4400,
      playOnInit: images.length > 1,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
      stopOnInteraction: false,
      rootNode: (emblaRoot) => emblaRoot.parentElement,
    })
  );

  const classNamesRef = useRef(
    ClassNames({
      snapped: "is-snapped",
      inView: "is-in-view",
      draggable: "is-draggable",
      dragging: "is-dragging",
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: images.length > 1,
      dragFree: false,
      containScroll: images.length > 2 ? false : "trimSnaps",
      skipSnaps: false,
    },
    [classNamesRef.current, autoplayRef.current]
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

  const slideBasisClass =
    images.length <= 2
      ? "flex-[0_0_78%] sm:flex-[0_0_52%] xl:flex-[0_0_43%]"
      : "flex-[0_0_74%] sm:flex-[0_0_38%] xl:flex-[0_0_29%]";

  const resetAutoplay = () => {
    if (images.length > 1) {
      autoplayRef.current.reset();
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
          <span className="meta-label">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>

        {images.length > 1 ? (
          <div className="flex items-center gap-1">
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
                <div className="experience-embla__media relative aspect-[1.22/1] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-elevated)]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes={
                      images.length <= 2
                        ? "(max-width: 639px) 78vw, (max-width: 1279px) 52vw, 20vw"
                        : "(max-width: 639px) 74vw, (max-width: 1279px) 38vw, 15vw"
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

      <div className="mt-3 flex items-start justify-between gap-4">
        <p className="max-w-[32ch] text-pretty text-[length:var(--text-caption)] leading-6 text-[var(--color-text-soft)]">
          {activeImage.caption}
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
