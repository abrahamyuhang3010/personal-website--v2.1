"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useRef } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";

type PhotoSwipeGalleryProps = {
  children: ReactNode;
  className?: string;
};

export function PhotoSwipeGallery({
  children,
  className,
}: PhotoSwipeGalleryProps) {
  const fallbackId = useId().replaceAll(":", "");
  const galleryId = `pswp-gallery-${fallbackId}`;
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!galleryRef.current) return;

    const lightbox = new PhotoSwipeLightbox({
      gallery: `#${galleryId}`,
      children: "a[data-pswp-width]",
      pswpModule: () => import("photoswipe"),
      showHideAnimationType: "zoom",
      bgOpacity: 0.92,
      loop: true,
      escKey: true,
      arrowKeys: true,
      imageClickAction: "close",
      tapAction: "toggle-controls",
      initialZoomLevel: "fit",
      secondaryZoomLevel: 1.6,
      maxZoomLevel: 2.8,
      paddingFn: (viewportSize) => ({
        top: 32,
        bottom: Math.min(88, Math.round(viewportSize.y * 0.12)),
        left: 20,
        right: 20,
      }),
    });

    lightbox.on("uiRegister", () => {
      lightbox.pswp?.ui?.registerElement({
        name: "custom-caption",
        order: 9,
        isButton: false,
        appendTo: "root",
        html: "",
        onInit: (element, pswp) => {
          const updateCaption = () => {
            const sourceElement = pswp.currSlide?.data?.element as
              | HTMLElement
              | undefined;
            const captionSource = sourceElement?.querySelector<HTMLElement>(
              ".pswp-caption-source"
            );

            element.innerHTML = captionSource?.innerHTML ?? "";
          };

          pswp.on("change", updateCaption);
          updateCaption();
        },
      });
    });

    lightbox.init();
    return () => lightbox.destroy();
  }, [galleryId]);

  return (
    <div id={galleryId} ref={galleryRef} className={className}>
      {children}
    </div>
  );
}
