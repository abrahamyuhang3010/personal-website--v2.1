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
          className="ui-card group"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-2 sm:space-y-3">
              <div className="inline-flex items-center gap-3">
                <FolderOpen size={18} className="text-[var(--color-accent)]" />
                <h3 className="font-heading-cjk text-lg font-medium">{item.title}</h3>
              </div>
              {"context" in item && item.context ? (
                <p className="meta-label hidden sm:inline-flex">
                  {item.context}
                </p>
              ) : null}
            </div>
            <ArrowUpRight
              size={18}
              className="text-[var(--color-text-soft)] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-[-0.125rem] group-hover:text-[var(--color-accent)]"
            />
          </div>
          <p className="body-copy mt-4 hidden sm:block">
            {item.description}
          </p>
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4 sm:mt-6">
            <p className="meta-label">
              {platform} · PWD {password}
            </p>
            <span className="meta-label meta-label-accent">
              {"actionLabel" in item && item.actionLabel ? item.actionLabel : "Open"}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
