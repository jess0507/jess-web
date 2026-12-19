import { useEffect, useState } from 'react';
import { usePortfolio } from '@/data/PortfolioContext';
import { logEvent } from '@/services/analytics';
import { openUrlLink } from '@/lib/utils';
import { ProjectItem } from './ProjectItem';

/** 一排最多幾個。 */
const MAX_COLUMNS = 3;
/** 卡片寬度下限 / 上限(px),以及螢幕寬度未知(預渲染)時的預設值。 */
const MIN_CARD_WIDTH = 350;
const MAX_CARD_WIDTH = 560;
const DEFAULT_CARD_WIDTH = 380;
/** 卡片間距(px),需與下方 gap-8 (2rem) 一致。 */
const GAP = 32;
/** 內容區佔視窗寬度的比例:桌機左右 padding 各 8vw(見 HomePage)。 */
const CONTENT_RATIO = 0.84;

/**
 * 依「螢幕」寬度(不是視窗寬度)算出固定的卡片寬度:視窗全螢幕時剛好排滿 MAX_COLUMNS 個。
 * 因為不跟著視窗變化,視窗縮小時卡片大小不變,放不下就自動少排一個。
 * 多扣 8px 是留給直向捲軸的餘裕,避免全螢幕時差幾 px 而掉成兩個。
 */
function cardWidthForScreen(screenWidth: number): number {
  const fit =
    (screenWidth * CONTENT_RATIO - GAP * (MAX_COLUMNS - 1)) / MAX_COLUMNS - 8;
  return Math.round(Math.min(MAX_CARD_WIDTH, Math.max(MIN_CARD_WIDTH, fit)));
}

/** 專案清單:一排最多三個,寬度不夠時自動減為兩個或一個(對應 ProjectPage)。 */
export function ProjectPage() {
  const { data } = usePortfolio();
  const [cardWidth, setCardWidth] = useState(DEFAULT_CARD_WIDTH);

  // 螢幕寬度只有瀏覽器端才知道,掛載後再套用(預渲染時先用預設值)
  useEffect(() => {
    setCardWidth(cardWidthForScreen(window.screen.width));
  }, []);

  const handleClick = (title: string, link: string) => {
    logEvent('project_clicked', { project_title: title, project_link: link });
    openUrlLink(link);
  };

  return (
    <div
      className="grid gap-8"
      style={{
        // 固定欄寬 + auto-fill:欄數由容器寬度決定;min(100%, ...) 讓手機改為滿版、不會橫向捲動
        gridTemplateColumns: `repeat(auto-fill, min(100%, ${cardWidth}px))`,
        // 超寬螢幕(卡片已達上限)時也不會排到第 MAX_COLUMNS + 1 個
        maxWidth: cardWidth * MAX_COLUMNS + GAP * (MAX_COLUMNS - 1),
      }}
    >
      {data.projects.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => handleClick(project.title, project.link)}
          className="block w-full cursor-pointer"
        >
          <ProjectItem
            title={project.title}
            subtitle={project.subtitle}
            imageUrl={project.imageUrl}
          />
        </button>
      ))}
    </div>
  );
}
