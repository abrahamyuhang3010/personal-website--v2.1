# 于航个人品牌网站

一个面向 HR、业务面试官、产品负责人查看的个人品牌网站。它不是单纯在线简历，而是用结构化页面叙事展示：

- 于航是谁，以及想找什么岗位
- 为什么他既有设计背景，又能推进 AI 产品落地
- 核心项目“研判助手”的产品深度与责任边界
- 使用 Codex 协作完成前端实现的能力证明

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- lucide-react

## 设计与实现要点

- 桌面端采用 `左侧固定身份区 + 右侧滚动内容区`
- 默认深色模式，浅色模式可切换
- 主题、字体、文案数据集中管理
- 支持中英双语切换
- 支持导航锚点联动、section 高亮、轻量 reveal 动效
- 提供联系表单、简历下载、作品集外链入口
- 内置 `/resume` 在线简历页

## 目录结构

```text
src/
  app/
    resume/page.tsx          # 在线简历页
    globals.css              # 主题 token / 字体 token / 全局样式
    layout.tsx
    page.tsx
  components/
    personal-site.tsx        # 页面主组装
    left-rail.tsx
    mobile-nav.tsx
    flagship-project-section.tsx
    ...
  data/
    site.ts                  # 所有页面文案与结构化数据
public/
  files/
    yuhang-resume-summary.txt
  _headers                   # Cloudflare Pages 静态响应头
```

## 本地运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发环境

```bash
npm run dev -- --port 3005
```

然后打开 [http://localhost:3005](http://localhost:3005)。

### 3. 静态导出构建

```bash
npm run build
```

构建完成后，静态产物会输出到 `out/`。

## 在当前 Codex 桌面环境中的 Node 说明

如果当前终端默认没有 `node` / `npm`，可以先执行：

```bash
export PATH="/tmp/node-v22.15.1-darwin-arm64/bin:$PATH"
```

再运行上面的命令。

## 内容维护

如果要继续更新内容，优先修改：

- [src/data/site.ts](/Users/yuhang/Documents/personal website v2.0/src/data/site.ts)
- [src/app/globals.css](/Users/yuhang/Documents/personal website v2.0/src/app/globals.css)

其中：

- `site.ts` 负责中英双语文案、项目信息、导航与按钮数据
- `globals.css` 负责主题 token、字体 token 与关键全局样式

## 部署到 Cloudflare Pages

这个项目已经整理为适合 Cloudflare Pages 静态部署的形态：

- `next.config.ts` 已启用 `output: "export"`
- `trailingSlash: true`，导出目录为 `out/`
- `images.unoptimized: true`，避免依赖 Next.js 图片服务
- `public/_headers` 会在 Pages 上为静态资源附加缓存与基础安全头
- `.node-version` 与 `.nvmrc` 都固定为 Node `22.22.2`

在 Cloudflare Pages 中导入仓库时，推荐使用以下设置：

1. Framework preset: `Next.js (Static HTML Export)`
2. Production branch: `main`
3. Build command: `npx next build`
4. Build output directory: `out`

如果你更习惯用项目脚本，也可以把 Build command 填成：

```bash
npm run build:cf
```

这个站点当前是纯静态导出，不依赖 Pages Functions、SSR 或额外环境变量，适合直接走 Git 集成部署。

## 后续建议补充素材

- 正式版 PDF 简历
- 核心项目的脱敏截图
- 研判助手架构图 / 流程图 / 原型图
- 奖项对应的具体作品与年份
- 更完整的个人介绍或英文版 resume PDF
