import type { ReactNode } from "react";
import { Download, Flag, Mail } from "lucide-react";

import type { SiteCopy } from "@/data/site";

type FloatingActionBarProps = {
  copy: SiteCopy;
  onNavigate: (id: string) => void;
};

export function FloatingActionBar({
  copy,
  onNavigate,
}: FloatingActionBarProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-5 lg:hidden">
      <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 shadow-[var(--shadow-soft)]">
        <ActionButton
          icon={<Flag size={16} />}
          label={copy.floatingActions.project}
          onClick={() => onNavigate("selected-projects")}
        />
        <a
          href="/files/yuhang-resume.pdf"
          download
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
        >
          <Download size={16} />
          {copy.floatingActions.resume}
        </a>
        <ActionButton
          icon={<Mail size={16} />}
          label={copy.floatingActions.contact}
          onClick={() => onNavigate("contact")}
        />
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)]"
    >
      {icon}
      {label}
    </button>
  );
}
