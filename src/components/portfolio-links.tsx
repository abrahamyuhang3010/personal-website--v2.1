import { ArrowUpRight, FolderOpen } from "lucide-react";

import type { PortfolioItemData, SiteCopy } from "@/data/site";

type PortfolioLinksProps = {
  items: readonly PortfolioItemData[];
  platform: SiteCopy["portfolio"]["platform"];
  password: SiteCopy["portfolio"]["password"];
};

export function PortfolioLinks({
  items,
  platform,
  password,
}: PortfolioLinksProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <a
          key={item.title}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className="surface-elevated group rounded-[1.8rem] px-5 py-5 md:px-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <FolderOpen size={18} className="text-[var(--color-accent)]" />
                <h3 className="font-heading-cjk text-lg font-medium">{item.title}</h3>
              </div>
              {"context" in item && item.context ? (
                <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
                  {item.context}
                </p>
              ) : null}
            </div>
            <ArrowUpRight
              size={18}
              className="text-[var(--color-text-soft)] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-[-0.125rem] group-hover:text-[var(--color-accent)]"
            />
          </div>
          <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
            {item.description}
          </p>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-soft)]">
              {platform} · PWD {password}
            </p>
            <span className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {"actionLabel" in item && item.actionLabel ? item.actionLabel : "Open"}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
