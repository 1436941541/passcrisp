import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  devIndicators: false,
  // 部署目标是 Cloudflare Worker 静态资源（只托管文件，没有 Next.js server 常驻进程），
  // 全站走静态导出。这会带来几个约束，AGENTS.md「部署」一节有完整说明：
  // next.config 的 redirects()/headers() 不生效（改用 public/_redirects、public/_headers）、
  // metadata 路由（icon/apple-icon/opengraph-image/robots/sitemap）必须加
  // `export const dynamic = "force-static"` 否则构建会失败。
  output: "export",
  // next/image 默认的优化 API 要靠一个常驻 server 现算，静态导出没有这个 server，
  // 不配这个直接用 <Image> 会构建失败。unoptimized:true 相当于放弃自动裁切/转
  // WebP/生成 srcset，图片按原样输出——新站真需要这些能力，要么上传前手动压缩好
  // 图片，要么按 Next 文档接一个自定义 loader（比如 Cloudinary/imgix）替换这一行。
  images: { unoptimized: true },
};

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
  },
});
