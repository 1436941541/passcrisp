// 极简的语种判定——只服务"默认英文 + 首页有限几个译文"这个场景，不是通用 i18n 框架
// （本模板走 output: "export"，用不上 next-intl 这类依赖服务端语言协商的重量级方案）。
//
// 以后要加新语种（比如日语）：
//   1. Locale 联合类型加一个值
//   2. LOCALES 数组加一条（label/href/htmlLang）
//   3. 照 src/app/zh/page.tsx 的样子建 src/app/ja/page.tsx
//   4. site.ts 的 NAV_LINKS/FOOTER_LINKS 补上新 locale 的一组（TS 会因为 Record<Locale, ...>
//      类型检查强制你不能漏，编译不过）
//   5. sitemap.ts 的 alternates.languages 补一行
// 就这五步，Header 的语言切换下拉框、getLocaleFromPathname 都不用碰，自动认出新语种。
export type Locale = "en" | "zh";

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALES: readonly { code: Locale; label: string; href: string; htmlLang: string }[] = [
  { code: "en", label: "English", href: "/", htmlLang: "en" },
  { code: "zh", label: "中文", href: "/zh", htmlLang: "zh-CN" },
];

export function getLocaleFromPathname(pathname: string): Locale {
  for (const locale of LOCALES) {
    if (locale.code === DEFAULT_LOCALE) continue;
    if (pathname === locale.href || pathname.startsWith(`${locale.href}/`)) return locale.code;
  }
  return DEFAULT_LOCALE;
}
