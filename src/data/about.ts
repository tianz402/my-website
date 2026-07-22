export interface AboutData {
  photo: string;
  paragraphs: string[];
  tags: string[];
}

const about: AboutData = {
  photo: '',
  paragraphs: [
    '我是一名热爱技术的全栈工程师，专注于 React 生态与前端工程化。从大学时代起，我就对构建优雅的用户界面充满热情，喜欢将复杂的技术问题转化为简洁直观的产品体验。',
    '在过去的几年里，我参与了多个大型项目的架构设计与开发，积累了丰富的前后端协同经验。我相信好的代码应该像好的文字一样——清晰、简洁、自解释。技术只是手段，解决真实问题才是目的。',
    '工作之余，我喜欢探索新技术、写技术博客、参与开源项目。我相信持续学习和分享是工程师成长的核心驱动力。如果你对我的工作感兴趣，欢迎通过 GitHub 与我交流。',
  ],
  tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', '前端工程化', '开源', '技术写作'],
};

export default about;
