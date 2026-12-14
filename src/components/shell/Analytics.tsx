"use client";

import Script from "next/script";

// 统计统一走 PVUV（无 Cookie，无需同意横幅）。site_id 写在 .env.production 的 NEXT_PUBLIC_PVUV_SITE。
export default function Analytics() {
  const siteId = process.env.NEXT_PUBLIC_PVUV_SITE;
  if (!siteId) return null;
  return (
    <Script
      src="https://www.pvuv.ai/f.js"
      data-site={siteId}
      data-api="https://in.pvuv.ai"
      strategy="afterInteractive"
    />
  );
}
