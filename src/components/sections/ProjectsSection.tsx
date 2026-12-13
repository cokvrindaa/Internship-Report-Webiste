/**
 * Section daftar proyek "Projects." (#works) pada halaman beranda.
 * Menampilkan kartu proyek utama Lummora Villa dengan efek kemiringan 3D (TiltedCard),
 * animasi scroll masuk bertahap, navigasi tirai hitam ke Preview, serta modal detail.
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import iconPlus from '../../assets/icon-plus.svg';
import { PROJECTS_LIST, type ProjectItem } from '../../data/portfolio';
import { FadeContent } from '../reactbits/FadeContent';
import { SplitText } from '../reactbits/SplitText';
import { TiltedCard } from '../reactbits/TiltedCard';

interface ProjectsSectionProps {
  onOpenProjectPreview?: (path: string) => void;
}

export function ProjectsSection({ onOpenProjectPreview }: ProjectsSectionProps) {
  // Data proyek yang sedang dibuka di modal detail
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Jeda scroll Lenis selama modal detail proyek terbuka dan tutup saat tombol Escape ditekan
  useEffect(() => {
    if (!selectedProject) return;
    window.__lenis?.stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.__lenis?.start();
    };
  }, [selectedProject]);

  // Handler untuk membuka halaman Preview proyek atau modal ringkasan detail
  const handleOpenProject = (project: ProjectItem) => {
    if (project.previewPath && onOpenProjectPreview) {
      onOpenProjectPreview(project.previewPath);
    } else {
      setSelectedProject(project);
    }
  };

  const isSingleProject = PROJECTS_LIST.length === 1;

  // Helper bersama untuk merender kartu proyek 3D (mendukung lebar penuh untuk 1 proyek maupun multi-kolom)
  const renderProjectCard = (project: ProjectItem, index: number, heightClass: string) => (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{
        duration: 0.65,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <TiltedCard
        maxTilt={isSingleProject ? 2.2 : 4.5}
        scaleOnHover={isSingleProject ? 1.008 : 1.012}
      >
        <button
          type="button"
          data-cursor="view"
          data-cursor-label={project.previewPath ? 'PREVIEW' : 'VIEW'}
          onClick={() => handleOpenProject(project)}
          aria-label={
            project.previewPath
              ? `Open preview page for ${project.title}`
              : `View details for ${project.title}`
          }
          className={`group relative flex w-full flex-col justify-end overflow-hidden bg-[#eaeaea] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f0f0f] ${
            isSingleProject ? 'rounded-[20px] sm:rounded-[24px]' : 'rounded-[20px]'
          } ${heightClass}`}
        >
          {/* Gambar Thumbnail Proyek (Opsional) */}
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt ?? project.title}
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : null}

          {/* Badge Penanda Proyek Utama di Pojok Kiri Atas (Opsional) */}
          {project.badge ? (
            <span className="pointer-events-none absolute top-5 left-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.01em] text-[#0f0f0f] shadow-sm backdrop-blur-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#0f0f0f]" />
              {project.badge}
            </span>
          ) : null}

          {/* Label Petunjuk di Pojok Kanan Atas Saat Hover */}
          <span className="pointer-events-none absolute top-5 right-5 z-20 inline-flex items-center gap-1 rounded-full bg-[#0f0f0f]/80 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {project.previewPath ? 'Preview' : 'Details'}
            <ArrowUpRight className="size-3.5" />
          </span>

          {/* Lapisan Gradasi Gelap 4-Titik di Bawah Kartu */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[55%] transition-opacity duration-300 group-hover:opacity-100"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(9, 9, 9, 0) 0%, rgba(9, 9, 9, 0.35) 38%, rgba(9, 9, 9, 0.86) 72%, rgba(9, 9, 9, 0.98) 100%)',
            }}
          />

          {/* Judul & Kategori Putih di Dalam Kartu */}
          <div
            className={`relative z-10 flex flex-col gap-1 transition-transform duration-300 group-hover:-translate-y-1 ${
              isSingleProject ? 'px-7 pb-7 sm:px-10 sm:pb-9' : 'px-7 pb-7'
            }`}
          >
            <h3
              className={
                isSingleProject
                  ? 'text-[22px] leading-[1.2] font-bold tracking-[-0.01em] text-white sm:text-[28px] lg:text-[34px]'
                  : 'text-[17px] leading-[22px] font-bold tracking-[-0.005em] text-white'
              }
            >
              {project.title}
            </h3>
            <p
              className={
                isSingleProject
                  ? 'text-[14px] leading-[22px] font-normal text-[#cccccc] sm:text-[16px]'
                  : 'text-[14px] leading-[20px] font-normal text-[#cccccc]'
              }
            >
              {project.category}
            </p>
          </div>
        </button>
      </TiltedCard>
    </motion.div>
  );

  return (
    <section
      id="works"
      className="w-full px-4 pt-12 pb-14 sm:px-10 sm:pt-24 sm:pb-28 lg:px-[80px] lg:pt-[148px] lg:pb-[184px]"
    >
      <div className="mx-auto flex max-w-[1346px] flex-col gap-6 sm:gap-8">
        {/* Header Editorial */}
        <FadeContent className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h2
            data-cursor="text"
            className="text-[44px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#0f0f0f] sm:text-[56px] lg:text-[68px] lg:leading-[74px]"
          >
            <SplitText text="Projects." stagger={0.045} yOffset={38} />
          </h2>

          {/* Penanda Daftar Karya Terpilih */}
          <div className="inline-flex items-center gap-2.5 text-[13px] leading-[20px] font-medium text-[#0f0f0f]">
            <span>Selected Works · 2026</span>
            <img
              src={iconPlus}
              alt=""
              aria-hidden="true"
              width={12}
              height={12}
              className="size-[12px]"
            />
          </div>
        </FadeContent>

        {/* Grid Kartu Proyek */}
        <div
          className={
            isSingleProject
              ? 'grid grid-cols-1'
              : 'grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {PROJECTS_LIST.map((project, index) => {
            const heightClass = isSingleProject
              ? 'h-[420px] sm:h-[540px] lg:h-[min(78svh,700px)]'
              : project.tallOnDesktop
                ? 'h-[380px] sm:h-[480px] lg:h-[613px]'
                : 'h-[380px] sm:h-[480px] lg:h-[540px]';

            return renderProjectCard(project, index, heightClass);
          })}
        </div>
      </div>

      {/* Modal Detail Proyek Monokrom */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-[540px] rounded-[24px] border border-white/15 bg-[#0f0f0f] p-7 text-white shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-[#cccccc] transition-colors hover:bg-white hover:text-[#0f0f0f]"
              >
                <X className="size-4" />
              </button>

              <p className="text-[12px] font-medium tracking-[0.06em] text-[#999999] uppercase">
                {selectedProject.category} · {selectedProject.year}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 text-[24px] leading-[32px] font-bold tracking-[-0.01em] text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[25px] text-[#cccccc]">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <p className="text-[12px] font-semibold tracking-[0.05em] text-[#999999] uppercase">
                  Key Deliverables
                </p>
                <ul className="mt-3 space-y-2 border-l border-white/15 pl-4 text-[14px] leading-[22px] text-[#e5e5e5]">
                  {selectedProject.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/16 bg-white/5 px-3 py-1 text-[12px] font-medium text-[#e5e5e5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
