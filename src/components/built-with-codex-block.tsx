import { Bot } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type BuiltWithCodexBlockProps = {
  copy: SiteCopy["codex"];
};

export function BuiltWithCodexBlock({
  copy,
}: BuiltWithCodexBlockProps) {
  return (
    <section id="built-with-codex" className="section-shell">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <span className="eyebrow">
            <Bot size={14} />
            {copy.eyebrow}
          </span>
          <div className="max-w-[72ch] space-y-3">
            <h2 className="section-title font-heading-cjk font-semibold text-balance">
              {copy.title}
            </h2>
            <p className="body-copy hidden max-w-[60ch] text-pretty sm:block">
              {copy.description}
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {copy.steps.map((step, index) => (
            <article
              key={step.title}
              className="ui-card"
            >
              <div className="flex items-center gap-3">
                <span className="stat-value text-[1.2rem] text-[var(--color-accent)]">
                  0{index + 1}
                </span>
                <h3 className="font-heading-cjk text-lg font-medium">{step.title}</h3>
              </div>
              <p className="body-copy mt-3 sm:mt-4">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
