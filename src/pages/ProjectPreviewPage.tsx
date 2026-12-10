/**
 * Komponen halaman detail proyek yang dapat digunakan ulang (Lummora Villa & Sepatu Store).
 * Merangkai bagian Hero mockup, Intro sticky scroll reveal, diagram alur arsitektur MVC
 * (How It Works, opsional), galeri 2 baris PREVIEW, tautan situs live (opsional), serta footer penutup.
 */
import type { ProjectPreviewData } from '../data/projectPreview';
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
    <main className="flex w-full flex-col gap-4 p-3 sm:gap-[22px] sm:p-[22px]">
      <ProjectHeroSection project={project} onBackToPortfolio={() => onNavigateHome('#works')} />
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
  );
}
