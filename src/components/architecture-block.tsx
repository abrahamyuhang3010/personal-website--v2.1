import { ArrowRight, Layers3, Network } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type ArchitectureBlockProps = {
  copy: SiteCopy["flagshipProject"]["architecture"];
};

export function ArchitectureBlock({ copy }: ArchitectureBlockProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
      <div className="surface rounded-[2rem] px-5 py-6 md:px-6">
        <div className="flex items-center gap-3">
          <Network size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.flowTitle}</h3>
        </div>
        <div className="mt-5 grid gap-3">
          {copy.flow.map((step, index) => (
            <div
              key={step}
              className="grid grid-cols-[auto_1fr] gap-3 rounded-[1.4rem] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-4"
            >
              <div className="stat-value text-[1.15rem] text-[var(--color-accent)]">
                {index + 1}
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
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

      <div className="surface-elevated rounded-[2rem] px-5 py-6 md:px-6">
        <div className="flex items-center gap-3">
          <Layers3 size={18} className="text-[var(--color-accent)]" />
          <h3 className="font-heading-cjk text-xl font-semibold">{copy.label}</h3>
        </div>
        <div className="mt-5 grid gap-4">
          {copy.layers.map((layer, index) => (
            <div
              key={layer.title}
              className="rounded-[1.4rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4"
            >
              <div className="flex items-center gap-3">
                <span className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  L{index + 1}
                </span>
                <h4 className="font-heading-cjk text-lg font-medium">{layer.title}</h4>
              </div>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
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
