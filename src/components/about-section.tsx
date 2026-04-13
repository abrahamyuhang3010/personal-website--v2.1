import type { SiteCopy } from "@/data/site";

import { AboutCapabilityCards } from "./about-capability-cards";
import { AboutOpacityCarousel } from "./about-opacity-carousel";
import { Reveal } from "./reveal";

type AboutSectionProps = {
  copy: SiteCopy["about"];
};

export function AboutSection({ copy }: AboutSectionProps) {
  return (
    <section id="about" className="section-shell">
      <Reveal className="grid gap-7 xl:grid-cols-[minmax(0,1.32fr)_minmax(18rem,0.78fr)] xl:items-start xl:gap-8">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex max-w-[44rem] flex-col gap-4">
            <span className="eyebrow">{copy.eyebrow.toUpperCase()}</span>
            <h2 className="section-title max-w-[18ch] font-heading-cjk font-semibold text-balance">
              {copy.title}
            </h2>
            <p className="body-copy max-w-[41ch] text-pretty">
              {copy.description}
            </p>
          </div>
        </div>

        <div className="order-2 xl:order-none xl:row-span-2">
          <AboutCapabilityCards items={copy.blocks} />
        </div>

        <div className="order-3 xl:order-none xl:col-start-1">
          <AboutOpacityCarousel images={copy.media} />
        </div>
      </Reveal>
    </section>
  );
}
