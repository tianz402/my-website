import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

interface NavLink {
  label: string;
  target: string;
}

const NAV_LINKS: NavLink[] = [
  { label: '首页', target: '#home' },
  { label: '项目', target: '#projects' },
  { label: '联系我', target: '#contact' },
];

function scrollToSection(target: string) {
  const el = document.querySelector(target);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  // 目标不存在时静默退化
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // 滚动监听：背景模糊切换
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // 初始检查
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // IntersectionObserver：当前 section 高亮
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      // 不支持时静默回退，无高亮
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { threshold: 0.5 },
    );

    const targets = NAV_LINKS.map((l) => document.querySelector(l.target)).filter(Boolean) as Element[];
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const isDark = theme === 'dark';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-14 md:h-16 flex items-center ${
        scrolled
          ? `backdrop-blur-md ${
              isDark ? 'bg-gray-950/70 shadow-[0_1px_0_rgba(255,255,255,0.05)]' : 'bg-white/70 shadow-[0_1px_0_rgba(0,0,0,0.05)]'
            }`
          : 'bg-transparent'
      }`}
      aria-label="主导航"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Logo / 名字 */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#home');
          }}
          className={`text-lg md:text-xl font-bold tracking-tight transition-colors ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}
        >
          Iris
        </a>

        {/* 导航链接 */}
        <ul className="flex items-center gap-4 sm:gap-6" role="list">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.target;
            return (
              <li key={link.target}>
                <a
                  href={link.target}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.target);
                  }}
                  className={`text-sm md:text-base font-medium transition-colors ${
                    isActive
                      ? isDark
                        ? 'text-cyan-400'
                        : 'text-blue-600'
                      : isDark
                        ? 'text-gray-400 hover:text-gray-200'
                        : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          {/* 主题切换按钮 */}
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? '切换到亮色模式' : '切换到暗色模式'}
              className={`rounded-lg p-1.5 transition-colors ${
                isDark
                  ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
              }`}
            >
              {isDark ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
