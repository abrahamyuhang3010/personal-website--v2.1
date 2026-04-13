import { Layers3 } from "lucide-react";

import type { Ownership, SiteCopy } from "@/data/site";

type ProductMapBlockProps = {
  copy: SiteCopy["flagshipProject"]["productMap"];
};

const statusCardStyles: Record<Ownership, string> = {
  owned:
    "border-[var(--color-border-strong)] bg-[var(--color-accent-panel)]",
  deep: "border-[var(--color-border)] bg-[var(--color-surface)]",
  collab: "border-[var(--color-border)] bg-[var(--color-surface-elevated)]",
};

const statusPillStyles: Record<Ownership, string> = {
  owned:
    "border-[var(--color-border-strong)] bg-[var(--color-accent-panel)] text-[var(--color-text)]",
  deep:
    "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]",
  collab:
    "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-soft)]",
};

export function ProductMapBlock({ copy }: ProductMapBlockProps) {
  const statusLabels = Object.fromEntries(
    copy.legend.map((item) => [item.status, item.label])
  ) as Record<Ownership, string>;

  return (
    <div className="surface rounded-[2rem] px-5 py-6 md:px-6">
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

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        {copy.groups.map((group) => (
          <section
            key={group.title}
            className="rounded-[1.7rem] bg-[var(--color-surface-elevated)] px-4 py-4"
          >
            <h4 className="font-heading-cjk text-lg font-medium">{group.title}</h4>
            <div className="mt-4 grid gap-3">
              {group.items.map((item) => (
                <article
                  key={item.name}
                  className={`rounded-[1.4rem] border px-4 py-4 ${statusCardStyles[item.status]}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h5 className="font-heading-cjk text-base font-medium text-[var(--color-text)]">
                      {item.name}
                    </h5>
                    <span
                      className={`rounded-full border px-2.5 py-1 font-label text-[11px] uppercase tracking-[0.14em] ${statusPillStyles[item.status]}`}
                    >
                      {statusLabels[item.status]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
