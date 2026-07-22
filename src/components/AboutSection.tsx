import { useState } from 'react';
import about from '../data/about';

function PhotoPlaceholder() {
  return (
    <div
      className="w-48 h-48 md:w-full md:h-auto md:aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth={1.5}
        className="w-16 h-16 opacity-60"
        aria-hidden="true"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  );
}

export default function AboutSection() {
  const [imgError, setImgError] = useState(!about.photo);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-20">
      {/* 标题 */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          关于我
        </h2>
        <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          技术背景与个人理念
        </p>
      </div>

      {/* 照片 + 简介 */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        {/* 照片 */}
        <div className="flex-shrink-0">
          {imgError ? (
            <PhotoPlaceholder />
          ) : (
            <img
              src={about.photo}
              alt="个人照片"
              loading="lazy"
              className="w-48 h-48 md:w-56 md:h-56 rounded-2xl object-cover shadow-lg"
              onError={() => setImgError(true)}
            />
          )}
        </div>

        {/* 简介 */}
        <div className="flex-1 space-y-4">
          {about.paragraphs.map((text, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              {text}
            </p>
          ))}
        </div>
      </div>

      {/* 品牌标签 */}
      {about.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {about.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full px-4 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
