import { Layers3 } from "lucide-react";

import type { Ownership, SiteCopy } from "@/data/site";

type ProductMapBlockProps = {
  copy: SiteCopy["flagshipProject"]["productMap"];
};

const statusCardStyles: Record<Ownership, string> = {
  owned:
    "border-[var(--color-border-strong)] bg-[var(--color-accent-panel)] shadow-[0_18px_44px_-34px_color-mix(in_oklab,var(--color-accent)_22%,transparent)]",
  deep: "border-[color-mix(in_oklab,var(--color-border)_92%,transparent)] bg-[var(--color-surface)]",
  collab:
    "border-[color-mix(in_oklab,var(--color-border)_82%,transparent)] bg-[color-mix(in_oklab,var(--color-surface-elevated)_92%,transparent)]",
};

const statusPillStyles: Record<Ownership, string> = {
  owned:
    "border-[var(--color-border-strong)] bg-[var(--color-accent-panel)] text-[var(--color-text)]",
  deep:
    "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]",
  collab:
    "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-soft)]",
};

const statusDotStyles: Record<Ownership, string> = {
  owned: "bg-[var(--color-accent)]",
  deep: "bg-[color-mix(in_oklab,var(--color-accent)_54%,var(--color-surface-elevated))]",
  collab: "bg-[color-mix(in_oklab,var(--color-text-soft)_68%,var(--color-surface-elevated))]",
};

const statusTitleStyles: Record<Ownership, string> = {
  owned: "text-[var(--color-text)]",
  deep: "text-[var(--color-text)]",
  collab: "text-[var(--color-text-secondary)]",
};

const statusDescriptionStyles: Record<Ownership, string> = {
  owned: "text-[var(--color-text-secondary)]",
  deep: "text-[var(--color-text-secondary)]",
  collab: "text-[var(--color-text-soft)]",
};

export function ProductMapBlock({ copy }: ProductMapBlockProps) {
  const statusLabels = Object.fromEntries(
    copy.legend.map((item) => [item.status, item.label])
  ) as Record<Ownership, string>;

  return (
    <div className="ui-card-quiet min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Layers3 size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {copy.legend.map((item) => (
            <span key={item.label} className={`pill ${statusPillStyles[item.status]}`}>
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid min-w-0 gap-5 xl:grid-cols-2">
        {copy.groups.map((group) => (
          <section
            key={group.title}
            className="ui-panel-muted min-w-0"
          >
            <h4 className="font-heading-cjk text-lg font-medium">{group.title}</h4>
            <div className="mt-4 grid gap-2.5">
              {group.items.map((item) => (
                <article
                  key={item.name}
                  className={`rounded-[var(--radius-lg)] border px-4 py-4 ${statusCardStyles[item.status]}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${statusDotStyles[item.status]}`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h5
                          className={`font-heading-cjk text-base font-medium ${statusTitleStyles[item.status]}`}
                        >
                          {item.name}
                        </h5>
                        <span
                          className={`rounded-full border px-2.5 py-1 font-label text-[length:var(--text-label)] uppercase tracking-[0.14em] ${statusPillStyles[item.status]}`}
                        >
                          {statusLabels[item.status]}
                        </span>
                      </div>
                      <p
                        className={`mt-2 max-w-[34ch] text-[length:var(--text-small)] leading-[1.65] ${statusDescriptionStyles[item.status]}`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
