## Why

Hero Section 的 CTA 按钮指向 `#projects`，但目前该区域只是一个空占位 section。需要实现项目展示区，让访问者可以看到个人作品，并通过 GitHub 链接深入了解。这是个人品牌站的核心内容区域。

## What Changes

- 新增项目展示区 Section，位于 Hero 下方，替代当前的 `#projects` 占位
- 卡片式网格布局展示项目，每张卡片包含：项目截图、项目名称、简介描述、GitHub 链接
- 使用静态数据文件定义至少 4 个项目（无需 CMS 或 API）
- 卡片鼠标悬浮时触发微动效（如轻微上浮 + 阴影变化）
- 项目区支持亮/暗模式适配
- Hero 的 CTA 按钮已指向 `#projects`，无需修改

## Capabilities

### New Capabilities

- `project-section`: 项目展示区，卡片式网格布局，展示项目截图、名称、简介和 GitHub 链接，支持悬浮微动效、亮/暗模式适配、移动端响应式

### Modified Capabilities

<!-- Hero CTA 已有 `#projects` 锚点跳转，nav 链接也已配置，无需修改现有 spec -->

## Impact

- **新增文件**: `src/components/ProjectSection.tsx`、`src/components/ProjectCard.tsx`、`src/data/projects.ts`
- **修改文件**: `src/App.tsx`（将 `#projects` 空占位替换为 `<ProjectSection />`）
- **依赖**: 无新增第三方依赖，项目截图为本地静态图片（`src/assets/projects/`）
- **破坏性变更**: 无。`#projects` 的 id 和 `scroll-margin-top` 保持不变，Hero CTA 和 Nav 链接无需修改

## Out of Scope

- 不做项目详情页
- 不做项目搜索/筛选功能
- 不做项目数据编辑后台
- 不做卡片入场动画（仅在 hover 时有微动效）
