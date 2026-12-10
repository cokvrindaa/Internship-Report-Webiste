/**
 * Section daftar proyek "Projects." (#works) pada halaman beranda.
 * Menyediakan filter kategori interaktif (All / Web / UI / QA), grid kartu 3 kolom dengan efek
 * kemiringan 3D (TiltedCard), navigasi ke halaman preview penuh untuk proyek dengan previewPath
 * (seperti Lummora Villa), serta modal ringkasan detail untuk proyek lainnya.
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import iconPlus from '../../assets/icon-plus.svg';
import {
  PROJECT_FILTERS,
  PROJECTS_LIST,
  type ProjectFilter,
  type ProjectItem,
} from '../../data/portfolio';
import { FadeContent } from '../reactbits/FadeContent';
import { TiltedCard } from '../reactbits/TiltedCard';

interface ProjectsSectionProps {
  onOpenProjectPreview?: (path: string) => void;
}

export function ProjectsSection({ onOpenProjectPreview }: ProjectsSectionProps) {
  // Filter kategori aktif dan data proyek yang sedang dibuka di modal detail
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Saring daftar proyek sesuai tab filter yang dipilih
  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((project) => project.filter === activeFilter);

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

  return (
    <section
      id="works"
      className="w-full px-4 pt-12 pb-14 sm:px-10 sm:pt-24 sm:pb-28 lg:px-[80px] lg:pt-[148px] lg:pb-[184px]"
    >
      <div className="mx-auto flex max-w-[1346px] flex-col gap-6 sm:gap-8">
        {/* Header Editorial & Kontrol Filter */}
        <FadeContent className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <h2
            data-cursor="text"
            className="text-[44px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#0f0f0f] sm:text-[56px] lg:text-[68px] lg:leading-[74px]"
          >
            Projects.
          </h2>

          <div className="flex flex-wrap items-center gap-5 sm:gap-10 lg:gap-[72px]">
            {/* Tab Kategori Proyek */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex items-center text-[13px] leading-[20px] font-medium"
            >
              {PROJECT_FILTERS.map((filter, idx) => {
                const isActive = activeFilter === filter;
                return (
                  <span key={filter} className="inline-flex items-center">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-1 py-0.5 transition-colors ${
                        isActive
                          ? 'text-[#0f0f0f] underline decoration-[#0f0f0f]/40 underline-offset-4'
                          : 'text-[#888888] hover:text-[#0f0f0f]'
                      }`}
                    >
                      {filter}
                    </button>
                    {idx < PROJECT_FILTERS.length - 1 ? (
                      <span aria-hidden="true" className="mx-2 text-[#888888]">
                        /
                      </span>
                    ) : null}
                  </span>
                );
              })}
            </div>

            {/* Tag Reset Semua Proyek Terpilih */}
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="group inline-flex items-center gap-2.5 text-[13px] leading-[20px] font-medium text-[#0f0f0f]"
            >
              <span>Selected Works · 2026</span>
              <img
                src={iconPlus}
                alt=""
                aria-hidden="true"
                width={12}
                height={12}
                className="size-[12px] transition-transform duration-300 group-hover:rotate-90"
              />
            </button>
          </div>
        </FadeContent>

        {/* Grid Galeri Proyek 3 Kolom Asimetris */}
        <motion.div
          layout
          className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const heightClass =
                activeFilter === 'All' && project.tallOnDesktop
                  ? 'h-[360px] sm:h-[480px] lg:h-[613px]'
                  : 'h-[360px] sm:h-[480px] lg:h-[540px]';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltedCard maxTilt={4.5} scaleOnHover={1.012}>
                    <button
                      type="button"
                      data-cursor="view"
                      data-cursor-label={project.previewPath ? 'PREVIEW' : 'VIEW'}
                      onClick={() => {
                        if (project.previewPath && onOpenProjectPreview) {
                          onOpenProjectPreview(project.previewPath);
                        } else {
                          setSelectedProject(project);
                        }
                      }}
                      aria-label={
                        project.previewPath
                          ? `Open preview page for ${project.title}`
                          : `View details for ${project.title}`
                      }
                      className={`group relative flex w-full flex-col justify-end overflow-hidden rounded-[20px] bg-[#eaeaea] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f0f0f] ${heightClass}`}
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
                      <div className="relative z-10 flex flex-col gap-1 px-7 pb-7 transition-transform duration-300 group-hover:-translate-y-1">
                        <h3 className="text-[17px] leading-[22px] font-bold tracking-[-0.005em] text-white">
                          {project.title}
                        </h3>
                        <p className="text-[14px] leading-[20px] font-normal text-[#cccccc]">
                          {project.category}
                        </p>
                      </div>
                    </button>
                  </TiltedCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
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
