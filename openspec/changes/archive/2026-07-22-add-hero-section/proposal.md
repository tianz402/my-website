## Why

网站目前使用 Vite 默认模板，没有个人品牌展示内容。Hero Section 是访问者进入网站后的第一印象，需要展示核心身份信息（名字、职业、一句话介绍）并引导用户进入项目区。

## What Changes

- 新增 Hero Section 组件，占据全屏高度，居中展示用户姓名、职业和一句话介绍
- 新增 CTA 按钮，点击后跳转到项目展示区域（`#projects` 锚点）
- 新增 Canvas 粒子背景组件，在 CSS 渐变底色之上叠加动态粒子网络效果
- 新增全局暗色/亮色模式切换基础设施（ThemeContext + toggle），Hero 背景和粒子颜色随主题变化
- 替换 `App.tsx` 中的模板内容为 Hero Section

## Capabilities

### New Capabilities

- `hero-section`: 全屏 Hero 区域，展示姓名、职业、介绍和 CTA 按钮，响应式适配移动端
- `theme-system`: 全局亮/暗模式切换系统，支持手动切换和系统偏好检测，状态持久化到 localStorage
- `particle-background`: Canvas 2D 粒子网络背景，颜色随主题变化，支持 reduced-motion 降级

### Modified Capabilities

<!-- 当前没有已有 spec，无需修改 -->

## Impact

- **新增文件**: `src/components/Hero.tsx`、`src/components/ParticleCanvas.tsx`、`src/context/ThemeContext.tsx`、`src/hooks/useParticles.ts`
- **修改文件**: `src/App.tsx`（替换模板内容）、`src/index.css`（添加暗色模式 class 策略和基础主题变量）
- **依赖**: 无新增第三方依赖，全部使用内置 API（Canvas 2D、React Context、CSS）
- **破坏性变更**: 无。`App.tsx` 中现有模板内容将被替换，但该模板本身不是正式功能

## Out of Scope

- 不做粒子动画（如粒子移动、连线闪烁等动效），仅渲染静态粒子网络帧
- 不做导航栏组件
- 不做后端 API
- 不做项目展示区的具体实现（`#projects` 占位锚点即可）
- 不做用户数据编辑/配置后台
