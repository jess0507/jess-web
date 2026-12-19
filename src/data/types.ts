// 對應 Firestore config/portfolio 文件 data 欄位的型別定義。

/** 外部文件連結(英文履歷 / 中文履歷 / 作品集)。 */
export interface ShareLinks {
  resumeEn: string;
  resumeZh: string;
  portfolioGoogleDocs: string;
}

/** 社群連結項目。icon 為字串 key,對應到 SocialIcon 元件的圖示對照表。 */
export interface SocialItem {
  tag: string;
  icon: string;
  url: string;
  iconColor?: string;
  borderColor?: string;
}

/** 技能分類與項目清單。 */
export interface SkillData {
  category: string;
  list: string[];
}

/** 單一專案。 */
export interface Project {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  /** 圖片在卡片內的呈現方式:cover 填滿裁切(預設)、contain 完整顯示整張圖。 */
  imageFit: 'cover' | 'contain';
  /** 上架的公開商店(例如 Google Play、App Store);沒有上架則為空字串。 */
  store: string;
  link: string;
}

/** portfolio 頁面所需的完整資料(對應 PortfolioData)。 */
export interface PortfolioData {
  links: ShareLinks;
  socials: SocialItem[];
  skills: SkillData[];
  projects: Project[];
}

/** 資料載入前使用的空狀態。 */
export const emptyPortfolio: PortfolioData = {
  links: { resumeEn: '', resumeZh: '', portfolioGoogleDocs: '' },
  socials: [],
  skills: [],
  projects: [],
};
