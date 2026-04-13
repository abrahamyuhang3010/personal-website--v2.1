import { ArrowRight, Layers3, Network } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type ArchitectureBlockProps = {
  copy: SiteCopy["flagshipProject"]["architecture"];
};

export function ArchitectureBlock({ copy }: ArchitectureBlockProps) {
  return (
    <div className="grid min-w-0 gap-6 xl:grid-cols-[1.1fr_1fr]">
      <div className="ui-card-quiet min-w-0">
        <div className="flex items-center gap-3">
          <Network size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.flowTitle}</h3>
        </div>
        <div className="mt-5 grid gap-3">
          {copy.flow.map((step, index) => (
            <div
              key={step}
              className="ui-panel-muted grid grid-cols-[auto_1fr] gap-3"
            >
              <div className="stat-value text-[1.15rem] text-[var(--color-accent)]">
                {index + 1}
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="body-copy">
                  {step}
                </p>
                {index < copy.flow.length - 1 ? (
                  <ArrowRight
                    size={16}
                    className="hidden shrink-0 text-[var(--color-text-soft)] md:block"
                  />
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ui-card min-w-0">
        <div className="flex items-center gap-3">
          <Layers3 size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
        </div>
        <div className="mt-5 grid gap-4">
          {copy.layers.map((layer, index) => (
            <div
              key={layer.title}
              className="ui-panel"
            >
              <div className="flex items-center gap-3">
                <span className="meta-label meta-label-accent">
                  L{index + 1}
                </span>
                <h4 className="font-heading-cjk text-lg font-medium">{layer.title}</h4>
              </div>
              <p className="body-copy mt-2">
                {layer.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {copy.capabilities.map((capability) => (
            <span key={capability} className="pill">
              {capability}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
