/**
 * Section pernyataan pengantar diri di beranda dengan teknik Pinned Sticky Scroll Reveal.
 * Teks ditahan tetap menempel di tengah layar selama rentang scroll tertentu
 * hingga setiap kata selesai menghitam (opasitas 1), barulah halaman lanjut menggulir ke bawah.
 */
import { useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { ScrollRevealText } from '../reactbits/ScrollRevealText';

// Kalimat pengantar peran PKL di Red System
const INTRO_STATEMENT =
  '[Siswa PKL di Red System yang menempati posisi sebagai Full-Stack Web Developer dan melakukan uji coba aplikasi]';

export function IntroSection() {
  // Ref jalur scroll panjang (235–270svh) yang menjadi acuan ScrollRevealText
  const runwayRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Mode statis tanpa animasi sticky jika pengguna memilih reduced-motion
  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Introduction Statement"
        className="flex w-full items-center justify-center px-5 py-14 sm:px-10 sm:py-24 lg:min-h-[64vh] lg:px-[120px] lg:py-[148px]"
      >
        <p
          data-cursor="text"
          className="mx-auto max-w-[1200px] text-center text-[28px] leading-[1.32] font-semibold tracking-[-0.015em] text-[#0f0f0f] sm:text-[34px] sm:leading-[1.32] lg:text-[44px] lg:leading-[58px]"
        >
          {INTRO_STATEMENT}
        </p>
      </section>
    );
  }

  return (
    <section
      ref={runwayRef}
      aria-label="Introduction Statement"
      className="relative h-[155svh] w-full sm:h-[210svh] lg:h-[270svh]"
    >
      {/* Kontainer sticky satu tinggi layar agar teks tetap diam sampai seluruh kata menghitam */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center px-5 pt-0 sm:px-10 sm:pt-10 lg:px-[120px] lg:pt-14">
        <p
          data-cursor="text"
          className="mx-auto max-w-[1200px] text-center text-[28px] leading-[1.32] font-semibold tracking-[-0.015em] text-[#0f0f0f] sm:text-[34px] sm:leading-[1.32] lg:text-[44px] lg:leading-[58px]"
        >
          <ScrollRevealText
            text={INTRO_STATEMENT}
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
