import projects from '../data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectSection() {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-lg">暂无项目展示</p>
        <p className="mt-1 text-gray-400 dark:text-gray-500 text-sm">项目数据正在准备中，敬请期待。</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-20">
      {/* 标题区 */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          我的项目
        </h2>
        <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          这里是我参与和独立开发的一些项目作品。
        </p>
      </div>

      {/* 卡片网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
