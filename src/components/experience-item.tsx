import { ArrowUpRight, Briefcase, FolderOpen } from "lucide-react";

import type { ExperienceItemData } from "@/data/site";

type ExperienceItemProps = {
  item: ExperienceItemData;
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  return (
    <article className="surface-elevated rounded-[2rem] px-5 py-6 md:px-6 md:py-7">
      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {item.period}
            </p>
            <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-semibold text-balance">
              {item.company}
            </h3>
            <p className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <Briefcase size={16} />
              {item.role}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <p className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
              <FolderOpen size={14} />
              Projects
            </p>
            <div className="grid gap-2">
              {item.projects.map((project) => (
                <div
                  key={project}
                  className="rounded-[1.4rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
                >
                  <p className="text-pretty text-sm text-[var(--color-text-secondary)]">
                    {project}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-pretty text-[var(--color-text-secondary)]">{item.summary}</p>

          <div className="grid gap-3">
            {item.results.map((result) => (
              <div
                key={result}
                className="flex items-start gap-3 rounded-[1.2rem] bg-[var(--color-surface)] px-4 py-4 text-sm text-[var(--color-text-secondary)]"
              >
                <ArrowUpRight size={16} className="mt-1 shrink-0 text-[var(--color-accent)]" />
                <p className="text-pretty leading-7">{result}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
