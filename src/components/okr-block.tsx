import { Target } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type OKRBlockProps = {
  copy: SiteCopy["flagshipProject"]["okr"];
};

export function OKRBlock({ copy }: OKRBlockProps) {
  return (
    <div className="ui-card-quiet min-w-0">
      <div className="flex items-center gap-3">
        <Target size={18} className="text-[var(--color-accent)]" />
        <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
      </div>
      {"summary" in copy && copy.summary ? (
        <p className="body-copy-soft mt-3 max-w-[44ch]">
          {copy.summary}
        </p>
      ) : null}
      <div className="mt-6 grid min-w-0 gap-4 xl:grid-cols-3">
        {copy.items.map((item) => (
          <div
            key={item.code}
            className="min-w-0 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-5 py-5"
          >
            <div className="flex items-center gap-3">
              <span className="meta-label meta-label-accent">
                {item.code}
              </span>
              <h4 className="font-heading-cjk text-lg font-medium">{item.title}</h4>
            </div>
            <p className="body-copy mt-3">
              {item.objective}
            </p>
            <div className="mt-4 grid gap-2.5">
              {item.keyResults.map((result) => (
                <div
                  key={result}
                  className="flex items-start gap-2.5 rounded-[var(--radius-md)] bg-[var(--color-surface)] px-4 py-3 text-[length:var(--text-small)] leading-[1.65] text-[var(--color-text-secondary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  {result}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
