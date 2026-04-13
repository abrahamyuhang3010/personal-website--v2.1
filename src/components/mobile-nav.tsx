"use client";

import { Download, Menu, X } from "lucide-react";
import { useState } from "react";

import type { Locale, NavigationItem, SiteCopy, Theme } from "@/data/site";

import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";

type MobileNavProps = {
  copy: SiteCopy;
  activeSection: string;
  locale: Locale;
  theme: Theme;
  onChangeLocale: (locale: Locale) => void;
  onChangeTheme: (theme: Theme) => void;
  onNavigate: (id: string) => void;
};

export function MobileNav({
  copy,
  activeSection,
  locale,
  theme,
  onChangeLocale,
  onChangeTheme,
  onNavigate,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 md:px-8">
        <div className="flex min-w-0 flex-col">
          <span className="font-heading-cjk text-xl font-semibold tracking-[-0.04em]">
            {copy.meta.name}
          </span>
          <span className="truncate text-xs uppercase tracking-[0.14em] text-[var(--color-text-soft)]">
            {copy.meta.positioning}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ui-button ui-button-secondary ui-icon-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-5 md:px-8">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <ThemeToggle theme={theme} onChange={onChangeTheme} />
              <LanguageToggle locale={locale} onChange={onChangeLocale} />
            </div>

            <nav className="grid gap-2">
              {copy.navigation.map((item) => (
                <MobileLink
                  key={item.id}
                  item={item}
                  active={activeSection === item.id}
                  onClick={() => {
                    setOpen(false);
                    onNavigate(item.id);
                  }}
                />
              ))}
            </nav>

            <div className="flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-4">
              <a
                href="/files/yuhang-resume.pdf"
                download
                className="ui-button ui-button-primary ui-button-compact"
              >
                <Download size={16} />
                {copy.resume.cards[0].cta}
              </a>
              <a
                href={`mailto:${copy.meta.email}`}
                className="ui-button ui-button-secondary ui-button-compact"
              >
                {copy.meta.email}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MobileLink({
  item,
  active,
  onClick,
}: {
  item: NavigationItem;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[var(--radius-lg)] px-4 py-3 text-left text-[length:var(--text-small)] ${
        active
          ? "bg-[var(--color-accent-panel)] text-[var(--color-text)]"
          : "bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {item.label}
    </button>
  );
}
