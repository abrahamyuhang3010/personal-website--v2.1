"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

type CarouselImage = {
  src: string;
  alt: string;
  caption: string;
};

type ImageLightboxProps = {
  images: readonly CarouselImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

function normalizeIndex(index: number, length: number) {
  return (index + length) % length;
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChange,
}: ImageLightboxProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        onChange(normalizeIndex(activeIndex - 1, images.length));
      }

      if (event.key === "ArrowRight") {
        onChange(normalizeIndex(activeIndex + 1, images.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length, onChange, onClose]);

  const activeImage = activeIndex === null ? null : images[activeIndex];
  const currentIndex = activeIndex ?? 0;

  return (
    <AnimatePresence>
      {activeImage ? (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] bg-[color-mix(in_oklab,var(--color-bg)_22%,black)]/88 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="control-button absolute right-4 top-4 sm:right-6 sm:top-6"
            aria-label="Close image viewer"
          >
            <X size={18} />
          </button>

          <div className="flex h-full items-center justify-center gap-3 px-3 py-16 sm:px-6">
            {images.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  onChange(normalizeIndex(currentIndex - 1, images.length))
                }
                className="control-button shrink-0"
                aria-label="Previous image"
              >
                <ChevronLeft size={18} />
              </button>
            ) : null}

            <div className="w-full max-w-5xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
              <div className="relative aspect-[16/10] w-full max-h-[78vh]">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="92vw"
                  loading="lazy"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[var(--color-border)] px-4 py-3 text-[length:var(--text-small)] text-[var(--color-text-secondary)] sm:px-5">
                <p className="min-w-0 text-pretty leading-6">{activeImage.caption}</p>
                <span className="meta-label">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {images.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  onChange(normalizeIndex(currentIndex + 1, images.length))
                }
                className="control-button shrink-0"
                aria-label="Next image"
              >
                <ChevronRight size={18} />
              </button>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
