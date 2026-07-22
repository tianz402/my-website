## Context

网站已有 Hero Section 和 Navbar，`#projects` 锚点已在 `App.tsx` 中占位（空 `<section>`）。Hero CTA 按钮和 Navbar "项目" 链接均指向 `#projects`。需要将占位 section 替换为实际的项目展示内容。

## Goals / Non-Goals

**Goals:**
- 卡片式网格布局展示项目，响应式列数（1→2→3 列）
- 每张卡片展示截图、项目名称、简介、GitHub 链接
- 鼠标悬浮时卡片轻微上浮 + 阴影增强
- 支持亮/暗模式
- 项目数据使用静态 TypeScript 文件定义，至少 4 个项目
- 所有截图使用 lazy loading

**Non-Goals:**
- 不做项目详情页
- 不做项目搜索/筛选
- 不做卡片入场动画

## Decisions

### 1. 组件拆分

```
src/
├── components/
│   ├── ProjectSection.tsx   ← Section 容器：标题 + 网格 + 暗色适配
│   └── ProjectCard.tsx       ← 单张卡片：截图、名称、简介、GitHub 链接、hover 动效
├── data/
│   └── projects.ts           ← 静态数据：项目列表数组
```

### 2. 项目数据结构

```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  image: string;      // 截图路径
  githubUrl: string;
}
```

### 3. 卡片悬浮微动效

使用 Tailwind `transition` + `hover:` 变体：

- `hover:-translate-y-1` — 轻微上浮 4px
- `hover:shadow-lg` / `hover:shadow-xl` — 阴影增强
- `transition-all duration-300` — 平滑过渡

**替代方案**: CSS `@keyframes` 或 JS 动画库 — 被否决，过度设计。

### 4. 响应式网格

使用 CSS Grid，Tailwind 响应式断点：

```
< 640px  → grid-cols-1     (1 列，全宽卡片)
640-1024 → grid-cols-2     (2 列)
≥ 1024px → grid-cols-3     (3 列)
```

### 5. 项目截图处理

截图放在 `src/assets/projects/` 目录，作为静态资源由 Vite 处理。使用 `<img loading="lazy">` 延迟加载。无截图时显示一个带项目名称首字母的占位色块。

### 6. Section 结构

复用 `#projects` id + `scroll-mt-14 md:scroll-mt-16`（已有），添加 section 标题和描述文字，继承现有 `bg-gray-50 dark:bg-gray-900` 背景。

## Risks / Trade-offs

- **截图文件大小影响首屏**: → 使用 `loading="lazy"` + 适当的图片尺寸（建议 ≤ 800px 宽 WebP/PNG）
- **截图缺失**: → 显示带项目首字母的渐变色占位块
- **GitHub 链接失效**: → 外部链接，不做有效性检查。`target="_blank" rel="noopener noreferrer"`
- **移动端卡片触摸**: → hover 动效在移动端不会触发（触摸无 hover 状态），使用 `@media (hover: hover)` 可选优化，但简单场景不需要

## Open Questions

- 项目具体内容和截图由用户提供，当前使用占位数据
