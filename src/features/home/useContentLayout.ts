import { useEffect, useState } from 'react';

/** 專案卡片一排最多幾個。 */
const MAX_COLUMNS = 3;
/** 卡片寬度下限 / 上限(px)。 */
const MIN_CARD_WIDTH = 350;
const MAX_CARD_WIDTH = 560;
/** 卡片間距(px),需與 ProjectPage 的 gap-8 (2rem) 一致。 */
export const CARD_GAP = 32;
/** 頁面左右留白各 5vw(需與 HomePage 的 px-[5vw] 一致),內容最多佔視窗寬度的 90%。 */
const AVAILABLE_RATIO = 0.9;
/** 用來推算卡片大小的比例:螢幕寬度的 84% 剛好排滿 MAX_COLUMNS 張。 */
const SCREEN_CONTENT_RATIO = 0.84;

export interface ContentLayout {
  /** 專案卡片的固定寬度(px)。 */
  cardWidth: number;
  /** 目前視窗一排放得下幾張卡片(1 ~ MAX_COLUMNS)。 */
  columns: number;
  /**
   * 首頁所有區塊共用的內容寬度(px):剛好等於 columns 張卡片加間距。
   * 只放得下一張時為 null,代表內容撐滿可用寬度(手機 / 窄視窗)。
   */
  contentWidth: number | null;
}

/**
 * 依「螢幕」寬度(不是視窗寬度)算出固定的卡片寬度:視窗全螢幕時剛好排滿 MAX_COLUMNS 個。
 * 因為不跟著視窗變化,視窗縮小時卡片大小不變,放不下就少排一個。
 * 多扣 8px 是留給直向捲軸的餘裕。
 */
function cardWidthForScreen(screenWidth: number): number {
  const fit =
    (screenWidth * SCREEN_CONTENT_RATIO - CARD_GAP * (MAX_COLUMNS - 1)) /
      MAX_COLUMNS -
    8;
  return Math.round(Math.min(MAX_CARD_WIDTH, Math.max(MIN_CARD_WIDTH, fit)));
}

function computeLayout(): ContentLayout {
  const cardWidth = cardWidthForScreen(window.screen.width);
  // clientWidth 不含直向捲軸,與 CSS 的可用寬度一致
  const available = document.documentElement.clientWidth * AVAILABLE_RATIO;
  const fits = Math.floor((available + CARD_GAP) / (cardWidth + CARD_GAP));
  const columns = Math.min(MAX_COLUMNS, Math.max(1, fits));
  return {
    cardWidth,
    columns,
    contentWidth:
      columns > 1 ? columns * cardWidth + (columns - 1) * CARD_GAP : null,
  };
}

/**
 * 首頁版面:回傳專案卡片大小、每排張數,以及所有區塊共用的內容寬度。
 * 視窗變窄時卡片不縮小,而是減少每排張數,內容寬度也跟著收窄,讓各區塊寬度一致。
 * 掛載前(含預渲染)回傳 null,由呼叫端使用不依賴視窗尺寸的預設樣式。
 */
export function useContentLayout(): ContentLayout | null {
  const [layout, setLayout] = useState<ContentLayout | null>(null);

  useEffect(() => {
    const update = () =>
      setLayout((prev) => {
        const next = computeLayout();
        // 欄數與卡片大小沒變就沿用舊物件,避免 resize 時不必要的重繪
        return prev &&
          prev.columns === next.columns &&
          prev.cardWidth === next.cardWidth
          ? prev
          : next;
      });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return layout;
}
