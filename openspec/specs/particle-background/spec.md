# Particle Background

## Purpose

Canvas 2D 粒子网络背景组件，在 Hero Section 的 CSS 渐变底色之上叠加动态粒子效果。粒子缓慢漂移，近距离粒子之间以半透明连线相连，颜色随亮/暗模式切换，支持 reduced-motion 无障碍降级。

## Requirements

### Requirement: Canvas 粒子背景渲染
系统 SHALL 在 Hero Section 背景层渲染一个 Canvas 2D 粒子画布，显示随机分布的圆形粒子。

#### Scenario: 粒子正常渲染
- **GIVEN** 浏览器支持 Canvas 2D
- **WHEN** Hero Section 挂载
- **THEN** Canvas 元素覆盖整个 Hero 区域
- **AND** Canvas 上渲染了随机分布的半透明圆形粒子

#### Scenario: Canvas 不支持
- **GIVEN** 浏览器不支持 Canvas
- **WHEN** Hero Section 挂载
- **THEN** 不渲染 Canvas 元素
- **AND** Hero 仅显示 CSS 渐变背景（功能正常）

### Requirement: 粒子密度响应式
系统 SHALL 根据视口宽度调整粒子数量。

#### Scenario: 移动端粒子数量
- **GIVEN** 视口宽度 < 640px
- **WHEN** 粒子背景渲染
- **THEN** 粒子数量不超过 30 个

#### Scenario: 桌面端粒子数量
- **GIVEN** 视口宽度 ≥ 640px
- **WHEN** 粒子背景渲染
- **THEN** 粒子数量不超过 50 个

### Requirement: 粒子颜色跟随主题
系统 SHALL 在暗色和亮色模式下使用不同的粒子颜色。

#### Scenario: 暗色模式粒子颜色
- **GIVEN** 当前为暗色模式
- **WHEN** 粒子背景渲染
- **THEN** 粒子使用青色到紫色系半透明颜色

#### Scenario: 亮色模式粒子颜色
- **GIVEN** 当前为亮色模式
- **WHEN** 粒子背景渲染
- **THEN** 粒子使用蓝色到靛色系半透明颜色

#### Scenario: 主题切换时重新绘制
- **GIVEN** 粒子背景已渲染
- **WHEN** 用户切换亮/暗模式
- **THEN** Canvas 清除并重新绘制，粒子颜色更新为新主题对应的色系

### Requirement: Retina 屏幕适配
系统 SHALL 在高 DPI 屏幕上以设备原生分辨率渲染 Canvas，避免模糊。

#### Scenario: 2x Retina 屏幕
- **GIVEN** 设备 `devicePixelRatio = 2`
- **WHEN** 粒子背景渲染
- **THEN** Canvas 分辨率 = 容器尺寸 × 2
- **AND** 粒子边缘清晰无模糊

### Requirement: 窗口尺寸变化响应
系统 SHALL 在浏览器窗口大小变化时重新适配 Canvas 尺寸。

#### Scenario: 窗口 resize
- **GIVEN** 粒子背景已渲染
- **WHEN** 用户调整浏览器窗口大小（debounce 150ms 后触发）
- **THEN** Canvas 尺寸更新为新容器大小
- **AND** 粒子重新随机分布填充新画布

### Requirement: 可访问性
系统 SHALL 将 Canvas 标记为纯装饰元素，不影响屏幕阅读器用户。

#### Scenario: 屏幕阅读器
- **GIVEN** 用户使用屏幕阅读器
- **WHEN** 阅读器解析 Hero Section
- **THEN** Canvas 元素被标记为 `aria-hidden="true"`
- **AND** Hero 的文字内容仍可被正常朗读
