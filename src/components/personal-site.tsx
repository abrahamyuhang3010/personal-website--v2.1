"use client";

import {
  Bot,
  BrainCircuit,
  Briefcase,
  Download,
  FileText,
  FolderOpen,
  GraduationCap,
  Mail,
  Sparkles,
} from "lucide-react";
import { startTransition, useEffect, useState } from "react";

import {
  sectionIds,
  siteContent,
  type Locale,
  type SectionId,
  type Theme,
} from "@/data/site";

import { AboutSection } from "./about-section";
import { AwardsList } from "./awards-list";
import { BuiltWithCodexBlock } from "./built-with-codex-block";
import { ContactForm } from "./contact-form";
import { ExperienceItem } from "./experience-item";
import { FloatingActionBar } from "./floating-action-bar";
import { LeftRail } from "./left-rail";
import { MobileNav } from "./mobile-nav";
import { Reveal } from "./reveal";
import { ResumeCard } from "./resume-card";
import { PortfolioLinks } from "./portfolio-links";
import { SelectedProjectsSection } from "./selected-projects-section";
import { SectionHeading } from "./section-heading";
import { SkillGroup } from "./skill-group";

const heroTagIcons = [BrainCircuit, Sparkles, Bot];

export function PersonalSite() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [locale, setLocale] = useState<Locale>("zh");
  const [hydrated, setHydrated] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const effectiveTheme = hydrated ? theme : "dark";
  const effectiveLocale = hydrated ? locale : "zh";
  const copy = siteContent[effectiveLocale];

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("yuhang-theme");
    const storedLocale = window.localStorage.getItem("yuhang-locale");

    window.requestAnimationFrame(() => {
      startTransition(() => {
        if (storedTheme === "light" || storedTheme === "dark") {
          setTheme(storedTheme);
        }
        if (storedLocale === "zh" || storedLocale === "en") {
          setLocale(storedLocale);
        }
        setHydrated(true);
      });
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = effectiveTheme;
    window.localStorage.setItem("yuhang-theme", effectiveTheme);
  }, [effectiveTheme]);

  useEffect(() => {
    document.documentElement.lang = effectiveLocale === "zh" ? "zh-CN" : "en";
    window.localStorage.setItem("yuhang-locale", effectiveLocale);
  }, [effectiveLocale]);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    let frameId = 0;

    const updateActiveSection = () => {
      const atPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8;

      if (atPageBottom) {
        setActiveSection((current) => {
          const nextActive = sections[sections.length - 1].id as SectionId;
          return current === nextActive ? current : nextActive;
        });
        return;
      }

      const anchorY = window.innerWidth >= 1024 ? Math.min(window.innerHeight * 0.28, 220) : 118;
      const sectionAtAnchor = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= anchorY && rect.bottom >= anchorY;
      });

      const nextActive = sectionAtAnchor
        ? (sectionAtAnchor.id as SectionId)
        : ((sections
            .filter((section) => section.getBoundingClientRect().top <= anchorY)
            .at(-1)?.id ?? sections[0].id) as SectionId);

      setActiveSection((current) =>
        current === nextActive ? current : nextActive
      );
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [effectiveLocale]);

  function handleNavigate(id: string) {
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const topOffset = window.innerWidth >= 1024 ? 32 : 92;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - topOffset;

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <MobileNav
        copy={copy}
        activeSection={activeSection}
        locale={effectiveLocale}
        theme={effectiveTheme}
        onChangeLocale={(nextLocale) => startTransition(() => setLocale(nextLocale))}
        onChangeTheme={(nextTheme) => startTransition(() => setTheme(nextTheme))}
        onNavigate={handleNavigate}
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 pb-28 pt-6 md:px-8 lg:grid-cols-[minmax(300px,360px)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pt-0 xl:gap-20">
        <LeftRail
          copy={copy}
          activeSection={activeSection}
          locale={effectiveLocale}
          theme={effectiveTheme}
          onChangeLocale={(nextLocale) => startTransition(() => setLocale(nextLocale))}
          onChangeTheme={(nextTheme) => startTransition(() => setTheme(nextTheme))}
          onNavigate={handleNavigate}
        />

        <main className="flex min-w-0 w-full flex-col gap-14 pb-10 sm:gap-[4.5rem] lg:gap-28 lg:pt-14">
          <section className="section-shell min-h-[72vh] pt-4">
            <Reveal className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
              <div className="flex flex-col gap-7">
                <div className="space-y-4">
                  <span className="eyebrow">{copy.hero.badge}</span>
                  <div className="space-y-3">
                    <p className="font-heading-latin text-sm uppercase tracking-[0.16em] text-[var(--color-text-soft)]">
                      {copy.hero.roleLine}
                    </p>
                    <h1 className="hero-title font-heading-cjk font-semibold">
                      {copy.hero.title}
                    </h1>
                    <p className="max-w-[24ch] text-pretty font-heading-cjk text-[clamp(1.16rem,1.85vw,1.72rem)] font-medium leading-[1.62] tracking-[-0.018em]">
                      {copy.hero.message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {copy.hero.tags.map((tag, index) => {
                    const Icon = heroTagIcons[index] ?? Sparkles;
                    return (
                      <span key={tag} className="pill">
                        <Icon size={14} />
                        {tag}
                      </span>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigate("selected-projects")}
                    className="ui-button ui-button-primary"
                  >
                    {copy.hero.ctas.project}
                  </button>
                  <a
                    href="/files/yuhang-resume.pdf"
                    download
                    className="ui-button ui-button-secondary"
                  >
                    {copy.hero.ctas.resume}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavigate("contact")}
                    className="ui-button ui-button-ghost"
                  >
                    {copy.hero.ctas.contact}
                  </button>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="hero-panel rounded-[var(--radius-xl)] px-5 py-6 md:px-6">
                  <p className="meta-label meta-label-accent">
                    {copy.hero.audience}
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
                    {copy.hero.quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="hero-panel-item rounded-[var(--radius-lg)] px-4 py-4"
                      >
                        <p className="meta-label">
                          {fact.label}
                        </p>
                        <p className="body-copy mt-2">
                          {fact.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="hero-panel rounded-[var(--radius-xl)] px-5 py-6 md:px-6">
                  <p className="font-heading-cjk text-lg font-medium">
                    {copy.hero.supportTitle}
                  </p>
                  <div className="mt-4 grid gap-3">
                    {copy.hero.supportPoints.map((point) => (
                      <div
                        key={point}
                        className="hero-panel-item body-copy rounded-[var(--radius-lg)] px-4 py-4"
                      >
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <AboutSection copy={copy.about} />

          <section id="education" className="section-shell">
            <Reveal className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
              <SectionHeading
                icon={GraduationCap}
                eyebrow={copy.education.eyebrow}
                title={copy.education.title}
                description={copy.education.description}
              />
              <div className="relative grid gap-5 before:absolute before:bottom-4 before:left-2 before:top-4 before:w-px before:bg-[var(--color-border)]">
                {copy.education.items.map((item) => (
                  <article
                    key={item.school}
                    className="relative grid gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-5 md:grid-cols-[0.55fr_1fr]"
                  >
                    <span className="absolute left-2 top-7 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--color-accent)]" />
                    <div className="pl-4">
                      <p className="meta-label meta-label-accent">
                        {item.period}
                      </p>
                      <h3 className="mt-2 font-heading-cjk text-xl font-medium">
                        {item.school}
                      </h3>
                    </div>
                    <div className="body-copy grid gap-1 pl-4">
                      <p>{item.college}</p>
                      <p>{item.track}</p>
                      <p>{item.degree}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </section>

          <section id="experience" className="section-shell">
            <Reveal className="flex flex-col gap-8">
              <SectionHeading
                icon={Briefcase}
                eyebrow={copy.experience.eyebrow}
                title={copy.experience.title}
                description={copy.experience.description}
              />
              <div className="grid gap-5">
                {copy.experience.items.map((item) => (
                  <ExperienceItem key={`${item.company}-${item.period}`} item={item} />
                ))}
              </div>
            </Reveal>
          </section>

          <SelectedProjectsSection
            copy={copy.projectHighlights}
            flagshipCopy={copy.flagshipProject}
            locale={effectiveLocale}
          />

          <section id="skills" className="section-shell">
            <Reveal className="flex flex-col gap-8">
              <SectionHeading
                icon={BrainCircuit}
                eyebrow={copy.skills.eyebrow}
                title={copy.skills.title}
                description={copy.skills.description}
              />
              <div className="grid gap-4 xl:grid-cols-2">
                {copy.skills.groups.map((group, index) => (
                  <SkillGroup key={group.title} group={group} index={index} />
                ))}
              </div>
            </Reveal>
          </section>

          <Reveal>
            <AwardsList copy={copy.awards} />
          </Reveal>

          <section id="resume" className="section-shell">
            <Reveal className="flex flex-col gap-8">
              <SectionHeading
                icon={FileText}
                eyebrow={copy.resume.eyebrow}
                title={copy.resume.title}
                description={copy.resume.description}
              />
              <div className="grid gap-4 md:grid-cols-2">
                {copy.resume.cards.map((card) => (
                  <ResumeCard key={card.title} card={card} />
                ))}
              </div>
            </Reveal>
          </section>

          <section id="portfolio" className="section-shell">
            <Reveal className="flex flex-col gap-8">
              <SectionHeading
                icon={FolderOpen}
                eyebrow={copy.portfolio.eyebrow}
                title={copy.portfolio.title}
                description={copy.portfolio.description}
              />
              <PortfolioLinks
                items={copy.portfolio.items}
                platform={copy.portfolio.platform}
                password={copy.portfolio.password}
              />
            </Reveal>
          </section>

          <Reveal>
            <BuiltWithCodexBlock copy={copy.codex} />
          </Reveal>

          <section id="contact" className="section-shell">
            <Reveal className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
              <div className="flex flex-col gap-8">
                <SectionHeading
                  icon={Mail}
                  eyebrow={copy.contact.eyebrow}
                  title={copy.contact.title}
                  description={copy.contact.description}
                />
                <div className="ui-card-quiet">
                  <div className="grid gap-4">
                    {copy.contact.methods.map((method) => (
                      <a
                        key={method.label}
                        href={method.href}
                        className="ui-panel-muted"
                      >
                        <p className="meta-label meta-label-accent">
                          {method.label}
                        </p>
                        <p className="mt-2 text-[length:var(--text-small)] leading-6 text-[var(--color-text-secondary)]">
                          {method.value}
                        </p>
                      </a>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="/files/yuhang-resume.pdf"
                      download
                      className="ui-button ui-button-secondary"
                    >
                      <Download size={16} />
                      {copy.hero.ctas.resume}
                    </a>
                  </div>
                  <p className="body-copy-soft mt-5">
                    {copy.contact.helper}
                  </p>
                </div>
              </div>

              <ContactForm copy={copy.contact} recipientEmail={copy.meta.email} />
            </Reveal>
          </section>

          <footer className="border-t border-[var(--color-border)] pb-14 pt-6 text-sm text-[var(--color-text-soft)]">
            {copy.footer}
          </footer>
        </main>
      </div>

      <FloatingActionBar copy={copy} onNavigate={handleNavigate} />
    </div>
  );
}
