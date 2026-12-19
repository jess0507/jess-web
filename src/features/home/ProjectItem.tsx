import { useEffect, useRef, useState } from 'react';

interface ProjectItemProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageFit?: 'cover' | 'contain';
  store?: string;
  /** 單欄版面(手機 / 窄視窗)時為 true:卡片捲到畫面中央就顯示標題列。 */
  revealOnCenter?: boolean;
}

/**
 * 專案卡片:hover 時底部浮現半透明標題列(對應 ProjectItem + ProjectCover)。
 * 寬度由外層 grid 決定,高度以固定比例(7:5)推算,讓每張卡片大小一致。
 */
export function ProjectItem({
  title,
  subtitle,
  imageUrl,
  imageFit = 'cover',
  store = '',
  revealOnCenter = false,
}: ProjectItemProps) {
  const [hovering, setHovering] = useState(false);
  const [centered, setCentered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // 單欄版面或觸控裝置(沒有 hover):卡片捲動到畫面垂直中線時,視同 hover 顯示標題列。
  useEffect(() => {
    const el = rootRef.current;
    const touch = window.matchMedia('(hover: none)').matches;
    if (!el || !(revealOnCenter || touch)) {
      setCentered(false);
      return;
    }
    // rootMargin 把觀察範圍縮成畫面正中央的一條水平線,同時間最多只有一張卡片跨過它。
    const observer = new IntersectionObserver(
      ([entry]) => setCentered(entry.isIntersecting),
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealOnCenter]);

  const active = hovering || centered;

  return (
    <div
      ref={rootRef}
      className="relative aspect-[7/5] w-full overflow-hidden bg-brandgrey-100"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* cover:填滿卡片並靠上對齊,保留頂部標題區;contain:直式截圖等比例完整顯示,兩側留底色 */}
      <img
        src={imageUrl}
        alt={title}
        className={`h-full w-full ${
          imageFit === 'contain' ? 'object-contain' : 'object-cover object-top'
        }`}
        loading="lazy"
      />

      {/* hover、鍵盤 focus(外層 button 的 group)或在觸控裝置捲到畫面中央時由下方滑入並淡入的標題列 */}
      <div
        className={`absolute inset-x-0 bottom-0 flex h-1/3 items-center bg-black/80 px-4 transition-all duration-300 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${
          active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        {/* 左側白色指示線,hover 時展開 */}
        <span
          className={`mr-4 h-px bg-white transition-all duration-700 ease-out group-focus-visible:w-6 ${
            active ? 'w-6' : 'w-0'
          }`}
        />
        <div className="flex flex-col justify-center text-left">
          <span className="font-mono text-base font-bold text-white">
            {title}
          </span>
          <span className="mt-1 font-mono text-base font-bold text-white">
            {/* 有上架公開商店時接在類型後面,例如「Android App · Google Play」 */}
            {store ? `${subtitle} · ${store}` : subtitle}
          </span>
        </div>
      </div>
    </div>
  );
}
