/**
 * Komponen halaman detail proyek yang dapat digunakan ulang (Lummora Villa, Sepatu Store, & Koskosan Ngekos).
 * Merangkai tombol kembali mengambang (fixed top-left "Back to Works"), bagian Hero mockup,
 * Intro sticky scroll reveal, diagram alur arsitektur MVC (How It Works, opsional),
 * galeri 2 baris PREVIEW, tautan situs live (opsional), serta footer penutup.
 */
import { ArrowLeft } from 'lucide-react';
import type { ProjectPreviewData } from '../data/projectPreview';
import { Magnet } from '../components/reactbits/Magnet';
import { ProjectFooterSection } from '../components/project-preview/ProjectFooterSection';
import { ProjectGallerySection } from '../components/project-preview/ProjectGallerySection';
import { ProjectHeroSection } from '../components/project-preview/ProjectHeroSection';
import { ProjectHowItWorksSection } from '../components/project-preview/ProjectHowItWorksSection';
import { ProjectIntroSection } from '../components/project-preview/ProjectIntroSection';
import { ProjectLiveLinkSection } from '../components/project-preview/ProjectLiveLinkSection';

// Properti data proyek aktif dan callback untuk kembali ke beranda atau section tertentu
interface ProjectPreviewPageProps {
  project: ProjectPreviewData;
  onNavigateHome: (sectionHref?: string) => void;
}

export function ProjectPreviewPage({ project, onNavigateHome }: ProjectPreviewPageProps) {
  const hasLiveLink = Boolean(project.liveUrl);
  // Section How It Works hanya ditampilkan jika proyek mendefinisikan heading dan langkah MVC
  const hasHowItWorks = Boolean(project.mvcHeading && project.mvcSteps && project.mvcSteps.length > 0);

  return (
    <>
      {/* Tombol Back to Works mengambang tetap di pojok kiri atas (sejajar simetris dengan hamburger kanan atas) */}
      <div className="fixed top-5 left-5 z-30 sm:top-7 sm:left-7 lg:top-8 lg:left-9">
        <Magnet strength={0.18}>
          <button
            type="button"
            onClick={() => onNavigateHome('#works')}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-[#141414]/90 px-4 text-[12px] font-medium text-[#f2f2f2] shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-300 hover:scale-[1.03] hover:border-white/45 hover:bg-[#0f0f0f] hover:text-white sm:h-[52px] sm:px-5 sm:text-[13px]"
          >
            <ArrowLeft className="size-3.5 sm:size-4" />
            <span>Back to Works</span>
          </button>
        </Magnet>
      </div>

      <main className="flex w-full flex-col gap-4 p-3 sm:gap-[22px] sm:p-[22px]">
        <ProjectHeroSection project={project} />
        <ProjectIntroSection introStatement={project.introStatement} />
        {hasHowItWorks ? (
          <ProjectHowItWorksSection
            heading={project.mvcHeading!}
            subtitle={project.mvcSubtitle ?? ''}
            steps={project.mvcSteps!}
          />
        ) : null}
        <ProjectGallerySection
          row1={project.galleryRow1}
          row2={project.galleryRow2}
          hasBottomLink={hasLiveLink}
        />
        {project.liveUrl ? <ProjectLiveLinkSection liveUrl={project.liveUrl} /> : null}
        <ProjectFooterSection onNavigateSection={(href) => onNavigateHome(href)} />
      </main>
    </>
  );
}
