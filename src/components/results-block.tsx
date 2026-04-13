import { BarChart3, TrendingUp } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type ResultsBlockProps = {
  copy: SiteCopy["flagshipProject"]["results"];
};

export function ResultsBlock({ copy }: ResultsBlockProps) {
  return (
    <div className="grid gap-6">
      <div className="surface rounded-[2rem] px-5 py-6 md:px-6">
        <div className="flex items-center gap-3">
          <TrendingUp size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[1.6rem] bg-[var(--color-surface-elevated)] px-4 py-5"
            >
              <div className="stat-value text-[var(--color-accent)]">{metric.value}</div>
              {metric.suffix ? (
                <div className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  {metric.suffix}
                </div>
              ) : null}
              <div className="mt-4 text-sm text-[var(--color-text-soft)]">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {copy.items.map((item) => (
          <div
            key={item.action}
            className="surface-elevated rounded-[1.8rem] px-5 py-5 md:px-6"
          >
            <div className="flex items-center gap-3">
              <BarChart3 size={18} className="text-[var(--color-accent)]" />
              <h4 className="font-heading-cjk text-lg font-medium">{item.action}</h4>
            </div>
            <p className="mt-3 text-pretty text-sm leading-7 text-[var(--color-text-secondary)]">
              {item.outcome}
            </p>
            <div className="mt-4 rounded-[1.2rem] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
              {item.metric}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
