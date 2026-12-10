/**
 * Section pembuka (Hero) pada halaman Project Preview Lummora Villa.
 * Menampilkan tombol navigasi kembali ("← Back to Works"), tipografi besar "Lummora" dan "Villa",
 * serta 3 mockup tampilan website Lummora (genggaman ponsel dengan efek parallax, landing page, dan panel admin).
 */
import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { ProjectPreviewData } from '../../data/projectPreview';
import { Magnet } from '../reactbits/Magnet';
import { SplitText } from '../reactbits/SplitText';

// Kelas standar untuk gambar hero penuh agar mockup tampil proporsional jika tidak ada crop khusus
const DEFAULT_HERO_IMG_CLASS =
  'pointer-events-none h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]';

interface ProjectHeroSectionProps {
  project: ProjectPreviewData;
  onBackToPortfolio: () => void;
}

export function ProjectHeroSection({ project, onBackToPortfolio }: ProjectHeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  // Hitung progres scroll hero untuk efek parallax halus pada mockup ponsel kanan atas
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="project-hero"
      ref={heroRef}
      className="relative flex w-full flex-col overflow-hidden rounded-[20px] bg-[#0f0f0f] pt-5 text-white sm:rounded-[24px] sm:pt-8 lg:min-h-[min(calc(100svh-44px),880px)] lg:pt-8"
    >
      <div className="relative mx-auto flex w-full max-w-[1460px] flex-1 flex-col justify-between px-4 pb-6 sm:px-8 sm:pb-10 lg:px-[32px] lg:pb-[42px]">
        <h1 className="sr-only">
          {project.titleTop} {project.titleBottom} — Project Preview
        </h1>

        {/* Baris Atas Navigasi Kembali & Badge Main Project (Opsional) */}
        <div className="mb-4 flex flex-wrap items-center justify-start gap-2.5 pr-14 sm:mb-5 sm:pr-0 lg:mb-3">
          <Magnet strength={0.18}>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/5 px-4 py-2 text-[12px] font-medium text-[#e8e8e8] transition-colors duration-200 hover:border-white/45 hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to Works</span>
            </button>
          </Magnet>

          {project.badge ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] leading-none font-semibold tracking-[0.01em] text-[#0f0f0f]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#0f0f0f]" />
              {project.badge}
            </span>
          ) : null}
        </div>

        {/* Baris Atas: Tipografi Lummora (Kiri) + Mockup Ponsel di Tangan (Kanan) */}
        <div className="relative grid grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-[1fr_minmax(0,439px)] lg:gap-8">
          <div
            aria-hidden="true"
            data-cursor="text"
            className="w-fit whitespace-nowrap text-[clamp(3.15rem,9.8vw,9.75rem)] leading-[1.01] font-medium tracking-[-0.025em] text-white select-none"
          >
            <SplitText
              text={project.titleTop}
              className="whitespace-nowrap"
              delay={0.08}
              stagger={0.04}
            />
          </div>

          <motion.div
            style={{ y: mediaY }}
            className="w-full max-w-[360px] justify-self-end sm:max-w-[420px] lg:mr-[-14px] lg:max-w-[439px]"
          >
            <motion.div
              data-cursor="media"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[439/312] w-full overflow-hidden rounded-[24px] bg-[#141414]"
            >
              <img
                src={project.heroImages.mobile.src}
                alt={project.heroImages.mobile.alt}
                className={project.heroImages.mobile.imageClassName ?? DEFAULT_HERO_IMG_CLASS}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Baris Bawah: Mockup Laptop Landing + Tablet/Dashboard + Tipografi Kanan Bawah */}
        <div className="mt-4 grid grid-cols-1 items-end gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:mt-6 lg:grid-cols-[minmax(0,579fr)_minmax(0,455fr)_minmax(max-content,360fr)] lg:gap-[30px]">
          {/* Mockup Kiri: Halaman Landing Publik */}
          <motion.div
            data-cursor="media"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[579/390] w-full overflow-hidden rounded-[24px] bg-[#141414]"
          >
            <img
              src={project.heroImages.landing.src}
              alt={project.heroImages.landing.alt}
              className={project.heroImages.landing.imageClassName ?? DEFAULT_HERO_IMG_CLASS}
            />
          </motion.div>

          {/* Mockup Tengah: Panel Admin Filament 5 */}
          <motion.div
            data-cursor="media"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[455/390] w-full overflow-hidden rounded-[24px] bg-[#141414]"
          >
            <img
              src={project.heroImages.dashboard.src}
              alt={project.heroImages.dashboard.alt}
              className={project.heroImages.dashboard.imageClassName ?? DEFAULT_HERO_IMG_CLASS}
            />
          </motion.div>

          {/* Tipografi Display Kanan Bawah */}
          <div
            aria-hidden="true"
            data-cursor="text"
            className="w-fit justify-self-end whitespace-nowrap text-[clamp(3.15rem,9.8vw,9.75rem)] leading-[1.01] font-medium tracking-[-0.025em] text-white select-none sm:col-span-2 lg:col-span-1"
          >
            <SplitText
              text={project.titleBottom}
              className="whitespace-nowrap"
              delay={0.28}
              stagger={0.045}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
