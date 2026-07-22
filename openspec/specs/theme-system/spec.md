# Theme System

## Purpose

全局亮/暗模式切换基础设施。支持手动切换和操作系统偏好自动检测，主题选择持久化到 localStorage，提供无闪烁的页面加载体验。

## Requirements

### Requirement: 系统偏好检测
系统 SHALL 在首次访问时检测用户操作系统的亮/暗模式偏好，并应用对应主题。

#### Scenario: 首次访问且系统偏好为暗色
- **GIVEN** 用户首次访问网站（localStorage 中无 theme 值）
- **AND** 操作系统设置为暗色模式
- **WHEN** 页面加载
- **THEN** 网站以暗色模式渲染
- **AND** `<html>` 元素上存在 `dark` class

#### Scenario: 首次访问且系统偏好为亮色
- **GIVEN** 用户首次访问网站
- **AND** 操作系统设置为亮色模式
- **WHEN** 页面加载
- **THEN** 网站以亮色模式渲染
- **AND** `<html>` 元素上不存在 `dark` class

### Requirement: 手动切换主题
系统 SHALL 提供一个主题切换按钮，允许用户在亮色和暗色模式之间切换。

#### Scenario: 从亮色切换到暗色
- **GIVEN** 当前为亮色模式
- **WHEN** 用户点击主题切换按钮
- **THEN** 网站切换为暗色模式
- **AND** `localStorage` 中存储 `theme = "dark"`

#### Scenario: 从暗色切换到亮色
- **GIVEN** 当前为暗色模式
- **WHEN** 用户点击主题切换按钮
- **THEN** 网站切换为亮色模式
- **AND** `localStorage` 中存储 `theme = "light"`

### Requirement: 主题持久化
系统 SHALL 将用户选择的主题偏好持久化到 localStorage，在后续访问中恢复。

#### Scenario: 恢复已存储的主题
- **GIVEN** 用户之前选择了暗色模式
- **AND** `localStorage` 中 `theme = "dark"`
- **WHEN** 用户再次访问网站
- **THEN** 网站以暗色模式渲染
- **AND** 忽略系统偏好设置

### Requirement: 初始化闪烁防护
系统 SHALL 在页面内容渲染前设置主题 class，防止亮/暗模式切换时的闪烁。

#### Scenario: 暗色模式无闪烁加载
- **GIVEN** 用户之前选择了暗色模式
- **WHEN** 页面加载
- **THEN** 首帧渲染时 `<html>` 上已存在 `dark` class
- **AND** 用户不会看到亮色→暗色的闪烁

### Requirement: localStorage 异常处理
系统 SHALL 在 localStorage 不可用时静默回退，不影响页面正常功能。

#### Scenario: localStorage 被禁用
- **GIVEN** 浏览器隐私模式禁用了 localStorage
- **WHEN** 用户切换主题
- **THEN** 网站不抛出错误
- **AND** 主题切换在当次会话中仍然有效（内存中存储状态）
- **AND** 下次访问时回退到系统偏好检测
