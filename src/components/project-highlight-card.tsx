import { ArrowUpRight, Building2, BriefcaseBusiness, Sparkles } from "lucide-react";

import type { ProjectHighlightData } from "@/data/site";

type ProjectHighlightCardProps = {
  item: ProjectHighlightData;
  onNavigate: (id: string) => void;
  labels: {
    background: string;
    role: string;
    actions: string;
    outcomes: string;
  };
};

export function ProjectHighlightCard({
  item,
  onNavigate,
  labels,
}: ProjectHighlightCardProps) {
  const isFeatured = "featured" in item && Boolean(item.featured);
  const ctaHref = "href" in item ? item.href : undefined;
  const ctaLabel = "ctaLabel" in item ? item.ctaLabel : undefined;

  return (
    <article
      className={`ui-card ${
        isFeatured ? "md:col-span-2" : ""
      }`}
    >
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill">{item.label}</span>
              <span className="meta-label">
                {item.period}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-semibold text-balance">
                {item.title}
              </h3>
              <p className="body-copy text-pretty">
                {item.description}
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="ui-panel-muted">
              <div className="meta-label meta-label-accent">
                <Building2 size={14} />
                {labels.background}
              </div>
              <p className="body-copy mt-3">
                {item.background}
              </p>
            </div>
            <div className="ui-panel-muted">
              <div className="meta-label meta-label-accent">
                <BriefcaseBusiness size={14} />
                {labels.role}
              </div>
              <p className="body-copy mt-3">
                {item.role}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="grid gap-4 lg:grid-cols-2">
            <ListBlock title={labels.actions} items={item.actions} />
            <ListBlock title={labels.outcomes} items={item.outcomes} />
          </div>

          <div className="flex flex-wrap gap-2">
            {item.metrics.map((metric) => (
              <span key={metric} className="pill">
                {metric}
              </span>
            ))}
          </div>

          {ctaHref && ctaLabel ? (
            <div>
              <button
                type="button"
                onClick={() => onNavigate(ctaHref.replace("#", ""))}
                className="ui-button ui-button-secondary ui-button-compact"
              >
                <ArrowUpRight size={16} />
                {ctaLabel}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function ListBlock({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <div className="ui-panel">
      <div className="meta-label meta-label-accent">
        <Sparkles size={14} />
        {title}
      </div>
      <div className="mt-3 grid gap-3">
        {items.map((item) => (
          <p key={item} className="body-copy">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
