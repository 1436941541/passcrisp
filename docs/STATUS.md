# PassCrisp 项目状态

- **上线日期**：2026-12-14（2026-12-10 立项）
- **正式域名**：**`https://passcrisp.com`**（Spaceship 购买，Cloudflare Zone `6906a07424c173d65b7b2fbd3c62caa1` active）
- **部署与监控**：Cloudflare Worker `passcrisp`（版本 `4835011d-4039-4c09-b224-5001ce578313`，2026-12-27）· PVUV `site_id: TL4sEzmT` + 去噪 `UxProbe` + `tool_input`/`tool_success`/`tool_export` 埋点 · GSC (`sc-domain:passcrisp.com`, `siteOwner`) & Bing Webmaster (`https://passcrisp.com/`, Verified) 均已接入并提交 `sitemap.xml` · `sites.json` 自动巡检已启用 (`enabled: true`)
- **已上线核心页面（30 个可收录页）**：
  1. **首页 `/`** + **全美房地产母页 `/real-estate`** + 18 个州房地产执照页 + `/real-estate/math-practice-test` + `/real-estate/vocabulary-quiz`
  2. **6 个 USCIS 公民入籍页（专题簇深化中）**：`/us-citizenship`、`/us-citizenship/128-civics-questions-test`、`/us-citizenship/65-20-exemption-practice-test`，以及 **2026-12-27 新上线的 3 个 Form N-400 低 KD 专题页**（`/us-citizenship/n400-interview-questions`、`/us-citizenship/n400-practice-test`、`/us-citizenship/n400-definitions`，映射 `01/30/26` Part 11 与 `01/20/25` Part 9）
  3. **信任页**：`/about`、`/changelog`

## 下一步待办
- [x] 在 Google Search Console 与 Bing Webmaster Tools 添加 `passcrisp.com` 属性并提交 `https://passcrisp.com/sitemap.xml`（已验证通过并在 `sites.json` 启用 `enabled: true`）
- [x] 录入 Backlink Runner 插件（每日自动投递 20 个）与 `backlink-submit` 本地台账
- [ ] 新建 GitHub 仓库 `1436941541/passcrisp` 并绑定 SSH `origin` 推送
- [ ] 首期 13 页收录率 ≥ 80% 后，按 pSEO 节奏逐步铺开全美其余州房地产与高 CPC 职业考证
