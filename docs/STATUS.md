# PassCrisp 项目状态

- **上线日期**：2026-12-14（2026-12-10 立项）
- **正式域名**：**`https://passcrisp.com`**（Spaceship 购买，Cloudflare Zone `6906a07424c173d65b7b2fbd3c62caa1` active）
- **部署与监控**：Cloudflare Worker `passcrisp`（版本 `41593573-df02-49fd-88ae-639ec594eacd`）· PVUV `site_id: TL4sEzmT` + 去噪 `UxProbe` + `tool_input`/`tool_success` 埋点 · GSC (`sc-domain:passcrisp.com`, `siteOwner`) & Bing Webmaster (`https://passcrisp.com/`, Verified) 均已接入并提交 `sitemap.xml` · `sites.json` 自动巡检已启用 (`enabled: true`)
- **首期已上线核心页面（13 个可收录页，全站 210 道场景/法条/官方真题）**：
  1. **首页 `/`** + **全美房地产母页 `/real-estate`**（20 道全国场景/数学题 + 6 州规格对照表 + 8 大数学常数速查）
  2. **6 个核验高价值州房地产执照页**（`FL / TX / CA / NY / GA / NC`，每州 10–12 道纯本州法规题 + 20 道全国题 + 高频失分陷阱 + 官方权重 + 州专属 FAQ）
  3. **3 个 USCIS 公民入籍页**（`/us-citizenship`、长青 URL `/us-citizenship/128-civics-questions-test`、`/us-citizenship/65-20-exemption-practice-test`，**全部 128 道官方 Form M-1778 真题** + 完整 20 道 65/20 星号豁免题）
  4. **信任页**：`/about`、`/changelog`

## 下一步待办
- [x] 在 Google Search Console 与 Bing Webmaster Tools 添加 `passcrisp.com` 属性并提交 `https://passcrisp.com/sitemap.xml`（已验证通过并在 `sites.json` 启用 `enabled: true`）
- [x] 录入 Backlink Runner 插件（每日自动投递 20 个）与 `backlink-submit` 本地台账
- [ ] 新建 GitHub 仓库 `1436941541/passcrisp` 并绑定 SSH `origin` 推送
- [ ] 首期 13 页收录率 ≥ 80% 后，按 pSEO 节奏逐步铺开全美其余州房地产与高 CPC 职业考证
