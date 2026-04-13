import Link from "next/link";
import {
  ArrowLeft,
  Download,
  FolderOpen,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] px-5 py-8 text-[var(--color-text)] md:px-10 md:py-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="ui-button ui-button-secondary ui-button-compact"
          >
            <ArrowLeft size={16} />
            返回品牌页
          </Link>
          <div className="flex flex-wrap gap-3">
            <a
              href="/files/yuhang-resume.pdf"
              download
              className="ui-button ui-button-primary ui-button-compact"
            >
              <Download size={16} />
              下载完整简历
            </a>
            <a
              href="https://pan.baidu.com/s/11N6Y3mlemXhG-a99hrQCIw?pwd=1234"
              target="_blank"
              rel="noreferrer"
              className="ui-button ui-button-secondary ui-button-compact"
            >
              <FolderOpen size={16} />
              查看完整作品集
            </a>
          </div>
        </div>

        <section className="ui-card print:shadow-none md:px-8 md:py-10">
          <div className="flex flex-col gap-5 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <span className="eyebrow">Resume Snapshot</span>
              <div className="flex flex-col gap-2">
                <h1 className="font-heading-cjk text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                  于航
                </h1>
                <p className="font-heading-latin text-lg text-[var(--color-text-secondary)]">
                  AI Product Manager | 工业设计与产品战略研究生
                </p>
                <p className="body-copy max-w-[56ch] text-pretty">
                  聚焦 AI 应用与 Agent 产品，兼具设计训练、结构化产品思考与 0-1 推进经验。
                </p>
              </div>
            </div>
            <div className="grid gap-3 text-[length:var(--text-small)] text-[var(--color-text-secondary)] sm:grid-cols-2">
              <a className="inline-flex items-center gap-2" href="mailto:18754153867@163.com">
                <Mail size={16} />
                18754153867@163.com
              </a>
              <a className="inline-flex items-center gap-2" href="tel:18754153867">
                <Phone size={16} />
                18754153867
              </a>
            </div>
          </div>

          <div className="grid gap-6 pt-8 lg:grid-cols-[1.05fr_0.95fr]">
            <section className="grid gap-4">
              <div className="ui-panel">
                <p className="meta-label meta-label-accent">
                  求职方向
                </p>
                <p className="body-copy mt-3">
                  AI 产品经理 / 产品经理，偏 AI 应用与 Agent 产品。
                </p>
              </div>

              <div className="ui-panel">
                <p className="meta-label meta-label-accent">
                  近期项目
                </p>
                <div className="body-copy mt-3 grid gap-3">
                  <p>研判助手：任务型 AI 工作台，覆盖复杂侦搜任务链路。</p>
                  <p>AIDI：企业级 AI 智能助手平台迭代，关注多角色流程与配置机制。</p>
                  <p>春风好轻松：盲健共创市集策划，关注无障碍体验与品牌叙事。</p>
                </div>
              </div>

              <div className="ui-panel">
                <p className="meta-label meta-label-accent">
                  能力关键词
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "AI Product",
                    "Design x Product",
                    "Task-centric AI",
                    "RAG / Agent",
                    "Figma",
                    "Codex",
                  ].map((item) => (
                    <span key={item} className="pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid gap-4">
              <div className="ui-card">
                <div className="meta-label meta-label-accent">
                  <Sparkles size={14} />
                  快速摘要
                </div>
                <div className="body-copy mt-4 grid gap-3">
                  <p>江南大学设计学院研究生，专业方向为工业设计与产品战略，预计 2027 年 7 月毕业。</p>
                  <p>近两年的实习与项目经历集中在 AI 产品、企业级平台迭代与体验设计落地。</p>
                  <p>擅长将复杂能力转化为清晰的产品结构，并在跨团队协作中推进方案落地。</p>
                </div>
              </div>

              <div className="ui-card">
                <p className="meta-label meta-label-accent">
                  行动入口
                </p>
                <div className="mt-4 grid gap-3">
                  <a
                    href="/files/yuhang-resume.pdf"
                    download
                    className="ui-panel text-[length:var(--text-small)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                  >
                    下载完整简历
                  </a>
                  <Link
                    href="/"
                    className="ui-panel text-[length:var(--text-small)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                  >
                    返回个人品牌页查看完整内容
                  </Link>
                  <a
                    href="https://pan.baidu.com/s/11N6Y3mlemXhG-a99hrQCIw?pwd=1234"
                    target="_blank"
                    rel="noreferrer"
                    className="ui-panel text-[length:var(--text-small)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                  >
                    打开完整作品集（百度网盘 · 提取码 1234）
                  </a>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
