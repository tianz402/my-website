## Why

目前网站只有一个 Hero Section，缺少页面导航能力。访问者无法快速跳转到不同区域（项目、联系方式），也不清楚网站包含哪些内容。导航栏是网站的基础 UI 设施，紧随 Hero 之后实现最为合理。

## What Changes

- 新增固定在页面顶部的导航栏组件，左侧展示 Logo/名字，右侧展示导航链接（首页、项目、联系我）
- 点击导航链接时平滑滚动到对应的 section（`#home`、`#projects`、`#contact`）
- 页面滚动时导航栏背景添加毛玻璃模糊效果（`backdrop-blur`），滚动回顶部时恢复透明
- 导航栏支持亮/暗模式，颜色跟随 ThemeContext 变化
- 在 `App.tsx` 中添加 `#home` id 到 Hero 区域，添加 `#contact` 占位 section
- 移动端适配：导航链接在小屏幕上的呈现方式

## Capabilities

### New Capabilities

- `navigation`: 固定顶部导航栏，包含 Logo、导航链接、滚动联动背景模糊效果、亮/暗模式适配、移动端响应式

### Modified Capabilities

<!-- 现有 spec 无需修改。给 Hero 添加 id、新增 #contact 占位是 App.tsx 的实现细节，不影响 spec 行为。 -->

## Impact

- **新增文件**: `src/components/Navbar.tsx`
- **修改文件**: `src/App.tsx`（添加 `#home` id、`#contact` 占位 section、引入 Navbar）
- **依赖**: 无新增第三方依赖，复用现有 ThemeContext
- **破坏性变更**: 无。`App.tsx` 中在 Hero 外层包裹 `<div id="home">` 并新增 `<Navbar />`，不影响现有行为

## Out of Scope

- 不做搜索功能
- 不做多级下拉菜单
- 不做用户登录和注册
- 不做导航栏动画（如滑入、淡入等过渡动效）
- 不做移动端汉堡菜单（小屏幕直接显示链接，使用较小字号）
