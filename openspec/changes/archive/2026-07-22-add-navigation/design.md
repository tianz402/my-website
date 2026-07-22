## Context

网站已有 Hero Section（包含 `#projects` 占位锚点）和全局主题系统。需要添加固定顶部导航栏，连接首页、项目、联系我三个区域。当前 `App.tsx` 结构：`<Hero />` + `<section id="projects" />`。

## Goals / Non-Goals

**Goals:**
- 实现 `position: fixed` 顶部导航栏，左侧 Logo/名字，右侧三个导航链接
- 点击链接平滑滚动到对应 section（`#home`、`#projects`、`#contact`）
- 页面滚动超过阈值时导航栏背景出现毛玻璃模糊效果（`backdrop-blur`）
- 导航栏颜色跟随亮/暗模式切换
- 高亮当前视口内可见 section 对应的导航链接

**Non-Goals:**
- 不做搜索
- 不做多级下拉菜单
- 不做登录/注册
- 不做导航栏过渡动画（滑入/淡入）
- 不做移动端汉堡菜单

## Decisions

### 1. 滚动联动背景模糊

使用 `useEffect` + `scroll` 事件监听 `window.scrollY`。超过阈值（建议 50px）时给导航栏添加 `backdrop-blur-md bg-white/70 dark:bg-gray-950/70` 类名，顶部时恢复为透明背景。

**替代方案**: CSS `@supports (animation-timeline: scroll())` — 被否决，浏览器支持度不足。

### 2. 当前 section 高亮（Active Link）

使用 `IntersectionObserver` 监听 `#home`、`#projects`、`#contact` 三个 section。当某个 section 的可见比例超过 50% 时，对应导航链接添加高亮样式（下划线或颜色变化）。

**替代方案**: 基于 scrollY 手动计算 — 被否决，IntersectionObserver 更精确且性能更好。

### 3. 移动端适配

不做汉堡菜单（Out of Scope）。移动端导航链接使用较小字号（`text-sm`），Logo 使用缩写或仅保留名字，保持单行布局。导航栏高度从 `h-16` 缩减到 `h-14`。

### 4. 导航栏 z-index 层级

```
z-50: Navbar（固定顶部，覆盖一切）
z-20: Theme toggle button（当前在 Hero 右上角）
z-10: Hero 内容区
```

Theme toggle 当前在 Hero 内的 `z-20`，navbar 设为 `z-50` 不会冲突（navbar 在 Hero 外部）。

### 5. 滚动行为

使用 `element.scrollIntoView({ behavior: 'smooth' })`，与 Hero 的 CTA 按钮保持一致。

## Risks / Trade-offs

- **导航栏遮挡 Hero 内容**: → 给 `#home` 容器添加 `scroll-margin-top: 4rem`（导航栏高度），确保平滑滚动后内容不被遮挡
- **IntersectionObserver 不支持**: → 回退为所有链接无高亮状态，不影响基本导航功能
- **移动端小屏幕链接拥挤**: → 链接间距和字号使用 Tailwind 响应式断点衰减
- **Theme toggle 当前位置**: → 主题切换按钮目前在 Hero 右上角，导航栏加入后可以考虑移到导航栏中，但不在本次范围

## Open Questions

- Logo 使用文字（"Iris"）还是图标？当前先用文字
