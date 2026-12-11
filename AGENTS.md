# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

# PassCrisp 项目约定

从 `~/aiproduct/webproduct/toolTemplete` 派生（2026-12-10），壳层约定（`site.ts`、`pageMeta`、静态导出的限制）见模板的 `AGENTS.md`。

## 是什么
全美职业资格考免费在线刷题与模拟考总站（品牌壳子 + 垂直考试 pSEO 矩阵）：首期聚焦美国各州房地产执照考试（Real Estate License Exam，50 州矩阵先上头部 10 州）与美国公民入籍考试（USCIS 2025/2026 新版 128 题考纲），免费免登录、支持 Exam 计时模考 + Study 即时法条解析，后续可扩展至各州保险、公证人、CNA、IT 认证等高 CPC 职业考证。域名：`passcrisp.com`（待周末购买）。

## 目标词
主词和各页面对应的词以本仓库 `docs/PAGES.md` 为准（用 `page-plan` 的 `pages.py` 读写）。改了网址、目标词或页面定位要同步更新它。

## 常用命令
- 开发：`npm run dev`
- 检查：`npm run lint`、`npm run build`（交付前都要过）
- 部署：`npm run deploy`（Cloudflare Worker `passcrisp` + IndexNow 自动推送）

## 部署
Cloudflare Worker `passcrisp`，静态资源在 `out/`（`wrangler.jsonc`）。凭证和命令见模板 `AGENTS.md`「部署」。统计接入 PVUV（上线后回填）；Sentry：暂未接入。

## SEO & GEO 规约
- 每个可收录页面：`pageMeta()` + 自己的 `opengraph-image.tsx` + 双面包屑（可见 `<nav aria-label="Breadcrumb">` + `BreadcrumbList` JSON-LD）+ 进 `sitemap.ts` 和 `public/llms.txt`。
- 每张考试页静态 HTML 必须直出：官方考试局名称、题数、考试时长、及格分、章节权重、免费免登录说明、以及至少 5 道精选静态样题与法条解析（同时吃 Google SEO 与 ChatGPT GEO 推荐）。
- 题库合规红线：所有题目基于美国政府公开考纲（Public Domain）与州法规原创编写，严禁抄袭任何商业培训机构（Kaplan、PrepAgent 等）版权题库；显著标注独立非官方学习站点声明。

## 特有的坑
- Next 16.2.9 Turbopack 存在 `next/font/google` 多字体解析问题，统一通过 `<head>` Google Fonts `<link>` 加载字体。
