"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  ChevronUp,
  FolderOpen,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import type { Locale, SiteCopy } from "@/data/site";

import { ArchitectureBlock } from "./architecture-block";
import { OKRBlock } from "./okr-block";
import { ProductMapBlock } from "./product-map-block";
import { ResultsBlock } from "./results-block";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type SelectedProjectsSectionProps = {
  copy: SiteCopy["projectHighlights"];
  flagshipCopy: SiteCopy["flagshipProject"];
  locale: Locale;
};

const detailLabels = {
  zh: {
    users: "主要用户",
    problem: "核心问题",
    value: "产品价值",
  },
  en: {
    users: "Primary users",
    problem: "Core problem",
    value: "Product value",
  },
} as const;

export function SelectedProjectsSection({
  copy,
  flagshipCopy,
  locale,
}: SelectedProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const syncCompactViewport = () => setIsCompactViewport(mediaQuery.matches);

    syncCompactViewport();
    if ("addEventListener" in mediaQuery) {
      mediaQuery.addEventListener("change", syncCompactViewport);
      return () =>
        mediaQuery.removeEventListener("change", syncCompactViewport);
    }

    mediaQuery.addListener(syncCompactViewport);
    return () => mediaQuery.removeListener(syncCompactViewport);
  }, []);

  function scrollToAnchor(id: string) {
    const target = document.getElementById(id);
    if (!target) return;

    const topOffset = window.innerWidth >= 1024 ? 32 : 92;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - topOffset;

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: scrollBehavior,
    });
  }

  function handleCollapse(id: string) {
    setExpandedId(null);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToAnchor(id);
      });
    });
  }

  return (
    <section id="selected-projects" className="section-shell pt-6 lg:pt-10">
      <Reveal className="flex flex-col gap-10 lg:gap-12">
        <SectionHeading
          icon={FolderOpen}
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="flex flex-col gap-5">
          {copy.items.map((item, index) => {
            const isFeatured = index === 0;
            const isExpanded = expandedId === item.anchorId;

            return (
              <motion.article
                key={item.anchorId}
                id={item.anchorId}
                layout={!prefersReducedMotion && !isCompactViewport}
                className={`section-shell min-w-0 rounded-[var(--radius-2xl)] px-5 py-6 md:px-6 md:py-7 ${
                  isFeatured
                    ? "accent-panel border border-[var(--color-border-strong)]"
                    : "ui-card"
                }`}
              >
                <div className="grid gap-5 sm:gap-6 xl:grid-cols-[0.92fr_1.08fr]">
                  <div className="flex min-w-0 flex-col gap-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="pill">{item.label}</span>
                        <span className="meta-label">
                          {item.period}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-semibold text-balance">
                          {item.title}
                        </h3>
                        <p className="body-copy max-w-[62ch] text-pretty">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-3">
                      <InfoBlock
                        icon={Building2}
                        title={locale === "zh" ? "项目背景" : "Background"}
                        value={item.background}
                      />
                      <InfoBlock
                        icon={BriefcaseBusiness}
                        title={locale === "zh" ? "我的职责" : "Role"}
                        value={item.role}
                      />
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col gap-5">
                    <div className="grid gap-4 lg:grid-cols-2">
                      <ListBlock
                        title={locale === "zh" ? "关键动作" : "Key actions"}
                        items={item.actions}
                      />
                      <ListBlock
                        title={locale === "zh" ? "阶段结果" : "Outcomes"}
                        items={item.outcomes}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.metrics.map((metric) => (
                        <span key={metric} className="pill">
                          {metric}
                        </span>
                      ))}
                    </div>

                    {isFeatured ? (
                      <div>
                        {!isExpanded ? (
                          <button
                            type="button"
                            onClick={() => setExpandedId(item.anchorId)}
                            aria-expanded={isExpanded}
                            className="ui-button ui-button-secondary ui-button-compact w-full sm:w-auto"
                          >
                            <ChevronDown size={16} />
                            {("ctaLabel" in item && item.ctaLabel) ||
                              (locale === "zh" ? "查看完整案例" : "View full case")}
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isFeatured && isExpanded ? (
                    <motion.div
                      key={`${item.anchorId}-detail`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="min-w-0 overflow-hidden"
                    >
                      <div className="mt-8 border-t border-[var(--color-border)] pt-8">
                        <FlagshipProjectDetail
                          copy={flagshipCopy}
                          locale={locale}
                          collapseLabel={copy.collapseLabel}
                          onCollapse={() => handleCollapse(item.anchorId)}
                        />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

function FlagshipProjectDetail({
  copy,
  locale,
  collapseLabel,
  onCollapse,
}: {
  copy: SiteCopy["flagshipProject"];
  locale: Locale;
  collapseLabel: string;
  onCollapse: () => void;
}) {
  const labels = detailLabels[locale];

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="grid gap-6 sm:gap-7 xl:grid-cols-[1.04fr_0.96fr]">
        <div className="min-w-0 space-y-4">
          <span className="eyebrow">{copy.overview.label}</span>
          <p className="max-w-[38ch] text-pretty font-heading-cjk text-[clamp(1.08rem,1.35vw,1.28rem)] font-medium leading-[1.85] text-[var(--color-text-secondary)]">
            {copy.overview.oneLiner}
          </p>
          <div className="flex flex-wrap gap-2">
            {copy.overview.tags.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid min-w-0 gap-4">
          <DetailFact
            icon={Users}
            title={labels.users}
            value={copy.overview.users}
          />
          <DetailFact
            icon={ShieldAlert}
            title={labels.problem}
            value={copy.overview.problem}
          />
          <DetailFact
            icon={Sparkles}
            title={labels.value}
            value={copy.overview.value}
          />
        </div>
      </div>

      <ArchitectureBlock copy={copy.architecture} />
      <ProductMapBlock copy={copy.productMap} />
      <ResultsBlock copy={copy.results} />
      <OKRBlock copy={copy.okr} />

      <div className="flex justify-start">
        <button
          type="button"
          onClick={onCollapse}
          className="ui-button ui-button-secondary ui-button-compact w-full sm:w-auto"
        >
          <ChevronUp size={16} />
          {collapseLabel}
        </button>
      </div>
    </div>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  value,
}: {
  icon: typeof Building2;
  title: string;
  value: string;
}) {
  return (
    <div className="ui-panel-muted min-w-0">
      <div className="meta-label meta-label-accent">
        <Icon size={14} />
        {title}
      </div>
      <p className="body-copy mt-3">
        {value}
      </p>
    </div>
  );
}

function ListBlock({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <div className="ui-panel min-w-0">
      <div className="meta-label meta-label-accent">
        <Sparkles size={14} />
        {title}
      </div>
      <div className="mt-3 grid gap-3">
        {items.map((item) => (
          <p key={item} className="body-copy">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

function DetailFact({
  icon: Icon,
  title,
  value,
}: {
  icon: typeof Users;
  title: string;
  value: string;
}) {
  return (
    <div className="ui-card min-w-0">
      <div className="meta-label meta-label-accent">
        <Icon size={14} />
        {title}
      </div>
      <p className="body-copy mt-3">
        {value}
      </p>
    </div>
  );
}
