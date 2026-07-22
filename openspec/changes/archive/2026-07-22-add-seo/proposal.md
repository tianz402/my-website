## Why

网站当前使用默认的 `my-website` 标题，缺少 meta description、Open Graph 标签和 robots.txt，搜索引擎无法正确索引页面内容，社交平台分享时也缺少预览卡片。网站内容基本完成后，SEO 优化是让个人品牌站被发现的关键步骤。

## What Changes

- 更新 `index.html`：设置描述性 `<title>`、`<meta name="description">`、Open Graph 标签（`og:title`、`og:description`、`og:image`、`og:type`）
- 修改 `lang` 属性从 `en` 为 `zh-CN`（网站内容为中文）
- 审查并修正现有组件的语义化 HTML 问题
- 添加 `public/robots.txt`，允许 Google 爬虫索引全站

## Capabilities

### New Capabilities

- `seo`: 搜索引擎优化基础，包括 meta 标签（title/description/OG）、语义化 HTML 规范、robots.txt 爬虫规则

### Modified Capabilities

<!-- 无现有 spec 需要修改 -->

## Impact

- **新增文件**: `public/robots.txt`
- **修改文件**: `index.html`（meta 标签、lang 属性、OG 标签）
- **可能修改**: 现有组件（语义化 HTML 审查修正）
- **依赖**: 无新增第三方依赖
- **破坏性变更**: 无

## Out of Scope

- 不做结构化数据（JSON-LD / Schema.org）
- 不做 sitemap.xml
- 不做 Google Analytics / 统计脚本
- 不做 RSS / Atom feed
