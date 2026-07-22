import ParticleCanvas from './ParticleCanvas';

function scrollToProjects() {
  const target = document.getElementById('projects');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
  // 目标不存在时静默退化，不做任何操作
}

export default function Hero() {
  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden">
      {/* CSS 渐变底色 */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50 to-white dark:from-gray-950 dark:via-blue-950 dark:to-gray-950" />

      {/* Canvas 粒子覆盖层 */}
      <ParticleCanvas />

      {/* 内容区 */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Iris
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-400">
          全栈工程师
        </p>

        <p className="mt-3 text-base sm:text-lg text-gray-500 dark:text-gray-500 max-w-md">
          热爱构建优雅的技术产品，专注于 React 生态与前端工程化。
        </p>

        <button
          type="button"
          onClick={scrollToProjects}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 dark:focus-visible:outline-gray-100 min-h-[44px] min-w-[44px]"
        >
          查看我的项目
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

    </section>
  );
}
