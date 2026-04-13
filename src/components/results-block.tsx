import { BarChart3, TrendingUp } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type ResultsBlockProps = {
  copy: SiteCopy["flagshipProject"]["results"];
};

export function ResultsBlock({ copy }: ResultsBlockProps) {
  return (
    <div className="grid min-w-0 gap-6">
      <div className="ui-card-quiet min-w-0">
        <div className="flex items-center gap-3">
          <TrendingUp size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[var(--radius-lg)] bg-[var(--color-surface-elevated)] px-4 py-5"
            >
              <div className="stat-value text-[var(--color-accent)]">{metric.value}</div>
              {metric.suffix ? (
                <div className="mt-1 text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
                  {metric.suffix}
                </div>
              ) : null}
              <div className="mt-4 text-[length:var(--text-small)] leading-6 text-[var(--color-text-soft)]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        {copy.items.map((item) => (
          <div
            key={item.action}
            className="ui-card min-w-0"
          >
            <div className="flex items-center gap-3">
              <BarChart3 size={18} className="text-[var(--color-accent)]" />
              <h4 className="font-heading-cjk text-lg font-medium text-[var(--color-text)]">
                {item.action}
              </h4>
            </div>
            <p className="body-copy mt-3 max-w-[38ch] text-pretty">
              {item.outcome}
            </p>
            <div className="pill mt-4 max-w-full">
              {item.metric}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
