"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLocaleFromPathname, LOCALES } from "@/lib/i18n";

// Next.js App Router 只有最外层 root layout 能声明一个 <html>，/zh 这种字面量子目录
// 没法单独有自己的 <html lang="zh-CN">。这个组件在客户端按当前路径纠正 lang 属性——
// 代价是新语种页面的静态 HTML 源码里 lang 初始还是默认语种，要等这段 JS 跑完才对，
// 纯文本抓取工具会看到不准确的值；hreflang/canonical/title/description 这些真正影响
// SEO 的信号都是每页各自的 metadata 导出生成的，服务端渲染时就是对的，不受这个限制影响。
export default function LocaleHtmlLangSync() {
  const pathname = usePathname();

  useEffect(() => {
    const locale = getLocaleFromPathname(pathname);
    const htmlLang = LOCALES.find((l) => l.code === locale)?.htmlLang ?? "en";
    document.documentElement.lang = htmlLang;
  }, [pathname]);

  return null;
}
