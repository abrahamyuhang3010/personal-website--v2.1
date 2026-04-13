import { MoonStar, SunMedium } from "lucide-react";

import type { Theme } from "@/data/site";

type ThemeToggleProps = {
  theme: Theme;
  onChange: (theme: Theme) => void;
  compact?: boolean;
};

export function ThemeToggle({
  theme,
  onChange,
  compact = false,
}: ThemeToggleProps) {
  return (
    <div
      className="segmented-control"
      data-compact={compact}
      role="group"
      aria-label="Theme switcher"
    >
      {[
        { value: "dark" as const, label: "Dark", icon: MoonStar },
        { value: "light" as const, label: "Light", icon: SunMedium },
      ].map(({ value, label, icon: Icon }) => {
        const active = theme === value;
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
            <Icon size={compact ? 14 : 16} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
