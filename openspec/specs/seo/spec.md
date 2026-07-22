# SEO

## Purpose

搜索引擎优化（SEO）和社交身份支持。通过 Meta 标签、Open Graph 协议、robots.txt 爬虫规则和语义化 HTML 确保网站在搜索结果和社交平台上有正确的内容呈现。

## Requirements

### Requirement: 页面标题和描述
系统 SHALL 在 HTML `<head>` 中设置描述性的 `<title>` 和 `<meta name="description">` 标签。

#### Scenario: 页面标题
- **GIVEN** 搜索引擎爬虫或浏览器访问网站
- **WHEN** 读取页面 `<head>`
- **THEN** `<title>` 包含品牌名和职业标识
- **AND** `<meta name="description">` 包含站点简介

### Requirement: Open Graph 社交标签
系统 SHALL 在 `<head>` 中设置 Open Graph 标签，用于社交平台分享预览。

#### Scenario: 社交分享
- **GIVEN** 用户在社交平台粘贴网站链接
- **WHEN** 平台爬取页面 OG 标签
- **THEN** `og:title` 和 `og:description` 正确渲染预览卡片
- **AND** `og:type` 为 `website`

### Requirement: 页面语言声明
系统 SHALL 在 `<html>` 上声明正确的 `lang` 属性。

#### Scenario: 语言识别
- **GIVEN** 网站内容主要为中文
- **WHEN** 浏览器或辅助技术读取 `<html>` 标签
- **THEN** `lang` 属性值为 `zh-CN`

### Requirement: robots.txt 爬虫规则
系统 SHALL 在站点根目录提供 `robots.txt` 文件，允许搜索引擎爬取。

#### Scenario: Google 爬虫索引
- **GIVEN** Googlebot 访问根路径 `/robots.txt`
- **WHEN** 读取文件内容
- **THEN** `User-agent: *` 规则为 `Allow: /`
- **AND** 爬虫可以正常索引全站页面

### Requirement: 语义化 HTML
系统 SHALL 使用语义化 HTML5 标签构建页面结构。

#### Scenario: 页面结构语义化
- **GIVEN** 网页渲染完成
- **WHEN** 检查 DOM 结构
- **THEN** 导航区域使用 `<nav>` 标签
- **AND** 内容区域使用 `<section>` 标签
- **AND** 独立内容块（如项目卡片）使用 `<article>` 标签
- **AND** 标题层级（`h1`-`h6`）合理递进，无跳级

#### Scenario: 图标和装饰元素无障碍
- **GIVEN** 页面包含图标 SVG 元素
- **WHEN** 屏幕阅读器解析页面
- **THEN** 装饰性图标标记 `aria-hidden="true"`
- **AND** 功能性图标（如链接图标）有适当的文本说明
