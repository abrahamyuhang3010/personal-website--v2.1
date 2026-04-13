import type { LucideIcon } from "lucide-react";

type SectionHeadingProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4">
      <span className="eyebrow">
        <Icon size={14} />
        {eyebrow}
      </span>
      <div className="max-w-[72ch] space-y-3">
        <h2 className="section-title font-heading-cjk font-semibold text-balance">
          {title}
        </h2>
        {description ? (
          <p className="max-w-[68ch] text-pretty text-[var(--color-text-secondary)]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
