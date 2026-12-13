/**
 * Komponen halaman detail proyek yang dapat digunakan ulang (Lummora Villa, Sepatu Store, & Koskosan Ngekos).
 * Merangkai bagian Hero mockup, Intro sticky scroll reveal, tumpukan kartu penjelasan teknis opsional
 * (Integrasi Front-End, Back-End, Integrasi Filament), galeri 2 baris PREVIEW, tautan situs live (opsional), serta footer penutup.
 */
import type { ProjectPreviewData } from '../data/projectPreview';
import { ProjectFooterSection } from '../components/project-preview/ProjectFooterSection';
import { ProjectGallerySection } from '../components/project-preview/ProjectGallerySection';
import { ProjectHeroSection } from '../components/project-preview/ProjectHeroSection';
import { ProjectIntroSection } from '../components/project-preview/ProjectIntroSection';
import { ProjectLiveLinkSection } from '../components/project-preview/ProjectLiveLinkSection';
import { ProjectProcessStack } from '../components/project-preview/ProjectProcessStack';

// Properti data proyek aktif dan callback untuk kembali ke beranda atau section tertentu
interface ProjectPreviewPageProps {
  project: ProjectPreviewData;
  onNavigateHome: (sectionHref?: string) => void;
}

export function ProjectPreviewPage({ project, onNavigateHome }: ProjectPreviewPageProps) {
  const hasLiveLink = Boolean(project.liveUrl);

  return (
    <main className="flex w-full flex-col gap-4 p-3 sm:gap-[22px] sm:p-[22px]">
      <ProjectHeroSection project={project} />
      <ProjectIntroSection introStatement={project.introStatement} />
      {/* Render tumpukan kartu penjelasan teknis dengan efek sticky stacking saat di-scroll */}
      {project.processSections && project.processSections.length > 0 ? (
        <ProjectProcessStack sections={project.processSections} />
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
