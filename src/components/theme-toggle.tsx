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
      className={`inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] ${
        compact ? "p-0.5" : "p-1"
      }`}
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
            className={`inline-flex items-center rounded-full ${
              compact ? "min-h-9 gap-1.5 px-2.5 py-1.5 text-xs" : "min-h-11 gap-2 px-3 py-2 text-sm"
            } ${
              active
                ? "bg-[var(--color-accent)] text-[#11251b]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
            }`}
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
