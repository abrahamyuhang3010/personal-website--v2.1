import { Bot, BrainCircuit, Database, PenTool, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { SkillGroupData } from "@/data/site";

const icons: LucideIcon[] = [Target, BrainCircuit, Database, PenTool, Bot];

type SkillGroupProps = {
  group: SkillGroupData;
  index: number;
};

export function SkillGroup({ group, index }: SkillGroupProps) {
  const Icon = icons[index] ?? Target;

  return (
    <div className="rounded-[1.8rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-5">
      <div className="flex items-center gap-3">
        <Icon size={18} className="text-[var(--color-accent)]" />
        <h3 className="font-heading-cjk text-lg font-medium">{group.title}</h3>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <span key={item} className="pill">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
