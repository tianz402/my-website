# Hero Section

## Purpose

全屏首屏区域，展示用户核心身份信息（姓名、职业、介绍），引导访问者进入项目展示区。支持亮/暗色模式适配和移动端响应式布局。

## Requirements

### Requirement: Hero 全屏展示
系统 SHALL 在首屏渲染一个占据全视口高度（100dvh）的 Hero Section，垂直水平居中展示内容。

#### Scenario: 正常渲染
- **GIVEN** 用户访问网站首页
- **WHEN** 页面加载完成
- **THEN** Hero Section 占据完整视口高度
- **AND** 姓名、职业、一句话介绍在 Hero 区域内垂直水平居中显示

#### Scenario: 移动端视口高度
- **GIVEN** 用户在移动浏览器中访问网站
- **WHEN** 浏览器地址栏收起或展开
- **THEN** Hero 高度使用 `dvh` 单位自动适应视口变化
- **AND** 内容不发生布局跳动

#### Scenario: 超长文字
- **GIVEN** 用户姓名或介绍文字超过一行
- **WHEN** 文字溢出容器
- **THEN** 文字自动换行，不超出 Hero 区域
- **AND** 不出现水平滚动条

### Requirement: CTA 按钮跳转
系统 SHALL 在 Hero 中提供一个 CTA 按钮，点击后滚动到页面上的 `#projects` 区域。

#### Scenario: 点击跳转到项目区
- **GIVEN** 页面上存在 id 为 `projects` 的元素
- **WHEN** 用户点击 CTA 按钮
- **THEN** 页面平滑滚动到 `#projects` 元素位置

#### Scenario: 目标锚点不存在
- **GIVEN** 页面上不存在 id 为 `projects` 的元素
- **WHEN** 用户点击 CTA 按钮
- **THEN** 页面不发生滚动，也不抛出错误

### Requirement: 响应式文字大小
系统 SHALL 根据视口宽度调整 Hero 中文字的大小，确保在移动端和桌面端均可读。

#### Scenario: 桌面端文字大小
- **GIVEN** 视口宽度 ≥ 768px
- **WHEN** Hero 渲染
- **THEN** 姓名字号 ≥ `text-5xl`，介绍文字字号 ≥ `text-xl`

#### Scenario: 移动端文字大小
- **GIVEN** 视口宽度 < 768px
- **WHEN** Hero 渲染
- **THEN** 姓名字号 ≤ `text-4xl`，介绍文字字号 ≤ `text-lg`
- **AND** CTA 按钮触摸目标 ≥ 44×44px

### Requirement: 暗色模式适配
系统 SHALL 在暗色和亮色模式下分别使用不同的 Hero 背景渐变颜色，确保文字始终可读。

#### Scenario: 暗色模式 Hero 背景
- **GIVEN** 当前主题为暗色模式
- **WHEN** Hero 渲染
- **THEN** 背景为深蓝黑色调 CSS 渐变
- **AND** 文字颜色为浅色（white / gray-100）

#### Scenario: 亮色模式 Hero 背景
- **GIVEN** 当前主题为亮色模式
- **WHEN** Hero 渲染
- **THEN** 背景为浅灰白色调 CSS 渐变
- **AND** 文字颜色为深色（gray-900 / gray-700）
