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
      className="segmented-control"
      data-compact={compact}
      role="group"
      aria-label="Language switcher"
    >
      <span className="segmented-icon">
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
            className="segmented-button"
            data-active={active}
            data-compact={compact}
            aria-pressed={active}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
