import { ArrowUpRight, Briefcase, FolderOpen } from "lucide-react";

import type { ExperienceItemData } from "@/data/site";

import { ExperienceMediaStrip } from "./experience-media-strip";

type ExperienceItemProps = {
  item: ExperienceItemData;
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  return (
    <article className="ui-card">
      <div className="grid gap-5 sm:gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="space-y-2">
            <p className="meta-label meta-label-accent">
              {item.period}
            </p>
            <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-semibold text-balance">
              {item.company}
            </h3>
            <p className="inline-flex items-center gap-2 text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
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

        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-col gap-3">
            <p className="meta-label">
              <FolderOpen size={14} />
              Projects
            </p>
            <div className="grid gap-2">
              {item.projects.map((project) => (
                <div
                  key={project}
                  className="ui-panel"
                >
                  <p className="text-pretty text-[length:var(--text-small)] text-[var(--color-text-secondary)]">
                    {project}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="body-copy text-pretty">{item.summary}</p>

          <div className="grid gap-3">
            {item.results.map((result) => (
              <div
                key={result}
                className="ui-panel-muted flex items-start gap-3 text-[length:var(--text-small)] text-[var(--color-text-secondary)]"
              >
                <ArrowUpRight size={16} className="mt-1 shrink-0 text-[var(--color-accent)]" />
                <p className="text-pretty leading-7">{result}</p>
              </div>
            ))}
          </div>

          <ExperienceMediaStrip
            label={item.mediaLabel}
            images={item.media}
          />
        </div>
      </div>
    </article>
  );
}
