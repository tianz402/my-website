## Context

网站基于 Vite + React，入口 HTML 为根目录 `index.html`，`public/` 目录放置静态资源（构建时原样复制到输出目录）。GitHub Pages 部署在 `iris.github.io/my-website/`。

## Goals / Non-Goals

**Goals:**
- 设置 `<title>` 为个人品牌名称
- 添加 `<meta name="description">` 用于搜索结果摘要
- 添加 Open Graph 标签（`og:title`、`og:description`、`og:type`）用于社交分享预览
- 修正 `lang` 属性为 `zh-CN`
- 审查现有组件语义化，确保正确使用 HTML5 语义标签（`<nav>`、`<section>`、`<article>`、`<h1>`-`<h6>` 层级）
- 添加 `robots.txt` 允许 Googlebot 全站爬取

**Non-Goals:**
- 不做结构化数据（JSON-LD）
- 不做 sitemap.xml
- 不做 Google Analytics
- 不做 RSS feed

## Decisions

### 1. Meta 标签值

```html
<title>Iris — 全栈工程师 | 个人品牌站</title>
<meta name="description" content="Iris 的个人品牌网站，专注于 React 生态与前端工程化。探索我的项目作品与技术理念。" />
```

Open Graph:
```html
<meta property="og:title" content="Iris — 全栈工程师" />
<meta property="og:description" content="Iris 的个人品牌网站，专注于 React 生态与前端工程化。" />
<meta property="og:type" content="website" />
```

### 2. robots.txt

```txt
User-agent: *
Allow: /
Sitemap: https://iris.github.io/my-website/sitemap.xml
```

Allow 所有爬虫，注明 sitemap 位置（为未来留好接口）。

### 3. 语义化 HTML 审查清单

| 检查项 | 当前状态 (预估) |
|--------|----------------|
| `<h1>`-`<h6>` 层级递进 | Hero 有 `<h1>`，后续 section 用 `<h2>` |
| `<nav>` 标签 | Navbar 已使用 `<nav>` |
| `<section>` 标签 | 各区域已使用 `<section>` |
| `<article>` 标签 | ProjectCard 已使用 `<article>` |
| `aria-label` | 导航和 section 已有 |
| `alt` 属性 | 图片需审查 |
| `lang` 属性 | 当前 `en` → 改为 `zh-CN` |

### 4. 无 JS 框架路由变更

这是纯静态 HTML/CSS 和文件添加，不涉及 React 组件逻辑变更。

## Risks / Trade-offs

- **`og:image` 缺失**: → OG 标签暂时不包含 `og:image`（无社交卡片图片），分享时仅显示文字摘要。后续可补充一张 1200×630 的社交卡片图
- **中文 `lang` 对搜索引擎影响**: → 仅正面影响，Google 能正确识别中文页面

## Open Questions

- 无
