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
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-30 hidden justify-center px-5 sm:flex lg:hidden">
      <div className="pointer-events-auto inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-[color-mix(in_oklab,var(--color-border)_84%,transparent)] bg-[color-mix(in_oklab,var(--color-surface)_92%,transparent)] px-2 py-2 shadow-[var(--shadow-soft)] backdrop-blur scrollbar-none sm:gap-2">
        <ActionButton
          icon={<Flag size={16} />}
          label={copy.floatingActions.project}
          onClick={() => onNavigate("selected-projects")}
        />
        <a
          href="/files/yuhang-resume.pdf"
          download
          className="ui-button ui-button-ghost ui-button-compact"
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
      className="ui-button ui-button-ghost ui-button-compact shrink-0"
    >
      {icon}
      {label}
    </button>
  );
}
