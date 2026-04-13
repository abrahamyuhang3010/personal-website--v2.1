import type { Locale, NavigationItem, SiteCopy, Theme } from "@/data/site";

import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";

type LeftRailProps = {
  copy: SiteCopy;
  activeSection: string;
  locale: Locale;
  theme: Theme;
  onChangeLocale: (locale: Locale) => void;
  onChangeTheme: (theme: Theme) => void;
  onNavigate: (id: string) => void;
};

export function LeftRail({
  copy,
  activeSection,
  locale,
  theme,
  onChangeLocale,
  onChangeTheme,
  onNavigate,
}: LeftRailProps) {
  const targetRole =
    locale === "zh"
      ? "求职方向：AI 产品经理 / 产品经理"
      : "Target roles: AI Product Manager / Product Manager";

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-0 flex h-screen flex-col gap-6 py-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">Personal Anchor</span>
            <div className="space-y-3">
              <div className="space-y-2">
                <h1 className="font-heading-cjk text-5xl font-semibold tracking-[-0.05em]">
                  {copy.meta.name}
                </h1>
                <p className="font-heading-latin text-lg text-[var(--color-text-secondary)]">
                  {copy.meta.positioning}
                </p>
                <p className="max-w-[32ch] text-pretty text-[var(--color-text-secondary)]">
                  {copy.meta.oneLiner}
                </p>
              </div>
              <p className="max-w-[34ch] text-sm leading-6 text-[var(--color-text-soft)]">
                {targetRole}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <ThemeToggle
              theme={theme}
              onChange={onChangeTheme}
              compact
            />
            <LanguageToggle
              locale={locale}
              onChange={onChangeLocale}
              compact
            />
          </div>

          <nav aria-label="Section navigation" className="flex flex-col gap-1.5">
            {copy.navigation.map((item) => (
              <NavigationButton
                key={item.id}
                item={item}
                active={activeSection === item.id}
                onNavigate={onNavigate}
              />
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}

function NavigationButton({
  item,
  active,
  onNavigate,
}: {
  item: NavigationItem;
  active: boolean;
  onNavigate: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(item.id)}
      className={`group inline-flex items-center gap-4 py-2 text-left ${
        active ? "text-[var(--color-text)]" : "text-[var(--color-text-soft)]"
      }`}
      aria-current={active ? "page" : undefined}
    >
      <span
        className={`h-px rounded-full transition-all ${
          active
            ? "w-12 bg-[var(--color-accent)]"
            : "w-6 bg-[var(--color-text-soft)] group-hover:w-10 group-hover:bg-[var(--color-text-secondary)]"
        }`}
      />
      <span className="font-label text-xs uppercase tracking-[0.18em]">
        {item.label}
      </span>
    </button>
  );
}
