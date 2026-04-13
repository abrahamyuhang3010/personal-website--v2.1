import { Trophy } from "lucide-react";

import type { SiteCopy } from "@/data/site";

import { SectionHeading } from "./section-heading";

type AwardsListProps = {
  copy: SiteCopy["awards"];
};

export function AwardsList({ copy }: AwardsListProps) {
  return (
    <section id="awards" className="section-shell">
      <div className="flex flex-col gap-8">
        <SectionHeading
          icon={Trophy}
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {copy.featured.map((item) => (
            <article
              key={item.title}
              className="ui-card"
            >
              <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-medium">
                {item.title}
              </h3>
              <p className="meta-label meta-label-accent mt-3">
                {item.result}
              </p>
              <p className="body-copy mt-3">
                {item.note}
              </p>
            </article>
          ))}
        </div>
        {copy.secondary.length > 0 ? (
          <>
            <div className="hidden ui-card-quiet md:block">
              <p className="meta-label meta-label-accent">
                {copy.secondaryLabel}
              </p>
              <div className="mt-4 grid gap-3">
                {copy.secondary.map((item) => (
                  <p
                    key={item}
                    className="body-copy"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <details className="ui-card-quiet md:hidden">
              <summary className="meta-label meta-label-accent cursor-pointer list-none">
                {copy.secondaryLabel}
              </summary>
              <div className="mt-4 grid gap-3">
                {copy.secondary.map((item) => (
                  <p
                    key={item}
                    className="body-copy"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </details>
          </>
        ) : null}
      </div>
    </section>
  );
}
