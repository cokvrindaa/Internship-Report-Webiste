/**
 * Section pembuka (Hero) pada halaman beranda portofolio.
 * Menampilkan tipografi besar berlapis ("CokVrinda" di belakang foto & "Chandra" di depan foto)
 * dengan foto potret tengah yang berubah menjadi foto berwarna saat di-hover/klik
 * serta sedikit bergerak parallax ketika halaman digulir.
 */
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import cokVrindaPortrait from '../../assets/cokvrinda-portrait.png';
import cokVrindaPortraitHover from '../../assets/cokvrinda-portrait-hover.jpg';
import { SplitText } from '../reactbits/SplitText';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  // Status apakah foto berwarna asli sedang ditampilkan (via hover atau klik)
  const [isPortraitRevealed, setIsPortraitRevealed] = useState(false);

  // Hitung progres scroll hero untuk menggerakkan parallax foto potret
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);
  const titleTopY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const titleBottomY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-24px)] w-full flex-col overflow-hidden rounded-[20px] bg-[#0f0f0f] pt-16 text-white sm:min-h-[calc(100svh-44px)] sm:rounded-[24px] sm:pt-16 lg:min-h-[min(calc(100svh-44px),880px)] lg:pt-10"
    >
      {/* Komposisi Visual Hero */}
      <div className="relative mx-auto flex w-full max-w-[1480px] flex-1 flex-col items-center justify-center px-5 pt-4 pb-8 sm:px-10 sm:py-8 lg:min-h-[640px] lg:px-[56px] lg:pt-0 lg:pb-0">
        {/* Heading utama untuk pembaca layar (Screen Reader) */}
        <h1 className="sr-only">
          CokVrinda Chandra — Full-Stack Web Developer Intern at Red System
        </h1>

        {/* Lapisan Belakang Tipografi Besar: CokVrinda */}
        <motion.div
          aria-hidden="true"
          style={{ y: titleTopY }}
          className="pointer-events-none relative z-10 self-start whitespace-nowrap text-[clamp(2.85rem,13.5vw,9.75rem)] leading-[1.01] font-medium tracking-[-0.025em] text-white select-none lg:absolute lg:top-[10%] lg:left-[44px] lg:text-[clamp(3.15rem,10.5vw,9.75rem)] xl:top-[12%] xl:left-[56px]"
        >
          <SplitText text="CokVrinda" className="whitespace-nowrap" delay={0.08} stagger={0.04} />
        </motion.div>

        {/* Lapisan Tengah: Foto Potret (Hover/Ketuk untuk menampilkan foto asli berwarna) */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="pointer-events-none relative z-20 -mt-3 sm:-mt-8 lg:absolute lg:inset-x-0 lg:bottom-[34px] lg:mt-0 lg:flex lg:justify-center xl:bottom-[42px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPortraitRevealed(true)}
            onMouseLeave={() => setIsPortraitRevealed(false)}
            onClick={() => setIsPortraitRevealed((prev) => !prev)}
            role="button"
            tabIndex={0}
            data-cursor="media"
            aria-label="Toggle original color portrait photo"
            aria-pressed={isPortraitRevealed}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setIsPortraitRevealed((prev) => !prev);
              }
            }}
            className={`pointer-events-auto relative aspect-[3/4] w-[min(78vw,310px)] cursor-pointer overflow-hidden rounded-[24px] transition-shadow duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-[340px] md:w-[390px] lg:h-[clamp(470px,64vh,610px)] lg:w-auto ${
              isPortraitRevealed
                ? 'shadow-[0_24px_64px_rgba(0,0,0,0.65)] ring-1 ring-white/20'
                : 'ring-1 ring-transparent'
            }`}
          >
            {/* Foto Dasar Monokrom */}
            <img
              src={cokVrindaPortrait}
              alt="Cok Vrinda Chandra monochrome portrait"
              className={`h-full w-full object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isPortraitRevealed ? 'scale-[1.03] opacity-0' : 'scale-100 opacity-100'
              }`}
            />

            {/* Foto Asli Berwarna Saat Hover */}
            <img
              src={cokVrindaPortraitHover}
              alt="Cok Vrinda Chandra original portrait with city skyline background"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isPortraitRevealed ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
              }`}
            />

            {/* Gradasi halus gelap di bagian bawah foto */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0f0f0f] to-transparent transition-opacity duration-500 ${
                isPortraitRevealed ? 'opacity-40' : 'opacity-100'
              }`}
            />
          </motion.div>
        </motion.div>

        {/* Lapisan Depan Tipografi Besar: Chandra */}
        <motion.div
          aria-hidden="true"
          style={{ y: titleBottomY }}
          className={`pointer-events-none relative z-30 -mt-9 self-end whitespace-nowrap text-[clamp(2.85rem,13.5vw,9.75rem)] leading-[1.01] font-medium tracking-[-0.025em] text-white transition-[filter] duration-500 select-none sm:-mt-16 lg:absolute lg:right-[44px] lg:bottom-[9%] lg:mt-0 lg:text-[clamp(3.15rem,10.5vw,9.75rem)] xl:right-[56px] xl:bottom-[10%] ${
            isPortraitRevealed ? 'drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]' : ''
          }`}
        >
          <SplitText text="Chandra" className="whitespace-nowrap" delay={0.28} stagger={0.045} />
        </motion.div>
      </div>
    </section>
  );
}
