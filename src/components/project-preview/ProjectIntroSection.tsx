/**
 * Section pengantar proyek dengan efek Pinned Sticky Scroll Reveal.
 * Menahan pernyataan deskripsi proyek tetap di tengah viewport
 * selama pengguna menggulir sampai setiap kata berubah menjadi hitam pekat.
 */
import { useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { ScrollRevealText } from '../reactbits/ScrollRevealText';

interface ProjectIntroSectionProps {
  introStatement: string;
}

export function ProjectIntroSection({ introStatement }: ProjectIntroSectionProps) {
  // Ref jalur scroll tinggi (235–270svh) untuk mengendalikan progres ScrollRevealText
  const runwayRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Mode statis tanpa efek sticky apabila preferensi aksesibilitas reduced-motion aktif
  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Project Introduction"
        className="flex w-full items-center justify-center px-5 py-14 sm:px-10 sm:py-24 lg:min-h-[64vh] lg:px-[120px] lg:py-[148px]"
      >
        <p
          data-cursor="text"
          className="mx-auto max-w-[1200px] text-center text-[22px] leading-[1.38] font-semibold tracking-[-0.015em] text-[#0f0f0f] sm:text-[32px] sm:leading-[1.34] lg:text-[44px] lg:leading-[58px]"
        >
          {introStatement}
        </p>
      </section>
    );
  }

  return (
    <section
      ref={runwayRef}
      aria-label="Project Introduction"
      className="relative h-[155svh] w-full sm:h-[210svh] lg:h-[270svh]"
    >
      {/* Kontainer sticky satu tinggi layar agar teks terkunci di tengah selama reveal */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center px-5 pt-0 sm:px-10 sm:pt-10 lg:px-[120px] lg:pt-14">
        <p
          data-cursor="text"
          className="mx-auto max-w-[1200px] text-center text-[22px] leading-[1.38] font-semibold tracking-[-0.015em] text-[#0f0f0f] sm:text-[32px] sm:leading-[1.34] lg:text-[44px] lg:leading-[58px]"
        >
          <ScrollRevealText
            text={introStatement}
            baseOpacity={0.16}
            targetRef={runwayRef}
            offset={['start start', 'end end']}
            progressRange={[0.04, 0.86]}
          />
        </p>
      </div>
    </section>
  );
}
