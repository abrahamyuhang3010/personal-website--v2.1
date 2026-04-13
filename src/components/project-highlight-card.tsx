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
      className={`surface-elevated rounded-[2rem] px-5 py-6 md:px-6 ${
        isFeatured ? "md:col-span-2" : ""
      }`}
    >
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill">{item.label}</span>
              <span className="font-label text-xs uppercase tracking-[0.16em] text-[var(--color-text-soft)]">
                {item.period}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-semibold text-balance">
                {item.title}
              </h3>
              <p className="text-pretty text-sm leading-7 text-[var(--color-text-secondary)]">
                {item.description}
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="rounded-[1.4rem] bg-[var(--color-surface)] px-4 py-4">
              <div className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                <Building2 size={14} />
                {labels.background}
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                {item.background}
              </p>
            </div>
            <div className="rounded-[1.4rem] bg-[var(--color-surface)] px-4 py-4">
              <div className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                <BriefcaseBusiness size={14} />
                {labels.role}
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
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
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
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
    <div className="rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4">
      <div className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
        <Sparkles size={14} />
        {title}
      </div>
      <div className="mt-3 grid gap-3">
        {items.map((item) => (
          <p key={item} className="text-sm leading-7 text-[var(--color-text-secondary)]">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
