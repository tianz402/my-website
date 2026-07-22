# About Section

## Purpose

关于我区域，展示个人照片、3 段个人简介文字和技能/品牌标签列表。支持桌面端左右分栏和移动端上下堆叠的响应式布局，适配亮/暗模式。

## Requirements

### Requirement: 关于我区域渲染
系统 SHALL 在 `#about` section 中渲染关于我区域，包含照片、个人简介和品牌标签。

#### Scenario: 正常渲染
- **GIVEN** 关于我数据包含照片路径、3 段简介文字和标签列表
- **WHEN** 用户滚动到关于我区域
- **THEN** 左侧展示个人照片
- **AND** 右侧展示 3 段简介文字
- **AND** 下方展示品牌标签列表

#### Scenario: 照片缺失
- **GIVEN** 照片路径无效或加载失败
- **WHEN** 关于我区域渲染
- **THEN** 照片区域显示占位图标色块
- **AND** 整体布局不受影响

### Requirement: 响应式布局
系统 SHALL 根据视口宽度切换关于我区域的排版方式。

#### Scenario: 桌面端左右分栏
- **GIVEN** 视口宽度 ≥ 768px
- **WHEN** 关于我区域渲染
- **THEN** 照片和简介文字左右并排显示
- **AND** 照片约占 1/3 宽度，文字约占 2/3 宽度

#### Scenario: 移动端上下堆叠
- **GIVEN** 视口宽度 < 768px
- **WHEN** 关于我区域渲染
- **THEN** 照片在上方，简介文字在下方
- **AND** 照片不超出容器宽度

### Requirement: 品牌标签展示
系统 SHALL 在简介文字下方展示品牌标签列表。

#### Scenario: 标签渲染
- **GIVEN** 数据中包含至少 3 个标签
- **WHEN** 关于我区域渲染
- **THEN** 标签以圆角 pill 样式水平排列
- **AND** 标签超出容器宽度时自动换行

#### Scenario: 空标签列表
- **GIVEN** 数据中标签列表为空
- **WHEN** 关于我区域渲染
- **THEN** 不渲染标签区域
- **AND** 简介区域下方不出现空白

### Requirement: 暗色模式适配
系统 SHALL 在暗色和亮色模式下使用不同的关于我区域配色。

#### Scenario: 暗色模式
- **GIVEN** 当前为暗色模式
- **WHEN** 关于我区域渲染
- **THEN** 背景为深色（`dark:bg-gray-900`）
- **AND** 文字为浅色
- **AND** 标签背景为深色（`dark:bg-gray-800`）

#### Scenario: 亮色模式
- **GIVEN** 当前为亮色模式
- **WHEN** 关于我区域渲染
- **THEN** 背景为浅色（`bg-white`）
- **AND** 文字为深色
- **AND** 标签背景为浅色（`bg-gray-100`）

### Requirement: 照片懒加载
系统 SHALL 对个人照片使用懒加载。

#### Scenario: 照片懒加载
- **GIVEN** 关于我区域包含照片
- **WHEN** 页面加载
- **THEN** 照片使用 `loading="lazy"` 属性
