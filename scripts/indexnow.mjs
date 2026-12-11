// 部署后把 sitemap 里的全部 URL 推给 IndexNow（Bing、Yandex、Naver、Seznam……），不用等它们重新爬。
// Google 不用 IndexNow，它读 sitemap.xml。
// 密钥在仓库根目录的 INDEXNOW_KEY，同名的 public/<key>.txt 部署到站点根目录，用来证明域名归我们。
// 两个文件都由 check-site-config.mjs 在第一次构建时生成，要提交进仓库（换密钥会让 IndexNow 重新验证）。
import { existsSync, readFileSync } from "node:fs";

const keyPath = new URL("../INDEXNOW_KEY", import.meta.url);
const sitemapPath = new URL("../out/sitemap.xml", import.meta.url);
if (!existsSync(keyPath) || !existsSync(sitemapPath)) {
  console.error("✖ 缺 INDEXNOW_KEY 或 out/sitemap.xml：先跑 npm run build。");
  process.exit(1);
}

const key = readFileSync(keyPath, "utf8").trim();
const sitemap = readFileSync(sitemapPath, "utf8");
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const host = new URL(urlList[0]).host;

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (!res.ok && res.status !== 202) process.exitCode = 1;
