import type { MetadataRoute } from "next";
import { IS_PREVIEW_HOST, SITE_URL } from "@/lib/site";

// output: "export" 下必须显式声明，否则构建时这个路由不会被当成静态文件写出。
export const dynamic = "force-static";

// AI 爬虫按三层放行（见 seo-site-dev skill 第五节），不做一刀切屏蔽：
// ⚠️ 这里放行了还不够：Cloudflare 的 zone 设置「AI 爬虫拦截」要是开着，请求在到达站点前就被拦了，
// 上线时用 cf_ai_bots_get 检查、cf_ai_bots_set 改成 disabled。
// 训练爬虫 / AI 搜索引用爬虫 / 用户触发抓取器都保持 allow，跟 Googlebot/Bingbot 同等对待。
const AI_CRAWLERS = [
  // ① 训练爬虫：决定内容进不进未来的模型
  "GPTBot",
  "Google-Extended",
  "CCBot",
  // ② AI 搜索/引用爬虫：决定能不能被 AI 答案实时引用
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  // ③ 用户触发抓取器：用户在对话里主动点开页面时来的
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
];

export default function robots(): MetadataRoute.Robots {
  // 预览构建（传了 NEXT_PUBLIC_SITE_URL）不放行任何爬虫，防止和正式域名重复收录。
  if (IS_PREVIEW_HOST) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
