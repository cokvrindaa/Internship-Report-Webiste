/**
 * Section "Red System Products & Services." (#service) sesuai Bab 2.5 Laporan PKL.
 * Menampilkan 4 produk & jasa Red System (Jasa Pembuatan Website, Forstaff, Akunta, GT-POS)
 * dengan animasi shared-element morph: kartu preview kecil di kanan membesar halus ke kiri
 * saat tombol Next (>) atau kartu kanan diklik, dan mengecil kembali saat Prev (<) diklik.
 */
import { useState, type KeyboardEvent } from 'react';
import { ChevronLeft } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, type Variants } from 'motion/react';
import ambientGlowFloor from '../../assets/ambient-glow-floor.svg';
import ambientGlowMobile from '../../assets/ambient-glow-mobile.svg';
import ambientGlowWeb from '../../assets/ambient-glow-web.svg';
import iconChevronRight from '../../assets/icon-chevron-right.svg';
import { SERVICE_SLIDES } from '../../data/portfolio';
import { FadeContent } from '../reactbits/FadeContent';
import { Magnet } from '../reactbits/Magnet';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitText } from '../reactbits/SplitText';
import { SpotlightCard } from '../reactbits/SpotlightCard';

// Mode transisi menentukan arah morph antar-kartu kiri dan kanan
type TransitionMode = 'morph-next' | 'morph-prev' | 'jump';

interface SlideState {
  index: number;
  mode: TransitionMode;
  direction: 1 | -1;
}

// Konfigurasi pegas critically-damped agar pembesaran kartu halus tanpa mantul berlebihan
const MORPH_SPRING = {
  type: 'spring' as const,
  stiffness: 195,
  damping: 28,
  mass: 0.92,
};

const DEPTH_EASE = [0.22, 1, 0.36, 1] as const;

// Varian animasi masuk/keluar untuk kartu besar di kolom kiri
const leftCardVariants: Variants = {
  initial: (s: SlideState) =>
    s.mode === 'morph-next'
      ? { opacity: 1, scale: 1, x: 0, filter: 'blur(0px)', zIndex: 30 }
      : s.mode === 'morph-prev'
        ? { opacity: 0, scale: 0.93, x: -42, filter: 'blur(4px)', zIndex: 20 }
        : {
            opacity: 0,
            scale: 0.95,
            x: s.direction > 0 ? 44 : -44,
            filter: 'blur(3px)',
            zIndex: 25,
          },
  animate: (s: SlideState) => ({
    opacity: 1,
    scale: 1,
    x: 0,
    filter: 'blur(0px)',
    zIndex: s.mode === 'morph-next' ? 30 : 20,
  }),
  exit: (s: SlideState) =>
    s.mode === 'morph-prev'
      ? { opacity: 0, zIndex: 10, transition: { duration: 0.01 } }
      : s.mode === 'morph-next'
        ? {
            opacity: 0,
            scale: 0.92,
            x: -44,
            filter: 'blur(5px)',
            zIndex: 10,
            transition: { duration: 0.46, ease: DEPTH_EASE },
          }
        : {
            opacity: 0,
            scale: 0.94,
            x: s.direction > 0 ? -40 : 40,
            filter: 'blur(3px)',
            zIndex: 10,
            transition: { duration: 0.36, ease: DEPTH_EASE },
          },
};

// Varian animasi masuk/keluar untuk kartu preview produk berikutnya di kolom kanan
const rightCardVariants: Variants = {
  initial: (s: SlideState) =>
    s.mode === 'morph-prev'
      ? { opacity: 1, scale: 1, x: 0, zIndex: 30 }
      : { opacity: 0, scale: 0.9, x: 48, zIndex: 15 },
  animate: (s: SlideState) => ({
    opacity: 1,
    scale: 1,
    x: 0,
    zIndex: s.mode === 'morph-prev' ? 30 : 20,
  }),
  exit: (s: SlideState) =>
    s.mode === 'morph-next'
      ? { opacity: 0, zIndex: 10, transition: { duration: 0.01 } }
      : {
          opacity: 0,
          scale: 0.9,
          x: 48,
          zIndex: 10,
          transition: { duration: 0.38, ease: DEPTH_EASE },
        },
};

