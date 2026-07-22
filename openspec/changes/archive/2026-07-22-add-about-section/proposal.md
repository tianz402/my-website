## Why

网站目前展示了项目作品，但缺少"关于我"的个人介绍。访问者希望了解背后的人——技能背景、技术理念和个人风格。关于我区域是建立信任和连接的关键，紧随项目展示之后实现。

## What Changes

- 新增"关于我" Section，位于项目展示区下方，含锚点 `#about`
- 左侧展示个人照片（支持懒加载和缺失回退），右侧展示 3 段个人简介文字
- 下方展示技能/品牌标签列表（标签云），使用圆角 pill 样式
- 响应式布局：桌面端左右分栏，移动端上下堆叠
- 支持亮/暗模式配色
- 照片使用 `loading="lazy"` 懒加载

## Capabilities

### New Capabilities

- `about-section`: 关于我区域，左侧照片 + 右侧简介文字 + 下方品牌标签，响应式布局，亮/暗模式适配

### Modified Capabilities

<!-- 无需修改现有 spec -->

## Impact

- **新增文件**: `src/components/AboutSection.tsx`，`src/data/about.ts`
- **修改文件**: `src/App.tsx`（在 `#projects` 和 `#contact` 之间插入 `#about` section）
- **依赖**: 无新增第三方依赖
- **破坏性变更**: 无。仅新增内容区域，不影响现有 Hero、Navbar、ProjectSection

## Out of Scope

- 不做联系我表单
- 不做照片轮播/多图切换
- 不做标签点击筛选
