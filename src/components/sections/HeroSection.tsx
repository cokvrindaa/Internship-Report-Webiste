import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import cokVrindaPortrait from '../../assets/cokvrinda-portrait.png';
import cokVrindaPortraitHover from '../../assets/cokvrinda-portrait-hover.jpg';
import { SplitText } from '../reactbits/SplitText';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [isPortraitRevealed, setIsPortraitRevealed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex w-full flex-col overflow-hidden rounded-[20px] bg-[#0f0f0f] pt-[76px] text-white sm:rounded-[24px] sm:pt-[96px] lg:min-h-[min(calc(100svh-44px),880px)] lg:pt-[104px]"
    >
      {/* Hero Visual Composition */}
      <div className="relative mx-auto flex min-h-[520px] w-full max-w-[1480px] flex-1 flex-col items-center justify-center px-5 pt-4 pb-12 sm:min-h-[640px] sm:px-10 lg:min-h-[640px] lg:px-[56px] lg:pt-0 lg:pb-0">
        {/* Accessible Primary Heading */}
        <h1 className="sr-only">
          CokVrinda Chandra — Full-Stack Web Developer Intern at Red System
        </h1>

        {/* Back Layer Display Text: CokVrinda */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 self-start text-[clamp(3.15rem,10.5vw,9.75rem)] leading-[1.01] font-medium tracking-[-0.025em] text-white select-none lg:absolute lg:top-[10%] lg:left-[44px] xl:top-[12%] xl:left-[56px]"
        >
          <SplitText text="CokVrinda" delay={0.08} stagger={0.04} />
        </div>

        {/* Center Portrait Layer (Hover / Tap to reveal original full-background photo) */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="pointer-events-none relative z-20 -mt-5 sm:-mt-8 lg:absolute lg:inset-x-0 lg:bottom-[34px] lg:mt-0 lg:flex lg:justify-center xl:bottom-[42px]"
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
            className={`pointer-events-auto relative aspect-[3/4] w-[250px] cursor-pointer overflow-hidden rounded-[24px] transition-shadow duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-[340px] md:w-[390px] lg:h-[clamp(470px,64vh,610px)] lg:w-auto ${
              isPortraitRevealed
                ? 'shadow-[0_24px_64px_rgba(0,0,0,0.65)] ring-1 ring-white/20'
                : 'ring-1 ring-transparent'
            }`}
          >
            {/* Base Monochrome Cutout Portrait */}
            <img
              src={cokVrindaPortrait}
              alt="Cok Vrinda Chandra monochrome portrait"
              className={`h-full w-full object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isPortraitRevealed ? 'scale-[1.03] opacity-0' : 'scale-100 opacity-100'
              }`}
            />

            {/* Hover Full-Color Original Photo (With Background Intact) */}
            <img
              src={cokVrindaPortraitHover}
              alt="Cok Vrinda Chandra original portrait with city skyline background"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isPortraitRevealed ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
              }`}
            />

            {/* Bottom fade into dark canvas (softens cleanly on hover so full photo shines) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0f0f0f] to-transparent transition-opacity duration-500 ${
                isPortraitRevealed ? 'opacity-40' : 'opacity-100'
              }`}
            />
          </motion.div>
        </motion.div>

        {/* Front Layer Display Text: Chandra */}
        <div
          aria-hidden="true"
          className={`pointer-events-none relative z-30 -mt-10 self-end text-[clamp(3.15rem,10.5vw,9.75rem)] leading-[1.01] font-medium tracking-[-0.025em] text-white transition-[filter] duration-500 select-none sm:-mt-16 lg:absolute lg:right-[44px] lg:bottom-[9%] lg:mt-0 xl:right-[56px] xl:bottom-[10%] ${
            isPortraitRevealed ? 'drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]' : ''
          }`}
        >
          <SplitText text="Chandra" delay={0.28} stagger={0.045} />
        </div>
      </div>
    </section>
  );
}
