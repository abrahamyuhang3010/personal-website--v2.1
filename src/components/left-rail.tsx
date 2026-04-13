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
      <div className="sticky top-0 h-screen py-10">
        <div className="flex h-full min-h-0 flex-col gap-6">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">Personal Anchor</span>
            <div className="space-y-3">
              <div className="space-y-2">
                <h1 className="font-heading-cjk text-[clamp(3.1rem,4.4vw,4.5rem)] font-semibold tracking-[-0.05em]">
                  {copy.meta.name}
                </h1>
                <p className="font-heading-latin text-[1.55rem] leading-none text-[var(--color-text-secondary)]">
                  {copy.meta.positioning}
                </p>
                <p className="body-copy max-w-[28ch] text-pretty">
                  {copy.meta.oneLiner}
                </p>
              </div>
              <p className="body-copy-soft max-w-[29ch]">
                {targetRole}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

          <div className="min-h-0 flex-1 overflow-y-auto pr-2 scrollbar-none">
            <nav aria-label="Section navigation" className="flex flex-col gap-0.5 pt-3">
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
      className={`group inline-flex min-h-10 items-center gap-3 py-1.5 text-left ${
        active ? "text-[var(--color-text)]" : "text-[var(--color-text-soft)]"
      }`}
      aria-current={active ? "page" : undefined}
    >
      <span
        className={`h-px rounded-full transition-all ${
          active
            ? "w-10 bg-[var(--color-accent)]"
            : "w-5 bg-[var(--color-text-soft)] group-hover:w-8 group-hover:bg-[var(--color-text-secondary)]"
        }`}
      />
      <span className="meta-label">
        {item.label}
      </span>
    </button>
  );
}