export function CompanyServicesSection() {
  const [slideState, setSlideState] = useState<SlideState>({
    index: 0,
    mode: 'morph-next',
    direction: 1,
  });

  // Produk aktif (kiri) dan produk berikutnya (kanan)
  const total = SERVICE_SLIDES.length;
  const currentItem = SERVICE_SLIDES[slideState.index];
  const nextItem = SERVICE_SLIDES[(slideState.index + 1) % total];

  // Majukan carousel sehingga kartu kanan membesar menjadi kartu utama kiri
  const handleNextSlide = () => {
    setSlideState((prev) => ({
      index: (prev.index + 1) % total,
      mode: 'morph-next',
      direction: 1,
    }));
  };

  // Mundurkan carousel sehingga kartu besar kiri mengecil balik ke kanan
  const handlePrevSlide = () => {
    setSlideState((prev) => ({
      index: (prev.index - 1 + total) % total,
      mode: 'morph-prev',
      direction: -1,
    }));
  };

  // Lompat langsung ke slide tertentu lewat indikator titik di kanan bawah
  const handleSelectSlide = (targetIdx: number) => {
    setSlideState((prev) => {
      if (targetIdx === prev.index) return prev;
      if (targetIdx === (prev.index + 1) % total) {
        return { index: targetIdx, mode: 'morph-next', direction: 1 };
      }
      if (targetIdx === (prev.index - 1 + total) % total) {
        return { index: targetIdx, mode: 'morph-prev', direction: -1 };
      }
      return {
        index: targetIdx,
        mode: 'jump',
        direction: targetIdx > prev.index ? 1 : -1,
      };
    });
  };

  const handleRightCardKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleNextSlide();
    }
  };

  return (
    <section
      id="service"
      className="isolate w-full overflow-hidden rounded-[20px] bg-[#0f0f0f] px-4 py-10 text-white sm:rounded-[24px] sm:px-10 sm:py-16 lg:px-[80px] lg:py-[80px]"
    >
      <div className="mx-auto flex max-w-[1346px] flex-col gap-6 sm:gap-10 lg:gap-[56px]">
        {/* Header Section */}
        <div>
          <h2
            data-cursor="text"
            className="w-fit text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px] lg:leading-[66px]"
          >
            <SplitText text="Red System" splitBy="words" stagger={0.055} yOffset={34} />
            <br />
            <SplitText
              text="Products & Services."
              splitBy="words"
              delay={0.1}
              stagger={0.055}
              yOffset={34}
            />
          </h2>
        </div>

        {/* Etalase 2 Kolom dengan Animasi Shared-Element Morph */}
        <FadeContent delay={0.08} yOffset={34} scale={0.97} className="relative">
          <LayoutGroup id="redsystem-services-showcase">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,940fr)_minmax(0,358fr)]">
              {/* Kolom 1: Kartu Showcase Utama yang Diperbesar + Deskripsi Bahasa Indonesia */}
              <div className="flex flex-col gap-5">
                <div className="relative h-[250px] w-full sm:h-[380px] lg:h-[500px]">
                  <AnimatePresence
                    mode="popLayout"
                    initial={false}
                    custom={slideState}
                  >
                    <motion.div
                      key={currentItem.id}
                      layoutId={`service-card-${currentItem.id}`}
                      custom={slideState}
                      variants={leftCardVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{
                        layout: MORPH_SPRING,
                        opacity: { duration: 0.44, ease: DEPTH_EASE },
                        scale: { duration: 0.56, ease: DEPTH_EASE },
                        x: { duration: 0.56, ease: DEPTH_EASE },
                        filter: { duration: 0.44, ease: DEPTH_EASE },
                      }}
                      style={{ borderRadius: 24 }}
                      className="h-full w-full overflow-hidden border border-white/16 bg-[#131313]"
                    >
                      <SpotlightCard
                        spotlightColor="rgba(255, 255, 255, 0.10)"
                        radius={420}
                        className="group relative flex h-full w-full flex-col gap-3.5 p-3.5 sm:gap-5 sm:p-5"
                      >
                        {/* Cahaya Latar Ambien */}
                        <img
                          src={ambientGlowWeb}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-[90px] right-[-30px] h-[380px] w-[380px] max-w-none opacity-90"
                        />
                        <img
                          src={ambientGlowFloor}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-[20px] -left-[40px] h-[180px] w-[320px] max-w-none opacity-80"
                        />

                        {/* Badge Kategori + Tag Sub-bab Laporan */}
                        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                          <motion.div
                            layout="position"
                            layoutId={`service-badge-${currentItem.id}`}
                            transition={{ layout: MORPH_SPRING }}
                            style={{ borderRadius: 9999 }}
                            className="rounded-full bg-white px-4 py-2"
                          >
                            <ShinyText
                              text={currentItem.badge}
                              className="text-[11px] leading-[16px] font-semibold tracking-[0.04em]"
                            />
                          </motion.div>

                          <motion.span
                            initial={{ opacity: 0, x: 8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.36,
                              delay: 0.16,
                              ease: DEPTH_EASE,
                            }}
                            className="text-[11px] leading-[16px] font-medium tracking-[0.04em] text-[#8a8a8a]"
                          >
                            {currentItem.sectionTag}
                          </motion.span>
                        </div>

                        {/* Bingkai Screenshot Utuh (object-contain) */}
                        <motion.div
                          layoutId={`service-frame-${currentItem.id}`}
                          transition={{ layout: MORPH_SPRING }}
                          style={{ borderRadius: 16 }}
                          data-cursor="media"
                          className="relative z-20 flex w-full flex-1 items-center justify-center overflow-hidden border border-white/14 bg-[#0b0b0b] p-2 sm:p-3"
                        >
                          <motion.img
                            layout
                            transition={{ layout: MORPH_SPRING }}
                            src={currentItem.image}
                            alt={currentItem.imageAlt}
                            draggable={false}
                            className="h-full w-full rounded-[10px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          />
                        </motion.div>
                      </SpotlightCard>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Judul & Penjelasan Bahasa Indonesia dengan Animasi Fade */}
                <div className="min-h-0 sm:min-h-[92px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentItem.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.34, ease: DEPTH_EASE }}
                      className="flex flex-col gap-2"
                    >
                      <h3
                        data-cursor="text"
                        className="w-fit text-[20px] leading-[1.3] font-medium tracking-[-0.015em] text-white sm:text-[24px]"
                      >
                        {currentItem.title}
                      </h3>
                      <p className="max-w-[740px] text-[14px] leading-[1.65] font-normal text-[#b8b8b8] sm:text-[15px]">
                        {currentItem.caption}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Kolom 2: Kartu Preview Produk Berikutnya (Tampil khusus desktop lg+ agar mobile ringkas) */}
              <div className="hidden lg:flex lg:h-[500px] lg:flex-col lg:items-end lg:justify-start">
                <div className="relative h-[240px] w-full">
                  <AnimatePresence
                    mode="popLayout"
                    initial={false}
                    custom={slideState}
                  >
                    <motion.div
                      key={nextItem.id}
                      layoutId={`service-card-${nextItem.id}`}
                      custom={slideState}
                      variants={rightCardVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{
                        layout: MORPH_SPRING,
                        opacity: {
                          duration: 0.42,
                          delay: slideState.mode === 'morph-next' ? 0.1 : 0,
                          ease: DEPTH_EASE,
                        },
                        scale: {
                          duration: 0.52,
                          delay: slideState.mode === 'morph-next' ? 0.1 : 0,
                          ease: DEPTH_EASE,
                        },
                        x: {
                          duration: 0.52,
                          delay: slideState.mode === 'morph-next' ? 0.1 : 0,
                          ease: DEPTH_EASE,
                        },
                      }}
                      style={{ borderRadius: 24 }}
                      role="button"
                      tabIndex={0}
                      onClick={handleNextSlide}
                      onKeyDown={handleRightCardKeyDown}
                      aria-label={`Tampilkan ${nextItem.title}`}
                      className="h-full w-full cursor-pointer overflow-hidden border border-white/16 bg-[#131313] text-left transition-colors duration-200 hover:border-white/32 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <SpotlightCard
                        spotlightColor="rgba(255, 255, 255, 0.12)"
                        radius={260}
                        className="group relative flex h-full w-full flex-col gap-3.5 p-3.5"
                      >
                        <img
                          src={ambientGlowMobile}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute top-[65px] left-[55px] h-[220px] w-[260px] max-w-none"
                        />

                        {/* Pill Badge yang Ikut Berpindah Tanpa Distorsi Teks */}
                        <motion.div
                          layout="position"
                          layoutId={`service-badge-${nextItem.id}`}
                          transition={{ layout: MORPH_SPRING }}
                          style={{ borderRadius: 9999 }}
                          className="relative z-20 self-start rounded-full bg-white px-4 py-2"
                        >
                          <ShinyText
                            text={nextItem.badge}
                            className="text-[11px] leading-[16px] font-semibold tracking-[0.04em]"
                          />
                        </motion.div>

                        {/* Frame Screenshot Preview Produk Berikutnya */}
                        <motion.div
                          layoutId={`service-frame-${nextItem.id}`}
                          transition={{ layout: MORPH_SPRING }}
                          style={{ borderRadius: 14 }}
                          data-cursor="media"
                          className="relative z-20 flex w-full flex-1 items-center justify-center overflow-hidden border border-white/14 bg-[#0b0b0b] p-2"
                        >
                          <motion.img
                            layout
                            transition={{ layout: MORPH_SPRING }}
                            src={nextItem.image}
                            alt={nextItem.imageAlt}
                            draggable={false}
                            className="h-full w-full rounded-[8px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </motion.div>
                      </SpotlightCard>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </LayoutGroup>

          {/* Kontrol Carousel Tetap di Kanan Bawah (Indikator Titik + Tombol Prev/Next) */}
          <div className="mt-4 flex items-center justify-between gap-4 sm:mt-6 lg:absolute lg:top-[444px] lg:right-0 lg:z-40 lg:mt-0 lg:justify-end">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Service showcase slides"
            >
              {SERVICE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={slideState.index === idx}
                  aria-label={`View slide ${idx + 1}: ${slide.badge}`}
                  onClick={() => handleSelectSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    slideState.index === idx
                      ? 'w-6 bg-white'
                      : 'w-2 bg-white/25 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous service showcase"
                className="inline-flex size-[44px] items-center justify-center rounded-full border border-white/20 bg-[#0f0f0f] text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#0f0f0f] sm:size-[48px]"
              >
                <ChevronLeft className="size-[18px]" />
              </button>

              <Magnet strength={0.3}>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next service showcase"
                  className="group inline-flex size-[48px] items-center justify-center rounded-full bg-white transition-transform duration-200 hover:scale-105 sm:size-[56px]"
                >
                  <img
                    src={iconChevronRight}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="size-[20px] transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </Magnet>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
