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
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)]"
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
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 font-label text-sm font-medium text-[#10251b]"
              >
                <Download size={16} />
                {copy.resume.cards[0].cta}
              </a>
              <a
                href={`mailto:${copy.meta.email}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-secondary)]"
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
      className={`rounded-2xl px-4 py-3 text-left text-sm ${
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
