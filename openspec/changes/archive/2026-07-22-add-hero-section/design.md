## Context

项目当前使用 Vite 默认模板，没有任何业务组件。需要从零搭建 Hero Section，同时建立全局主题系统的基础设施。技术栈：React 19 + TypeScript + Tailwind CSS v4 + Vite 8。无第三方动画库。

## Goals / Non-Goals

**Goals:**
- 实现全屏 Hero Section，居中展示姓名、职业、一句话介绍
- 实现 CSS 渐变底 + Canvas 2D 静态粒子叠加的背景效果
- 建立全局亮/暗模式切换系统，支持手动切换和系统偏好检测
- CTA 按钮锚点跳转到 `#projects`
- 响应式适配移动端

**Non-Goals:**
- 不做粒子动画效果（粒子不移动、不连线、不闪烁）
- 不做导航栏
- 不做后端 API
- 不做 `#projects` 区具体实现

## Decisions

### 1. 组件拆分

```
src/
├── components/
│   ├── Hero.tsx              ← Hero section 主组件
│   └── ParticleCanvas.tsx    ← Canvas 粒子背景（纯展示）
├── context/
│   └── ThemeContext.tsx       ← 全局主题状态 + 切换逻辑
```

**理由**: 粒子背景独立为组件，便于后续复用（如其他 section 的背景装饰）。ThemeContext 放在顶层，之后整个站都可以消费。

### 2. 粒子渲染策略：静态快照而非动画循环

粒子在组件挂载时绘制一帧静态画面（随机位置 + 随机大小 + 固定色相），不启动 `requestAnimationFrame` 循环。主题切换时重新绘制。

**替代方案**: 动画循环持续更新粒子位置 — 被否决，因为用户明确 out-of-scope 不做动画。

### 3. Canvas 尺寸与 DPI 处理

- 使用 `canvas.width = offsetWidth * devicePixelRatio` 设分辨率
- CSS 中保持 `width: 100%; height: 100%` 拉伸
- `useEffect` 中读取容器尺寸，resize 时 debounce 150ms 重建

### 4. 暗色模式实现

使用 Tailwind v4 的 `@custom-variant` 指令配置 class 策略：

```css
@custom-variant dark (&:where(.dark, .dark *));
```

ThemeContext 逻辑：
- 初始化：读取 `localStorage('theme')`，无值则用 `matchMedia('(prefers-color-scheme: dark)')`
- 切换：写入 localStorage + 操作 `<html>` 的 `classList.toggle('dark')`
- 闪烁防护：`index.html` 的 `<head>` 中放一个 inline blocking script，在页面渲染前读取 localStorage 并设置 `dark` class

### 5. CSS 渐变底色

使用 Tailwind 的渐变工具类 + 主题相关颜色：

- 暗色模式：深蓝黑底 → `bg-gradient-to-b from-gray-950 via-blue-950 to-gray-950`
- 亮色模式：浅灰白底 → `bg-gradient-to-b from-white via-blue-50 to-white`

渐变层放在 Canvas 下方（z-index 分层）。

### 6. 粒子颜色随主题

Canvas 绘制时通过 React Context 读取当前 theme，选择调色板：

| 模式 | 粒子填充色 | 背景 |
|------|-----------|------|
| 暗色 | `rgba(6, 182, 212, 0.5)` ~ `rgba(139, 92, 246, 0.4)` 随机 | 透明 |
| 亮色 | `rgba(59, 130, 246, 0.3)` ~ `rgba(37, 99, 235, 0.3)` 随机 | 透明 |

## Risks / Trade-offs

- **Canvas 不支持的极端环境**: → 回退为纯 CSS 渐变，Hero 内容仍然正常显示
- **localStorage 被禁用 (隐私模式)**: → try/catch 包裹读写，失败时回退到每次访问使用系统偏好
- **暗色模式闪烁**: → blocking script 放在 `<head>` 中解决
- **移动端粒子密度**: → 根据屏幕宽度动态调整粒子数量（< 640px: 30 个，≥ 640px: 50 个）
- **#projects 锚点不存在**: → CTA 按钮仅执行 `scrollIntoView`，目标不存在时不做任何事（静默退化）

## Open Questions

- 用户的姓名、职业、介绍文案的具体内容待确认（先用占位文本）
