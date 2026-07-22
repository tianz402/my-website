## 1. 主题系统基础设施

- [x] 1.1 在 `src/index.css` 中配置 `@custom-variant dark` class 策略，添加暗/亮模式的 CSS 自定义属性（`--color-bg`, `--color-text`）
- [x] 1.2 在 `index.html` 的 `<head>` 中添加 blocking script，防止暗色模式初始化闪烁
- [x] 1.3 创建 `src/context/ThemeContext.tsx`：实现主题状态、切换函数、localStorage 持久化、系统偏好检测、localStorage 异常回退
- [x] 1.4 在 `src/main.tsx` 中用 ThemeProvider 包裹 `<App />`

## 2. Canvas 粒子背景

- [x] 2.1 创建 `src/components/ParticleCanvas.tsx`：渲染全尺寸 Canvas，绘制随机分布的静态圆形粒子
- [x] 2.2 处理 Retina 屏幕 DPI 缩放、窗口 resize（150ms debounce）、移动端粒子数量缩减
- [x] 2.3 读取 ThemeContext 根据当前主题切换粒子颜色色系
- [x] 2.4 添加 Canvas 不支持回退、`aria-hidden="true"` 装饰标记

## 3. Hero Section 主组件

- [x] 3.1 创建 `src/components/Hero.tsx`：实现全屏高度布局（`min-h-dvh`），居中放置姓名、职业、介绍文字，集成 ParticleCanvas 和 ThemeContext
- [x] 3.2 实现 CTA 按钮：点击后平滑滚动到 `#projects`，目标不存在时静默退化
- [x] 3.3 实现响应式文字大小：桌面端 `text-5xl` / `text-xl`，移动端 `text-4xl` / `text-lg`，CTA 触摸目标 ≥ 44px
- [x] 3.4 在 Hero 右上角添加主题切换按钮（svg 图标），调用 ThemeContext 的 toggle 函数
- [x] 3.5 替换 `src/App.tsx` 模板内容为 `<Hero />` 组件和 `#projects` 占位锚点
