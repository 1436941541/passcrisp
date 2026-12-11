import type { Metadata } from "next";
import { CANONICAL_ORIGIN, IS_PREVIEW_HOST, SITE_LANG, SITE_NAME_EN, SITE_URL } from "@/lib/site";

// 每个页面的 metadata 都从这里生成，不要手写 openGraph / twitter。
// Next 合并 openGraph / twitter 是浅合并：页面只写 title + description 时，og:title、og:url、
// og:description 会整个继承首页的，分享出去的卡片全是首页文案（malfoid 审计时发现的问题）。
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = true,
  index = true,
  locale = SITE_LANG,
  languages,
  keywords,
  ogImage = index ? undefined : "/opengraph-image",
}: {
  title: string;
  description: string;
  /** 以 / 开头的路径，同时用作 canonical 和 og:url */
  path: string;
  type?: "website" | "article";
  /** true：title 原样用，不套 layout 的「%s · 站名」模板。目标词在前的页面标题一般都用 true */
  absoluteTitle?: boolean;
  /** false：privacy / terms 这类不需要收录的页面 */
  index?: boolean;
  /** og:locale 用，如 "en"、"zh-CN" */
  locale?: string;
  /** 有其他语种版本时传 hreflang 映射，如 { en: "/", "zh-CN": "/zh", "x-default": "/" } */
  languages?: Record<string, string>;
  keywords?: string[];
  /**
   * 分享卡片图。不传：用这个路由目录下自己的 opengraph-image.tsx（可收录的页面都应该有一个）。
   * 路由没有自己的图时传 "/opengraph-image"（首页那张）；不收录的页面默认就是首页那张。
   * ⚠️ 这里一旦写了 images，就会盖掉路由自己的 opengraph-image.tsx——malfoid 上线时就因为
   * 写死了首页图，各页面自己的 OG 图全部没生效。
   */
  ogImage?: string;
}): Metadata {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    robots: IS_PREVIEW_HOST || !index ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: SITE_NAME_EN,
      locale: locale.replace("-", "_"),
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(ogImage ? { images: [ogImage] } : {}) },
  };
}

/** OG 图底部显示的域名，如 malfoid.fun */
export const SITE_HOST = new URL(CANONICAL_ORIGIN).host;
