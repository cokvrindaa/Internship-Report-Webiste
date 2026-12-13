/**
 * Wrapper interaktif untuk menyusun bab penjelasan teknis (Integrasi Front-End, Back-End, Integrasi Filament)
 * dengan efek sticky stacking cards saat pengguna melakukan scroll ke bawah.
 * Kartu teratas menempel di posisi sticky sambil sedikit mengecil dan meredup ketika kartu berikutnya
 * meluncur naik menumpuk di atasnya.
 */
import { useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { ProjectProcessSection } from '../../data/projectPreview';
import { ProjectHowItWorksSection } from './ProjectHowItWorksSection';

interface ProjectProcessStackProps {
  sections: ProjectProcessSection[];
}

interface StackedProcessCardProps {
  section: ProjectProcessSection;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
}

function StackedProcessCard({
  section,
  index,
  total,
  scrollYProgress,
  prefersReducedMotion,
}: StackedProcessCardProps) {
  const isLast = index === total - 1;
  // Skala target saat kartu tertumpuk di belakang kartu berikutnya (kartu paling depan tetap 1)
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const rangeStart = index / total;
  const rangeEnd = 1;

  const scale = useTransform(
    scrollYProgress,
    [rangeStart, rangeEnd],
    [1, isLast || prefersReducedMotion ? 1 : targetScale],
  );

  // Opacity lapisan gelap halus agar kartu yang tertumpuk di belakang tetap memiliki kedalaman visual
  const dimOpacity = useTransform(
    scrollYProgress,
    [rangeStart, rangeEnd],
    [0, isLast || prefersReducedMotion ? 0 : (total - 1 - index) * 0.24],
  );

  const stickyStyle = {
    zIndex: 10 + index,
    '--stack-index': index,
  } as CSSProperties;

  return (
    <div className="process-stack-card sticky w-full" style={stickyStyle}>
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="relative w-full will-change-transform"
      >
        <ProjectHowItWorksSection
          sectionId={section.id}
          heading={section.heading}
          subtitle={section.subtitle}
          steps={section.steps}
          isStacked
        />
        {/* Overlay redup halus ketika kartu berikutnya naik menumpuk di atasnya */}
        {!isLast ? (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 rounded-[20px] bg-black sm:rounded-[24px]"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

export function ProjectProcessStack({ sections }: ProjectProcessStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Pantau progres scroll container penumpuk dari atas hingga akhir untuk animasi scale & dim kartu
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={containerRef} className="relative flex w-full flex-col gap-6 sm:gap-10 lg:gap-12">
      {sections.map((section, index) => (
        <StackedProcessCard
          key={section.id}
          section={section}
          index={index}
          total={sections.length}
          scrollYProgress={scrollYProgress}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
