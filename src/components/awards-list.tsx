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
              className="surface-elevated rounded-[1.8rem] px-5 py-5"
            >
              <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-medium">
                {item.title}
              </h3>
              <p className="mt-3 font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {item.result}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                {item.note}
              </p>
            </article>
          ))}
        </div>
        {copy.secondary.length > 0 ? (
          <div className="surface rounded-[1.8rem] px-5 py-5">
            <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {copy.secondaryLabel}
            </p>
            <div className="mt-4 grid gap-3">
              {copy.secondary.map((item) => (
                <p
                  key={item}
                  className="text-sm leading-7 text-[var(--color-text-secondary)]"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
