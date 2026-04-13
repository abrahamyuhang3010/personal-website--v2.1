import type { ExperienceItemData } from "@/data/site";

import { ExperienceCarousel } from "./experience-carousel";

type ExperienceMediaStripProps = {
  label: string;
  images: ExperienceItemData["media"];
};

export function ExperienceMediaStrip({
  label,
  images,
}: ExperienceMediaStripProps) {
  return (
    <div className="border-t border-[color-mix(in_oklab,var(--color-border)_82%,transparent)] pt-4 sm:pt-5">
      <ExperienceCarousel images={images} label={label} />
    </div>
  );
}
