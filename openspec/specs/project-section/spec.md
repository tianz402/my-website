# Project Section

## Purpose

项目展示区，位于 Hero Section 下方，以卡片式网格布局展示个人作品。每张卡片包含项目截图、名称、简介和 GitHub 链接，支持悬浮微动效、亮/暗模式适配和移动端响应式布局。

## Requirements

### Requirement: 项目展示区渲染
系统 SHALL 在 `#projects` section 中渲染项目展示区，包含标题和项目卡片网格。

#### Scenario: 正常渲染
- **GIVEN** 项目数据文件包含至少 4 个项目
- **WHEN** 用户滚动到项目展示区
- **THEN** 展示区包含标题（如"我的项目"）
- **AND** 以卡片网格布局展示所有项目
- **AND** 每个卡片包含项目截图、名称、简介描述和 GitHub 链接

#### Scenario: 空项目列表
- **GIVEN** 项目数据文件为空数组
- **WHEN** 项目展示区渲染
- **THEN** 显示空状态提示文案
- **AND** 不渲染任何卡片

### Requirement: 卡片内容
系统 SHALL 在每个项目卡片中展示项目截图、名称、简介和 GitHub 链接。

#### Scenario: 卡片完整内容
- **GIVEN** 项目数据包含截图路径、名称、简介和 GitHub URL
- **WHEN** 卡片渲染
- **THEN** 顶部显示项目截图
- **AND** 截图下方显示项目名称
- **AND** 名称下方显示简介描述
- **AND** 底部显示 GitHub 链接按钮或图标

#### Scenario: 截图缺失
- **GIVEN** 项目的截图路径无效或截图加载失败
- **WHEN** 卡片渲染
- **THEN** 截图区域显示占位色块（如项目名称首字母或图标）
- **AND** 卡片整体布局不受影响

### Requirement: 悬浮微动效
系统 SHALL 在桌面端鼠标悬浮卡片时触发视觉微动效。

#### Scenario: 鼠标悬浮
- **GIVEN** 用户使用桌面端浏览器（支持 hover）
- **WHEN** 鼠标指针移动到项目卡片上
- **THEN** 卡片轻微上浮（如 `translate-y` 负值）
- **AND** 卡片阴影增强
- **AND** 过渡动画在 300ms 内完成

### Requirement: 响应式布局
系统 SHALL 根据视口宽度调整卡片网格列数。

#### Scenario: 移动端单列
- **GIVEN** 视口宽度 < 640px
- **WHEN** 项目展示区渲染
- **THEN** 卡片以单列排列
- **AND** 卡片宽度占满容器

#### Scenario: 中等屏幕双列
- **GIVEN** 视口宽度在 640px 到 1024px 之间
- **WHEN** 项目展示区渲染
- **THEN** 卡片以两列排列

#### Scenario: 桌面端三列
- **GIVEN** 视口宽度 ≥ 1024px
- **WHEN** 项目展示区渲染
- **THEN** 卡片以三列排列

### Requirement: 暗色模式适配
系统 SHALL 在暗色和亮色模式下使用不同的卡片和文字颜色。

#### Scenario: 暗色模式卡片
- **GIVEN** 当前为暗色模式
- **WHEN** 卡片渲染
- **THEN** 卡片背景为深色（如 `bg-gray-800`）
- **AND** 文字为浅色

#### Scenario: 亮色模式卡片
- **GIVEN** 当前为亮色模式
- **WHEN** 卡片渲染
- **THEN** 卡片背景为浅色（如 `bg-white`）
- **AND** 文字为深色

### Requirement: 图片懒加载
系统 SHALL 对所有项目截图使用懒加载，避免阻塞首屏渲染。

#### Scenario: 图片懒加载
- **GIVEN** 项目展示区包含项目截图
- **WHEN** 页面加载
- **THEN** 项目截图使用 `loading="lazy"` 属性
- **AND** 首屏加载不被截图阻塞
