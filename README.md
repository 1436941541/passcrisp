# tool-template

SEO 工具站的壳层模板——现代通用风格（近黑基底 + 靛紫/天蓝双色渐变点缀，高对比卡片，渐变光晕背景）。

不是一个产品，是 `~/aiproduct/webproduct/` 下每个新 SEO 站的起点：`Header/Footer/about/privacy/terms/changelog`、SEO 三件套（`sitemap.ts`/`robots.ts`/`llms.txt`）、每页 metadata（`pageMeta()`）和 OG 图、Umami 统计、Sentry 错误监控、design tokens、部署脚本都已经接好。新站整份拷贝起步，步骤见 `AGENTS.md`「派生一个新站」。

部署到 **Cloudflare Worker 静态资源**（`next.config.ts` 里 `output: "export"`，`wrangler.jsonc`），`npm run deploy` 一条命令构建、部署、推 IndexNow。细节和静态导出的约束见 `AGENTS.md`「部署」。

默认语言英文，首页额外有中文版 `/zh`（互相声明 hreflang），其余内页只有英文——见 `AGENTS.md`「多语言」。

## 快速开始

```bash
npm install
cp .env.example .env.local   # 可选：填 Sentry DSN
npm run dev
```

## 目录说明

- `src/lib/site.ts` —— 站点唯一配置源（域名/站名/描述/关键词/导航）
- `src/lib/meta.ts` —— `pageMeta()`：每页的 title/description/canonical/robots/openGraph/twitter 从这里生成
- `src/lib/ogImage.tsx` —— 社交分享卡片版式，每个路由的 `opengraph-image.tsx` 调它传自己的文案
- `src/components/shell/` —— 壳层组件：`Header`/`Footer`/`PageShell`/`Card`/`RevealSection`（滚动进场动效）/`Backdrop`（渐变光晕背景）/`Analytics`（Umami）/`Showcase`（效果演示占位区，接入真实工具后换成截图/GIF）/`LocaleHtmlLangSync`（客户端纠正 `<html lang>`，详见 AGENTS.md「多语言」）
- `src/lib/i18n.ts` —— 极简语种判定（`getLocaleFromPathname`），`Header`/`Footer` 用它探测当前是不是 `/zh`
- `src/app/globals.css` —— design tokens（`@theme` 里的颜色变量）+ 卡片/背景光晕的样式
- `scripts/check-site-config.mjs` —— 构建前检查：域名占位符没换就拒绝构建；第一次构建生成 IndexNow 密钥；部署前检查 Umami 网站 ID
- `scripts/indexnow.mjs` —— 部署后把 sitemap 里的网址推给 IndexNow
- `wrangler.jsonc` —— Worker 名、绑定的域名、静态资源目录

## 视觉系统

- 字体：`Noto Sans SC`，标题用更重的字重（`font-black`/`font-extrabold`）撑起层级，不额外引入衬线/手写字体
- 主色：`--color-accent` 靛紫、`--color-accent-2` 天蓝——两色渐变用在 hero 光晕、CTA 按钮、渐变文字上，新站换主题色改这两个变量，再同步 `src/lib/theme.ts`（图标和 OG 图用）
- 卡片：`.tt-card`，hover 上浮 + 描边渐亮 + accent 渐变光晕
