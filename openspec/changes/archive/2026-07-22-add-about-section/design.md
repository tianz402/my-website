## Context

网站已有 Hero、项目展示区，`#contact` 仍为空占位。需要在项目区和联系区之间插入"关于我"区域。当前 `App.tsx` 结构：`#home` → `#projects` → `#contact`。

## Goals / Non-Goals

**Goals:**
- 左侧照片 + 右侧 3 段简介文字的双栏布局（桌面端），移动端上下堆叠
- 下方技能/品牌标签云，pill 样式
- 照片懒加载 + 加载失败回退
- 支持亮/暗模式

**Non-Goals:**
- 不做联系我表单
- 不做照片轮播
- 不做标签交互（点击筛选等）

## Decisions

### 1. 组件拆分

```
src/
├── components/
│   └── AboutSection.tsx   ← 单文件：照片 + 简介 + 标签
├── data/
│   └── about.ts           ← 静态数据：简介段落 + 标签列表
```

与 ProjectSection 不同，About 内容少且内聚，不需要拆分成多个组件文件。

### 2. 数据结构

```typescript
interface AboutData {
  photo: string;            // 照片路径
  paragraphs: string[];     // 3 段简介
  tags: string[];           // 品牌标签
}
```

### 3. 响应式布局

```
桌面端 (≥ 768px):              移动端 (< 768px):
┌────────┬─────────────────┐    ┌──────────────┐
│        │  简介第 1 段    │    │    照片      │
│  照片  │  简介第 2 段    │    ├──────────────┤
│        │  简介第 3 段    │    │  简介第 1 段 │
└────────┴─────────────────┘    │  简介第 2 段 │
┌──────────────────────────┐    │  简介第 3 段 │
│  [标签] [标签] [标签]    │    ├──────────────┤
└──────────────────────────┘    │ [标签] [标签] │
                                └──────────────┘
```

Tailwind: `flex flex-col md:flex-row` + 照片 `md:w-1/3` + 文字 `md:w-2/3`。

### 4. 照片处理

`<img loading="lazy">` + `onError` 回退 → 显示一个带用户图标的占位色块。照片放在 `src/assets/`。

### 5. 标签样式

圆角 pill：`rounded-full px-4 py-1.5`，暗/亮配色：

- 亮色：`bg-gray-100 text-gray-700`
- 暗色：`bg-gray-800 text-gray-300`

### 6. 锚点位置

使用 `#about`，section 添加 `scroll-mt-14 md:scroll-mt-16` 与现有导航栏高度保持一致。插入在 `#projects` 和 `#contact` 之间。

## Risks / Trade-offs

- **照片缺失**: → 显示占位图标色块
- **简介段落数不是 3**: → 代码用 `map` 渲染，自动适配任意段落数
- **标签过多**: → `flex-wrap` 自动换行，不会溢出

## Open Questions

- 照片和简介文字的具体内容待用户提供（当前使用占位数据）
