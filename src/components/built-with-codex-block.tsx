import { Bot } from "lucide-react";

import type { SiteCopy } from "@/data/site";

import { SectionHeading } from "./section-heading";

type BuiltWithCodexBlockProps = {
  copy: SiteCopy["codex"];
};

export function BuiltWithCodexBlock({
  copy,
}: BuiltWithCodexBlockProps) {
  return (
    <section id="built-with-codex" className="section-shell">
      <div className="flex flex-col gap-8">
        <SectionHeading
          icon={Bot}
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {copy.steps.map((step, index) => (
            <article
              key={step.title}
              className="surface-elevated rounded-[1.8rem] px-5 py-5 md:px-6"
            >
              <div className="flex items-center gap-3">
                <span className="stat-value text-[1.2rem] text-[var(--color-accent)]">
                  0{index + 1}
                </span>
                <h3 className="font-heading-cjk text-lg font-medium">{step.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
