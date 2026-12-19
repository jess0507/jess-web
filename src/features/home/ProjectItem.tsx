import { useState } from 'react';

interface ProjectItemProps {
  title: string;
  subtitle: string;
  imageUrl: string;
}

/**
 * 專案卡片:hover 時底部浮現半透明標題列(對應 ProjectItem + ProjectCover)。
 * 寬度由外層 grid 決定,高度以固定比例(7:5)推算,讓每張卡片大小一致。
 */
export function ProjectItem({ title, subtitle, imageUrl }: ProjectItemProps) {
  const [hovering, setHovering] = useState(false);

  return (
    <div
      className="relative aspect-[7/5] w-full overflow-hidden bg-brandgrey-100"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* object-cover + 靠上對齊:各張截圖比例略有差異,統一填滿卡片並保留頂部標題區 */}
      <img
        src={imageUrl}
        alt={title}
        className="h-full w-full object-cover object-top"
        loading="lazy"
      />

      {/* hover 時由下方滑入並淡入的標題列 */}
      <div
        className={`absolute inset-x-0 bottom-0 flex h-1/3 items-center bg-black/80 px-4 transition-all duration-300 ${
          hovering ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        {/* 左側白色指示線,hover 時展開 */}
        <span
          className={`mr-4 h-px bg-white transition-all duration-700 ease-out ${
            hovering ? 'w-6' : 'w-0'
          }`}
        />
        <div className="flex flex-col justify-center text-left">
          <span className="font-mono text-base font-bold text-white">
            {title}
          </span>
          <span className="mt-1 font-mono text-base font-bold text-white">
            {subtitle}
          </span>
        </div>
      </div>
    </div>
  );
}
