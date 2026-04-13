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
      <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-2 shadow-[var(--shadow-soft)]">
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
      className="ui-button ui-button-ghost ui-button-compact"
    >
      {icon}
      {label}
    </button>
  );
}
