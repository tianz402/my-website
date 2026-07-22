## 1. 导航栏组件

- [x] 1.1 创建 `src/components/Navbar.tsx`：实现固定顶部布局（`fixed top-0 z-50`），左侧 Logo/名字，右侧三个导航链接（首页、项目、联系我）
- [x] 1.2 实现导航链接点击平滑滚动：`scrollIntoView({ behavior: 'smooth' })`，目标不存在时静默退化
- [x] 1.3 实现滚动联动背景模糊：监听 `window.scrollY`，超过 50px 添加 `backdrop-blur-md` + 半透明背景，回到顶部恢复透明
- [x] 1.4 实现当前 section 高亮：使用 `IntersectionObserver` 监听 `#home`/`#projects`/`#contact`，可见比例 > 50% 时高亮对应链接，不支持时回退为无高亮
- [x] 1.5 实现暗色/亮色模式适配和移动端响应式字号

## 2. App 集成

- [x] 2.1 在 `App.tsx` 中添加 `<Navbar />` 组件，给 Hero 外层包裹 `id="home"`，添加 `#contact` 占位 section
- [x] 2.2 给 `#home`、`#projects`、`#contact` 添加 `scroll-margin-top` 防止被固定导航栏遮挡
