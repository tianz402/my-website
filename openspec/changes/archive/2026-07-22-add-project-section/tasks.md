## 1. 项目数据与卡片组件

- [x] 1.1 创建 `src/data/projects.ts`：定义 `Project` 接口和至少 4 条占位项目数据（名称、简介、GitHub 链接、截图路径）
- [x] 1.2 创建 `src/components/ProjectCard.tsx`：实现单张卡片组件，包含截图（含缺失回退）、名称、简介、GitHub 链接、hover 上浮微动效、暗/亮模式配色

## 2. 项目展示区与 App 集成

- [x] 2.1 创建 `src/components/ProjectSection.tsx`：实现 Section 容器，包含标题、响应式卡片网格（1/2/3 列）、空列表状态、暗/亮模式背景
- [x] 2.2 更新 `src/App.tsx`：将 `#projects` 空占位 section 替换为 `<ProjectSection />`，保留 id 和 scroll-margin-top
