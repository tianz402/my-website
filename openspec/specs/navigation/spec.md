# Navigation

## Purpose

固定在页面顶部的导航栏，提供全站导航能力。包含 Logo/名字、导航链接（首页、项目、联系我）和主题切换按钮。支持平滑滚动、当前 section 高亮、滚动背景模糊效果、亮/暗模式适配和移动端响应式。

## Requirements

### Requirement: 导航栏固定顶部
系统 SHALL 在页面顶部渲染一个固定定位的导航栏，始终可见且不随页面滚动而移动。

#### Scenario: 导航栏固定展示
- **GIVEN** 用户访问网站任意页面
- **WHEN** 页面渲染完成
- **THEN** 导航栏固定在视口顶部
- **AND** 导航栏宽度占满整个视口宽度

#### Scenario: 页面滚动时导航栏保持固定
- **GIVEN** 导航栏已渲染
- **WHEN** 用户向下滚动页面
- **THEN** 导航栏始终停留在视口顶部，不随内容滚动

### Requirement: Logo 和导航链接
系统 SHALL 在导航栏左侧展示 Logo/名字，右侧展示首页、项目、联系我三个导航链接。

#### Scenario: 桌面端完整布局
- **GIVEN** 视口宽度 ≥ 768px
- **WHEN** 导航栏渲染
- **THEN** 左侧显示 Logo/名字
- **AND** 右侧水平排列三个链接：首页、项目、联系我
- **AND** 链接文字清晰可读

#### Scenario: 移动端紧凑布局
- **GIVEN** 视口宽度 < 768px
- **WHEN** 导航栏渲染
- **THEN** 导航栏高度不超过 `h-14`
- **AND** 链接使用 `text-sm` 字号
- **AND** 所有元素保持在同一行

### Requirement: 导航链接平滑滚动
系统 SHALL 在用户点击导航链接时平滑滚动到对应 section。

#### Scenario: 点击首页链接
- **GIVEN** 页面上存在 id 为 `home` 的元素
- **WHEN** 用户点击导航栏中的"首页"链接
- **THEN** 页面平滑滚动到 `#home` 元素位置

#### Scenario: 点击项目链接
- **GIVEN** 页面上存在 id 为 `projects` 的元素
- **WHEN** 用户点击导航栏中的"项目"链接
- **THEN** 页面平滑滚动到 `#projects` 元素位置

#### Scenario: 点击联系我链接
- **GIVEN** 页面上存在 id 为 `contact` 的元素
- **WHEN** 用户点击导航栏中的"联系我"链接
- **THEN** 页面平滑滚动到 `#contact` 元素位置

#### Scenario: 目标锚点不存在
- **GIVEN** 页面上不存在对应 id 的元素
- **WHEN** 用户点击导航链接
- **THEN** 页面不发生滚动，也不抛出错误

### Requirement: 滚动背景模糊效果
系统 SHALL 在页面滚动超过阈值时为导航栏添加毛玻璃背景模糊效果，回到顶部时恢复透明。

#### Scenario: 滚动超过阈值
- **GIVEN** 导航栏初始背景为透明
- **WHEN** 页面垂直滚动超过 50px
- **THEN** 导航栏背景变为半透明 + 毛玻璃模糊效果（`backdrop-blur`）

#### Scenario: 滚动回顶部
- **GIVEN** 导航栏当前有毛玻璃背景
- **WHEN** 页面滚动回到顶部（scrollY < 50px）
- **THEN** 导航栏背景恢复为透明

### Requirement: 暗色模式适配
系统 SHALL 在暗色和亮色模式下使用不同的导航栏背景颜色，确保文字和链接始终可读。

#### Scenario: 暗色模式导航栏
- **GIVEN** 当前为暗色模式且已滚动超过阈值
- **WHEN** 导航栏渲染
- **THEN** 背景颜色为深色半透明（如 `bg-gray-950/70`）
- **AND** 文字和链接颜色为浅色

#### Scenario: 亮色模式导航栏
- **GIVEN** 当前为亮色模式且已滚动超过阈值
- **WHEN** 导航栏渲染
- **THEN** 背景颜色为浅色半透明（如 `bg-white/70`）
- **AND** 文字和链接颜色为深色

### Requirement: 当前 section 高亮
系统 SHALL 高亮显示用户当前所在 section 对应的导航链接。

#### Scenario: 浏览首页时高亮
- **GIVEN** 用户当前视口内可见 section 为 `#home`
- **WHEN** 导航栏渲染
- **THEN** "首页"链接呈现高亮样式（与其他链接视觉上有区分）

#### Scenario: section 切换时高亮跟随
- **GIVEN** 用户从首页滚动到项目区
- **WHEN** `#projects` 的可见比例超过 50%
- **THEN** 高亮从"首页"链接切换到"项目"链接

#### Scenario: IntersectionObserver 不支持
- **GIVEN** 浏览器不支持 IntersectionObserver
- **WHEN** 导航栏渲染
- **THEN** 所有链接保持默认样式
- **AND** 导航功能不受影响
