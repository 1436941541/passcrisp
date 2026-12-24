// build 前置检查：卡死全站考试注册表（src/data/exams.ts + src/data/catalog.ts）的一致性，
// 漏题库、重复 slug、漏登记独立考试页、残留手写 public/llms.txt 或新页缺 changelog 会直接让 build 失败。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(root + p, "utf8");

const examsSrc = read("src/data/exams.ts");
const catalogSrc = read("src/data/catalog.ts");
const stateQS = read("src/data/stateQuestions.ts");
const changelogSrc = read("src/lib/changelog.ts");

const errors = [];

// 1. 不允许再残留手写 public/llms.txt（已改为 src/app/llms.txt/route.ts 自动派生）
if (existsSync(`${root}public/llms.txt`)) {
  errors.push("发现残留的手写 public/llms.txt：请删除，改由 src/app/llms.txt/route.ts 从注册表自动生成");
}

// 2. 校验 REAL_ESTATE_STATES：slug 唯一、publishedAt 合法、stateQuestions.ts 存在对应题库
const stateSlugs = [...examsSrc.matchAll(/\n    slug: "([a-z0-9-]+)",/g)].map((m) => m[1]);
const seenSlugs = new Set();
if (stateSlugs.length === 0) errors.push("src/data/exams.ts 未解析到任何州 slug");

for (const slug of stateSlugs) {
  if (seenSlugs.has(slug)) errors.push(`exams.ts 重复的州 slug: ${slug}`);
  seenSlugs.add(slug);
  if (!stateQS.includes(`"${slug}":`)) {
    errors.push(`exams.ts 中的州 ${slug} 在 src/data/stateQuestions.ts 中缺少题库映射`);
  }
}

// 3. 校验所有 publishedAt 合法，且 2026-12-25 起新页在 changelog.ts 有链接
const CHANGELOG_REQUIRED_FROM = Date.parse("2026-12-25T00:00:00+08:00");
for (const m of examsSrc.matchAll(/\n    slug: "([a-z0-9-]+)",[\s\S]*?\n    publishedAt: "([^"]+)",/g)) {
  const [, slug, pub] = m;
  const ts = Date.parse(pub);
  if (Number.isNaN(ts)) errors.push(`exams.ts ${slug}: publishedAt 非法（${pub}）`);
  else if (ts >= CHANGELOG_REQUIRED_FROM && !changelogSrc.includes(`/real-estate/${slug}`)) {
    errors.push(`exams.ts ${slug}: 新上线州页必须在 src/lib/changelog.ts 中补充链接`);
  }
}

// 4. 校验 EXAM_CATEGORIES 与 STANDALONE_EXAMS 的 href 都有真实页面目录
const catHrefs = [...catalogSrc.matchAll(/\n    href: "(\/[a-z0-9/-]+)",/g)].map((m) => m[1]);
const seenHrefs = new Set();
for (const href of catHrefs) {
  if (seenHrefs.has(href)) errors.push(`catalog.ts 重复登记路径: ${href}`);
  seenHrefs.add(href);
  if (!existsSync(`${root}src/app${href}/page.tsx`)) {
    errors.push(`catalog.ts 登记了 ${href}，但找不到页面文件 src/app${href}/page.tsx`);
  }
}

// 5. 反向检查：各考证品类目录下除 [slug] 外的独立考试页都必须登记在 catalog.ts
for (const catDir of ["real-estate", "us-citizenship", "notary-public", "insurance", "servsafe"]) {
  const dir = `${root}src/app/${catDir}`;
  if (!existsSync(dir)) continue;
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith("[")) continue;
    if (!existsSync(`${dir}/${d.name}/page.tsx`)) continue;
    const href = `/${catDir}/${d.name}`;
    if (!seenHrefs.has(href)) {
      errors.push(`独立考试页 ${href} 存在，但未登记在 src/data/catalog.ts`);
    }
  }
}

if (errors.length) {
  console.error("\n✖ PassCrisp 考试注册表校验失败：\n" + errors.map((e) => `  - ${e}`).join("\n") + "\n");
  process.exit(1);
}

console.log(`✓ PassCrisp 考试注册表校验通过（${stateSlugs.length} 个房地产州 + ${catHrefs.length} 条目录/独立考试）`);
