import { Target } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type OKRBlockProps = {
  copy: SiteCopy["flagshipProject"]["okr"];
};

export function OKRBlock({ copy }: OKRBlockProps) {
  return (
    <div className="surface rounded-[2rem] px-5 py-6 md:px-6">
      <div className="flex items-center gap-3">
        <Target size={18} className="text-[var(--color-accent)]" />
        <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {copy.items.map((item) => (
          <div
            key={item.code}
            className="rounded-[1.7rem] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-5 py-5"
          >
            <div className="flex items-center gap-3">
              <span className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {item.code}
              </span>
              <h4 className="font-heading-cjk text-lg font-medium">{item.title}</h4>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
              {item.objective}
            </p>
            <div className="mt-4 grid gap-3">
              {item.keyResults.map((result) => (
                <div
                  key={result}
                  className="rounded-[1.2rem] bg-[var(--color-surface)] px-4 py-3 text-sm leading-7 text-[var(--color-text-secondary)]"
                >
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
