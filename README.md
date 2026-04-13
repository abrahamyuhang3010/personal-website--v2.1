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
- 内置 `/resume` 在线简历页与 `/api/contact` 表单接口示例

## 目录结构

```text
src/
  app/
    api/contact/route.ts     # 联系表单示例接口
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

### 3. 生产构建

```bash
npm run build
npm run start
```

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

## 部署到 Vercel

这个项目已经是标准 Next.js 结构，可直接部署到 Vercel：

1. 将仓库推到 GitHub
2. 在 Vercel 中导入仓库
3. 保持默认 Next.js 构建配置即可
4. 如需接入真实联系表单，可将 `/api/contact` 替换为第三方表单服务、邮件服务或自有后端接口

## 后续建议补充素材

- 正式版 PDF 简历
- 核心项目的脱敏截图
- 研判助手架构图 / 流程图 / 原型图
- 奖项对应的具体作品与年份
- 更完整的个人介绍或英文版 resume PDF
