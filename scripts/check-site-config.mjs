// 构建前置检查（npm run build 前自动跑）：防止带着模板占位符上线
// （mc-pixel-art 曾因为 SITE_URL 没改，sitemap/robots/JSON-LD 全部指向 example.com，提交 GSC 才发现）。
//   node scripts/check-site-config.mjs           构建前：检查域名占位符；第一次通过时生成 IndexNow 密钥
//   node scripts/check-site-config.mjs --deploy  部署前（npm run deploy）：再加查 Umami 网站 ID
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const errors = [];

if (read("src/lib/site.ts").includes("your-domain.example")) {
  errors.push("src/lib/site.ts 的 CANONICAL_ORIGIN 还是占位符 your-domain.example，换成这个站的真实域名。");
}
const wrangler = read("wrangler.jsonc");
if (wrangler.includes("your-domain.example") || wrangler.includes('"your-site"')) {
  errors.push("wrangler.jsonc 的 name 和 routes 还是占位符（your-site / your-domain.example），换成这个站的 Worker 名和域名。");
}

if (process.argv.includes("--deploy")) {
  const env = existsSync(new URL(".env.production", root)) ? read(".env.production") : "";
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || env.match(/^NEXT_PUBLIC_UMAMI_WEBSITE_ID=(.*)$/m)?.[1]?.trim();
  if (!umamiId) {
    errors.push(".env.production 的 NEXT_PUBLIC_UMAMI_WEBSITE_ID 是空的：先在 Umami 后台给这个站建 website，把 ID 填进去。");
  }
}

if (errors.length > 0) {
  console.error("\n✖ 站点配置检查没通过：\n" + errors.map((e) => `  - ${e}`).join("\n") + "\n");
  process.exit(1);
}

// IndexNow 密钥：每个站一个，第一次构建时生成，之后一直用同一个（scripts/indexnow.mjs 读它）。
const keyUrl = new URL("INDEXNOW_KEY", root);
if (!existsSync(keyUrl)) {
  writeFileSync(keyUrl, randomBytes(16).toString("hex") + "\n");
  console.log("✓ 生成了 IndexNow 密钥 INDEXNOW_KEY 和 public/<密钥>.txt，记得提交进仓库");
}
const key = readFileSync(keyUrl, "utf8").trim();
const keyFile = new URL(`public/${key}.txt`, root);
if (!existsSync(keyFile)) writeFileSync(keyFile, key);

console.log("✓ 站点配置检查通过");
