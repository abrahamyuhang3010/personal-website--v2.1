import { ArrowUpRight, FileText } from "lucide-react";

import type { ResumeCardData } from "@/data/site";

type ResumeCardProps = {
  card: ResumeCardData;
};

export function ResumeCard({ card }: ResumeCardProps) {
  const downloadable =
    card.href.endsWith(".txt") || card.href.endsWith(".pdf");

  return (
    <a
      href={card.href}
      download={downloadable}
      className="ui-card group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-2 sm:space-y-3">
          <div className="inline-flex items-center gap-3">
            <FileText size={18} className="text-[var(--color-accent)]" />
            <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-medium">
              {card.title}
            </h3>
          </div>
          <p className="body-copy-soft">{card.meta}</p>
        </div>
        <ArrowUpRight
          size={18}
          className="text-[var(--color-text-soft)] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-[-0.125rem] group-hover:text-[var(--color-accent)]"
        />
      </div>
      <p className="body-copy mt-4 hidden max-w-[58ch] text-pretty sm:block">
        {card.description}
      </p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4 sm:mt-6 sm:border-t-0 sm:pt-0">
        <span className="meta-label sm:hidden">
          {card.meta}
        </span>
        <span className="pill sm:mt-0">
          {card.cta}
        </span>
      </div>
    </a>
  );
}
