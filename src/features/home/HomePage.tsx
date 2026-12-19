import { useLocale } from '@/i18n/LocaleContext';
import { NimbusInfoSection } from '@/components/NimbusInfoSection';
import { InfoSection } from './InfoSection';
import { ProjectPage } from './ProjectPage';
import { SkillSection } from './SkillSection';
import { useContentLayout } from './useContentLayout';

/**
 * 首頁主體:依序為自我介紹、專案、技能三個區塊。
 * 每個區塊帶 id 供導覽列錨點捲動(對應 HomePage 的 globalKey)。
 * 三個區塊放在同一個置中的容器裡,寬度一致(等於專案卡片格線的寬度)。
 */
export function HomePage() {
  const { t } = useLocale();
  const layout = useContentLayout();

  return (
    // 左右各留 5vw;內容寬度不足以排兩張卡片時,容器撐滿這個範圍
    <div className="w-full px-[5vw]">
      <div
        className="mx-auto flex w-full flex-col"
        style={{ maxWidth: layout?.contentWidth ?? undefined }}
      >
        {/* Home 區塊:左側多留一點空間,讓介紹文字不要貼齊容器左緣 */}
        <section
          id="home"
          className="pl-4 md:pl-10"
          style={{ scrollMarginTop: 80 }}
        >
          <InfoSection />
        </section>

        <div className="h-28" />

        {/* Projects 區塊 */}
        <section id="projects" className="pt-4" style={{ scrollMarginTop: 80 }}>
          <NimbusInfoSection
            sectionTitle={t.myWorks}
            title1={t.meetMyProjects}
            body={t.projectsSubtitle}
          />
        </section>

        <div className="h-10" />
        <ProjectPage layout={layout} />

        <div className="h-28" />

        {/*
          Skills 區塊:以自己的寬度置中。
          md 以上用固定 200px 欄寬的格線並整體置中;標題橫跨所有欄,所以標題與技能清單左緣對齊、
          一起置中。手機維持原本靠左、撐滿寬度的排法(只排得下一欄,置中會把標題擠得太窄)。
        */}
        <section
          id="skills"
          className="gap-x-2 md:grid md:justify-center md:[grid-template-columns:repeat(auto-fill,200px)]"
          style={{ scrollMarginTop: 80 }}
        >
          <div className="col-span-full">
            <NimbusInfoSection
              sectionTitle={t.mySkills}
              title1={t.whatMyDesignSkillsInclude}
              body={t.skillsSubtitle}
            />
          </div>

          <div className="col-span-full h-10" />
          <SkillSection />
        </section>

        <div className="h-28" />
      </div>
    </div>
  );
}
