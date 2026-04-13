import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yuhang-brand-site.vercel.app"),
  title: "于航 | AI 产品经理个人品牌页",
  description:
    "面向 HR、业务面试官与产品负责人的个人品牌网站，展示于航的 AI 产品定位、核心项目、设计背景与 Codex 协作开发能力。",
  keywords: [
    "于航",
    "AI 产品经理",
    "个人网站",
    "作品集",
    "Codex",
    "Agent 产品",
    "产品经理",
    "江南大学",
  ],
  openGraph: {
    title: "于航 | AI 产品经理个人品牌页",
    description:
      "既懂体验，也懂 AI 产品落地。一个用于求职与面试前背景展示的个人品牌网站。",
    type: "website",
    locale: "zh_CN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#202020" },
    { media: "(prefers-color-scheme: light)", color: "#FCFCFC" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
