import { Languages } from "lucide-react";

import type { Locale } from "@/data/site";

type LanguageToggleProps = {
  locale: Locale;
  onChange: (locale: Locale) => void;
  compact?: boolean;
};

export function LanguageToggle({
  locale,
  onChange,
  compact = false,
}: LanguageToggleProps) {
  return (
    <div
      className={`inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] ${
        compact ? "p-0.5" : "p-1"
      }`}
      role="group"
      aria-label="Language switcher"
    >
      <span
        className={`inline-flex items-center text-[var(--color-text-soft)] ${
          compact ? "px-2.5" : "px-3"
        }`}
      >
        <Languages size={compact ? 14 : 16} />
      </span>
      {[
        { value: "zh" as const, label: "中文" },
        { value: "en" as const, label: "EN" },
      ].map(({ value, label }) => {
        const active = locale === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            className={`inline-flex items-center rounded-full ${
              compact ? "min-h-9 px-2.5 py-1.5 text-xs" : "min-h-11 px-3 py-2 text-sm"
            } ${
              active
                ? "bg-[var(--color-accent)] text-[#11251b]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
            }`}
            aria-pressed={active}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
