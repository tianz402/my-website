export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 'my-website',
    name: '个人品牌站',
    description: '基于 React 19 + Vite + TypeScript + Tailwind CSS v4 构建的个人品牌展示网站，支持暗色模式和动态粒子背景。',
    image: '',
    githubUrl: 'https://github.com/iris/my-website',
  },
  {
    id: 'task-manager',
    name: '任务管理面板',
    description: '全栈任务管理应用，支持拖拽排序、标签分类和截止日期提醒，使用 React + Node.js 构建。',
    image: '',
    githubUrl: 'https://github.com/iris/task-manager',
  },
  {
    id: 'weather-app',
    name: '天气预报应用',
    description: '调用 OpenWeather API 的天气预报 SPA，支持城市搜索、5 天预报和响应式布局。',
    image: '',
    githubUrl: 'https://github.com/iris/weather-app',
  },
  {
    id: 'markdown-editor',
    name: 'Markdown 编辑器',
    description: '基于 Monaco Editor 的在线 Markdown 编辑器，支持实时预览、语法高亮和导出 HTML/PDF。',
    image: '',
    githubUrl: 'https://github.com/iris/markdown-editor',
  },
];

export default projects;
