import { BrainCircuit, FileStack } from "lucide-react";

import type { SiteCopy } from "@/data/site";

import { ArchitectureBlock } from "./architecture-block";
import { OKRBlock } from "./okr-block";
import { ProductMapBlock } from "./product-map-block";
import { ResultsBlock } from "./results-block";
import { SectionHeading } from "./section-heading";

type FlagshipProjectSectionProps = {
  copy: SiteCopy["flagshipProject"];
};

export function FlagshipProjectSection({
  copy,
}: FlagshipProjectSectionProps) {
  return (
    <section
      id="flagship-project"
      className="section-shell rounded-[2.5rem] border border-[var(--color-border)] accent-panel grid-noise px-5 py-8 md:px-7 md:py-10"
    >
      <div className="relative z-10 flex flex-col gap-8">
        <SectionHeading
          icon={BrainCircuit}
          eyebrow={copy.eyebrow}
          title={`${copy.title}｜${copy.subtitle}`}
          description={copy.description}
        />

        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-4">
            <p className="font-heading-cjk text-[length:var(--text-hero)] font-medium leading-[1.45] text-balance">
              {copy.overview.oneLiner}
            </p>
            <div className="flex flex-wrap gap-2">
              {copy.overview.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-elevated rounded-[2rem] px-5 py-6 md:px-6">
            <div className="grid gap-5">
              {[
                { title: "主要用户", value: copy.overview.users },
                { title: "核心问题", value: copy.overview.problem },
                { title: "产品价值", value: copy.overview.value },
              ].map((item) => (
                <div key={item.title} className="grid gap-2">
                  <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                    {item.title}
                  </p>
                  <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ArchitectureBlock copy={copy.architecture} />
        <ProductMapBlock copy={copy.productMap} />
        <ResultsBlock copy={copy.results} />
        <OKRBlock copy={copy.okr} />

        <div className="surface rounded-[2rem] px-5 py-6 md:px-6">
          <div className="flex items-center gap-3">
            <FileStack size={18} className="text-[var(--color-accent)]" />
            <h3 className="font-heading-cjk text-xl font-semibold">
              {copy.assets.label}
            </h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {copy.assets.items.map((item) => (
              <span key={item} className="pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
