任务说明：
以下每一个任务点启动一个`General`SubAgent，SubAgent的提示词必须包含：

1. 当前SubAgent需要执行的任务点，要求SubAgent不能执行超过当前任务点的其他任务点
2. 从`spec.md`提取当前任务点涉及的规格变更，要求提取内容必须是原文，必须充分体现当前任务点，应当不包含不相关的规格片段
3. 从`design.md`提取当前任务点涉及的设计方案要点，要求提取内容必须是原文，必须充分支撑当前任务点实现，应当不包含不相关的设计点
4. 代码编写完成后应编译并修改语法错误直到编译通过
5. 完成任务后需要及时将已完成任务从`- []`标记为 `- [x]`

任务列表：

- [x] 1. [Phase 0 · 基线] 修复基线类型检查：清理过期 `.next` 产物；以仓库内 `prisma/schema.prisma` 为准执行 `prisma generate`（不新增 `reference` 字段、不做迁移，参考值继续由 `booking.id.slice(-8)` 派生），确保 `npm run typecheck` 通过
- [x] 2. [Phase 1 · SEO/配置] 在 `src/lib/config.ts` 与 `.env.example` 中加入真实 NAP 配置（结构化地址、geo、营业时间、地图链接），统一电话/WhatsApp 为 `+90 552 879 81 99` / `905528798199`，并保留真实地址与邮编 35390
- [x] 3. [Phase 1 · SEO] 新建 `src/lib/structured-data.ts`（纯函数：Organization、LocalBusiness、TaxiService/Service、WebSite、BreadcrumbList、FAQPage）与 `src/components/JsonLd.tsx`，在配置缺失时省略业务节点
- [x] 4. [Phase 1 · SEO] 在首页注入 Organization/LocalBusiness/WebSite/Service 图谱，在内页注入 BreadcrumbList，在 FAQ 页复用 FAQPage（保持现有问答数据不变）
- [x] 5. [Phase 1 · SEO] 扩展 `src/lib/seo.ts` 的 `pageMetadata`，为所有可索引页提供完整 Open Graph/Twitter 元数据与社交图片，并保留 canonical/hreflang
- [x] 6. [Phase 1 · SEO] 为 `/transfer` 与 `/booking` 增加唯一 `<h1>`（必要时视觉隐藏），修正 FAQ 标题层级为 h1→h2；核对全站每页恰好一个 h1
- [x] 7. [Phase 1 · SEO] 改进 `src/app/sitemap.ts`（按路由/法律更新日期设置 lastModified、排除 noindex 的 `/booking`）、为 `src/app/robots.ts` 增加 `host`，并新增 `src/app/manifest.ts`
- [x] 8. [Phase 2 · 性能] 配置 `next.config.mjs` 图片参数（AVIF/WebP、minimumCacheTTL），将 `Logo`、`HeroCar`、`VehicleShowcase`、`VehicleOption`、`BookingFlow`、`ReservationBackdrop` 的位图迁移到 `next/image`（明确尺寸或 fill+sizes，LCP 图使用 priority）；本地 SVG 保持内联或带尺寸的 `<img>`
- [x] 9. [Phase 2 · 性能] 将 `src/app/[locale]/template.tsx` 的 Framer Motion 页面过渡替换为 CSS 过渡，并对 `HeroCar`、`RouteIllustration`、`AnimatedNumber` 等装饰性动画组件使用 `next/dynamic` 懒加载（保留 reduced-motion 行为）
- [x] 10. [Phase 2 · 性能] 将首页、`/transfer`、`/vehicles` 由 `force-dynamic` 改为 ISR（`export const revalidate = 300`），确认管理端 `revalidateTag` 能立即失效对应内容
- [x] 11. [Phase 2 · 性能] 降低 `src/components/SiteBackground.tsx` 的 DOM 数量与绘制开销（移动端减少瓦片、避免布局抖动），保持视觉风格不变
- [x] 12. [Phase 3 · 无障碍] 为 `src/components/Modal.tsx` 增加焦点陷阱、打开时的初始焦点、关闭后的焦点恢复，并保留 Escape 关闭
- [x] 13. [Phase 3 · 无障碍] 为 `src/components/LanguageSwitcher.tsx` 增加键盘支持（Arrow/Home/End/Enter/Space/Escape、roving tabindex 与 `aria-selected`）
- [x] 14. [Phase 3 · 无障碍] 为装饰性图标补充 `aria-hidden="true"`（图标按钮保留可访问名称），并将低对比度正文/次要文字提升到 WCAG AA
- [x] 15. [Phase 3 · 无障碍] 为表单错误补充 `aria-invalid`/`aria-describedby`/live region，并将 `error.tsx`、not-found 等界面文案本地化
- [x] 16. [Phase 4 · 本地化] 新建 `src/lib/format.ts` 提供按 locale 的 `formatDate`/`formatPrice`/`formatNumber`（Intl + TRY），并更新所有调用点（`pricing.ts`、`datetime.ts` 及使用它们的组件/页面）
- [x] 17. [Phase 4 · 本地化] 将 `TransferWizard` 中写死的土耳其语 WhatsApp 文案与电话迁移到字典与 `siteConfig` 插值，移除字典中硬编码号码
- [x] 18. [Phase 4 · 本地化] 为 `src/lib/legal.ts` 增加德语与俄语法律文本，并提供本地化的“以土耳其语/英语为准”提示
- [x] 19. [Phase 4 · 分析] 安装并接入 `@vercel/analytics` 与 `@vercel/speed-insights`（仅公开页面），新增 `src/lib/analytics.ts` 漏斗事件并在报价/车辆选择/预订/WhatsApp 点击处埋点，确保不含 PII
- [x] 20. [Phase 4 · 分析] 核验生产 CSP 是否允许 Vercel Analytics/Speed Insights 上报；如 `connect-src 'self'` 阻断则做最小化放行
- [x] 21. [Phase 5 · 质量] 新增 `eslint.config.mjs` 与 `lint` npm 脚本（Next 15 推荐配置），修复所有 lint 错误
- [x] 22. [Phase 5 · 质量] 让 `BookingFlow` 客户端校验复用 `src/lib/validation.ts` 的 zod schema（或派生子集），移除重复正则
- [x] 23. [Phase 5 · 质量] 新增 `.github/workflows/ci.yml`，在 PR/main 上运行 typecheck、lint、test 与 build（build 使用 Postgres service + `prisma migrate deploy`）
- [x] 24. 编译验证代码并修复语法错误（`npm run typecheck` 与 `npm run build`）
- [x] 25. 编写单元测试（`tests/format.test.ts`、`tests/structured-data.test.ts`、`tests/validation.test.ts`、`tests/whatsapp.test.ts`、`tests/datetime.test.ts`，以及 Modal/LanguageSwitcher 组件测试）
- [x] 26. 执行单元测试并修复单元测试或代码逻辑错误（`npm test` 及相关脚本全部通过）
