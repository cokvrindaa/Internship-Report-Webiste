import { ScrollRevealText } from '../reactbits/ScrollRevealText';

export function IntroSection() {
  return (
    <section
      aria-label="Introduction Statement"
      className="flex w-full items-center justify-center px-5 py-24 sm:px-10 sm:py-32 lg:min-h-[64vh] lg:px-[120px] lg:py-[148px]"
    >
      <p
        data-cursor="text"
        className="mx-auto max-w-[1200px] text-center text-[24px] leading-[1.35] font-semibold tracking-[-0.015em] text-[#0f0f0f] sm:text-[34px] sm:leading-[1.32] lg:text-[44px] lg:leading-[58px]"
      >
        <ScrollRevealText
          text="[An intern student at Red System working as a full-stack web developer, learning Laravel, Web design, and Application testing.]"
          baseOpacity={0.16}
        />
      </p>
    </section>
  );
}
