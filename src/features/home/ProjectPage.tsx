import { usePortfolio } from '@/data/PortfolioContext';
import { logEvent } from '@/services/analytics';
import { openUrlLink } from '@/lib/utils';
import { ProjectItem } from './ProjectItem';
import type { ContentLayout } from './useContentLayout';

/** 版面尚未算出(預渲染 / 掛載前)時的格線:固定欄寬、放不下就換行,手機則滿版。 */
const FALLBACK_COLUMNS = 'repeat(auto-fill, min(100%, 380px))';

interface ProjectPageProps {
  /** 首頁共用版面;null 表示尚未算出。 */
  layout: ContentLayout | null;
}

/**
 * 專案清單:一排最多三個,寬度不夠時減為兩個或一個,卡片本身不縮小(對應 ProjectPage)。
 * 欄數與卡片寬度由 useContentLayout 決定,格線總寬剛好等於首頁的共用內容寬度。
 */
export function ProjectPage({ layout }: ProjectPageProps) {
  const { data } = usePortfolio();

  const handleClick = (title: string, link: string) => {
    logEvent('project_clicked', { project_title: title, project_link: link });
    openUrlLink(link);
  };

  // 兩欄以上用固定卡片寬度;只放得下一張時撐滿內容寬度(手機 / 窄視窗)
  const gridTemplateColumns = !layout
    ? FALLBACK_COLUMNS
    : layout.columns > 1
      ? `repeat(${layout.columns}, ${layout.cardWidth}px)`
      : 'minmax(0, 1fr)';

  return (
    <div className="grid gap-8" style={{ gridTemplateColumns }}>
      {data.projects.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => handleClick(project.title, project.link)}
          className="group block w-full cursor-pointer"
        >
          <ProjectItem
            title={project.title}
            subtitle={project.subtitle}
            imageUrl={project.imageUrl}
            imageFit={project.imageFit}
            store={project.store}
            revealOnCenter={layout?.columns === 1}
          />
        </button>
      ))}
    </div>
  );
}
