"use client";

import Script from "next/script";

// 统计只用 Umami（自建在 Vercel 上的统计后台 yj-pulse，不写 Cookie，所以不需要 Cookie 同意横幅）。
// 脚本地址 NEXT_PUBLIC_UMAMI_SRC 所有站共用，已写在 .env.production；每个站在 Umami 后台建一个
// website，把 ID 填进 .env.production 的 NEXT_PUBLIC_UMAMI_WEBSITE_ID。两个值都在构建时打进产物。
// ⚠️ 不要加 GA4 / Clarity 这类会写 Cookie 的统计：加了就得把同意横幅也加回来，否则对欧盟访客不合规。
// Sentry 走 instrumentation-client.ts（错误监控，不写 Cookie），不在这里。
export default function Analytics() {
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC;
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!umamiSrc || !umamiId) return null;
  return <Script src={umamiSrc} data-website-id={umamiId} strategy="lazyOnload" />;
}
