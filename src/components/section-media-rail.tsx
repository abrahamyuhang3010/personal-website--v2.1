import { ImageCarousel } from "./image-carousel";

type CarouselImage = {
  src: string;
  alt: string;
  caption: string;
};

type SectionMediaRailProps = {
  label: string;
  images: readonly CarouselImage[];
};

export function SectionMediaRail({
  label,
  images,
}: SectionMediaRailProps) {
  return (
    <aside className="ui-card h-fit sm:px-5 sm:py-5 xl:sticky xl:top-24 xl:max-w-[28rem] xl:justify-self-end">
      <ImageCarousel images={images} label={label} variant="about" />
    </aside>
  );
}
