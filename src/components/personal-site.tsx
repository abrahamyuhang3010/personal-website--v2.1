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
      const topOffset = window.innerWidth >= 1024 ? 144 : 112;
      const currentPosition = window.scrollY + topOffset;
      let nextActive = sections[0].id as SectionId;

      for (const section of sections) {
        if (section.offsetTop <= currentPosition) {
          nextActive = section.id as SectionId;
        } else {
          break;
        }
      }

      const atPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8;

      if (atPageBottom) {
        nextActive = sections[sections.length - 1].id as SectionId;
      }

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

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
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

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-28 pt-6 md:px-8 lg:grid-cols-[minmax(300px,360px)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pt-0 xl:gap-20">
        <LeftRail
          copy={copy}
          activeSection={activeSection}
          locale={effectiveLocale}
          theme={effectiveTheme}
          onChangeLocale={(nextLocale) => startTransition(() => setLocale(nextLocale))}
          onChangeTheme={(nextTheme) => startTransition(() => setTheme(nextTheme))}
          onNavigate={handleNavigate}
        />

        <main className="flex flex-col gap-[4.5rem] pb-10 lg:gap-28 lg:pt-14">
          <section className="section-shell min-h-[72vh] pt-4">
            <Reveal className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
              <div className="flex flex-col gap-7">
                <div className="space-y-4">
                  <span className="eyebrow">{copy.hero.badge}</span>
                  <div className="space-y-3">
                    <p className="font-heading-latin text-sm uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
                      {copy.hero.roleLine}
                    </p>
                    <h1 className="hero-title font-heading-cjk font-semibold">
                      {copy.hero.title}
                    </h1>
                    <p className="max-w-[18ch] font-heading-cjk text-[length:var(--text-hero)] font-medium leading-[1.45] text-balance">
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
                    className="inline-flex min-h-12 items-center rounded-full bg-[var(--color-accent)] px-5 py-3 font-label text-sm font-medium text-[#10251b]"
                  >
                    {copy.hero.ctas.project}
                  </button>
                  <a
                    href="/files/yuhang-resume.pdf"
                    download
                    className="inline-flex min-h-12 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
                  >
                    {copy.hero.ctas.resume}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavigate("contact")}
                    className="inline-flex min-h-12 items-center rounded-full px-5 py-3 text-sm text-[var(--color-text-secondary)] underline decoration-[var(--color-border-strong)] underline-offset-6 hover:text-[var(--color-text)]"
                  >
                    {copy.hero.ctas.contact}
                  </button>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="surface-elevated rounded-[2rem] px-5 py-6 md:px-6">
                  <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                    {copy.hero.audience}
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
                    {copy.hero.quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="rounded-[1.4rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4"
                      >
                        <p className="font-label text-xs uppercase tracking-[0.16em] text-[var(--color-text-soft)]">
                          {fact.label}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                          {fact.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="surface rounded-[2rem] px-5 py-6 md:px-6">
                  <p className="font-heading-cjk text-lg font-medium">
                    {copy.hero.supportTitle}
                  </p>
                  <div className="mt-4 grid gap-3">
                    {copy.hero.supportPoints.map((point) => (
                      <div
                        key={point}
                        className="rounded-[1.4rem] bg-[var(--color-surface-elevated)] px-4 py-4 text-sm leading-7 text-[var(--color-text-secondary)]"
                      >
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section id="about" className="section-shell">
            <Reveal className="flex flex-col gap-8">
              <SectionHeading
                icon={Sparkles}
                eyebrow={copy.about.eyebrow}
                title={copy.about.title}
                description={copy.about.description}
              />
              <div className="grid gap-4 xl:grid-cols-3">
                {copy.about.blocks.map((block) => (
                  <article
                    key={block.title}
                    className="surface-elevated rounded-[1.9rem] px-5 py-5 md:px-6"
                  >
                    <h3 className="font-heading-cjk text-[length:var(--text-card-title)] font-medium">
                      {block.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                      {block.description}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </section>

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
                    className="relative grid gap-3 rounded-[1.8rem] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-5 md:grid-cols-[0.55fr_1fr]"
                  >
                    <span className="absolute left-2 top-7 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--color-accent)]" />
                    <div className="pl-4">
                      <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                        {item.period}
                      </p>
                      <h3 className="mt-2 font-heading-cjk text-xl font-medium">
                        {item.school}
                      </h3>
                    </div>
                    <div className="grid gap-1 pl-4 text-sm leading-7 text-[var(--color-text-secondary)]">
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
                <div className="surface rounded-[1.9rem] px-5 py-5 md:px-6">
                  <div className="grid gap-4">
                    {copy.contact.methods.map((method) => (
                      <a
                        key={method.label}
                        href={method.href}
                        className="rounded-[1.3rem] bg-[var(--color-surface-elevated)] px-4 py-4"
                      >
                        <p className="font-label text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                          {method.label}
                        </p>
                        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                          {method.value}
                        </p>
                      </a>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="/files/yuhang-resume.pdf"
                      download
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                    >
                      <Download size={16} />
                      {copy.hero.ctas.resume}
                    </a>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[var(--color-text-soft)]">
                    {copy.contact.helper}
                  </p>
                </div>
              </div>

              <ContactForm copy={copy.contact} />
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
