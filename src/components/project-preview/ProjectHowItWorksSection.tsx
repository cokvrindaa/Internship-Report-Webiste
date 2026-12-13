/**
 * Section penjelasan teknis yang dapat digunakan ulang pada halaman Project Preview
 * (Integrasi Front-End, Back-End MVC, dan Integrasi Filament) secara bertahap dari langkah 01 hingga 04.
 * Menampilkan track geser horizontal 2 kartu per tampilan dengan drag mouse + tombol panah,
 * serta popup modal detail apabila salah satu kartu diklik.
 */
import { Fragment, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import iconArrowRight from '../../assets/icon-arrow-right.svg';
import type { MvcStepItem } from '../../data/projectPreview';
import { FadeContent } from '../reactbits/FadeContent';
import { SplitText } from '../reactbits/SplitText';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface ProjectHowItWorksSectionProps {
  // ID unik section untuk landmark DOM serta atribut aria-labelledby popup modal
  sectionId?: string;
  heading: string;
  subtitle: string;
  steps: MvcStepItem[];
  // Aktifkan penyesuaian tinggi & bayangan tepi ketika section menjadi bagian dari tumpukan kartu (stacking cards)
  isStacked?: boolean;
}

export function ProjectHowItWorksSection({
  sectionId = 'process-section',
  heading,
  subtitle,
  steps,
  isStacked = false,
}: ProjectHowItWorksSectionProps) {
  const modalTitleId = `${sectionId}-modal-title`;
  // Indeks langkah yang sedang dibuka di popup modal (null jika tertutup) & halaman track aktif (0 atau 1)
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [activePage, setActivePage] = useState<0 | 1>(0);

  const trackRef = useRef<HTMLDivElement>(null);
  // Menyimpan status drag mouse supaya gerakan menggeser tidak memicu klik buka modal
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const activeStep = activeStepIndex !== null ? steps[activeStepIndex] : null;

  // Reset modal & posisi track carousel ke halaman awal apabila data proyek berubah
  useEffect(() => {
    setActiveStepIndex(null);
    setActivePage(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0 });
    }
  }, [steps]);

  // Kunci scroll Lenis saat popup modal terbuka dan aktifkan navigasi keyboard (Escape, Panah Kiri/Kanan)
  useEffect(() => {
    if (activeStepIndex === null) return;
    window.__lenis?.stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveStepIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveStepIndex((prev) =>
          prev === null ? 0 : (prev + 1) % steps.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveStepIndex((prev) =>
          prev === null ? 0 : (prev - 1 + steps.length) % steps.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.__lenis?.start();
    };
  }, [activeStepIndex, steps.length]);

  // Geser track carousel ke halaman 0 (langkah 01–02) atau halaman 1 (langkah 03–04)
  const scrollToPage = (page: 0 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const isDesktopTwoUp = window.innerWidth >= 768;
    const targetLeft =
      page === 0 ? 0 : isDesktopTwoUp ? track.clientWidth + 44 : track.scrollWidth / 2;
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActivePage(page);
  };

  // Perbarui indikator halaman aktif saat pengguna menggeser track secara manual
  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const nextPage: 0 | 1 = track.scrollLeft > track.clientWidth * 0.45 ? 1 : 0;
    setActivePage((prev) => (prev === nextPage ? prev : nextPage));
  };

  // Handler drag mouse horizontal pada track kartu MVC
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !trackRef.current) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
    trackRef.current.style.scrollBehavior = 'auto';
    trackRef.current.style.scrollSnapType = 'none';
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const delta = event.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 6) {
      dragRef.current.moved = true;
    }
    trackRef.current.scrollLeft = dragRef.current.startScrollLeft - delta;
  };

  const stopDragging = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (trackRef.current) {
      trackRef.current.style.scrollBehavior = '';
      trackRef.current.style.scrollSnapType = '';
    }
  };

  // Konten popup modal pratinjau langkah teknis (dirender ke document.body via React Portal)
  const modalContent = (
    <AnimatePresence>
      {activeStep ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveStepIndex(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[780px] rounded-[24px] border border-white/16 bg-[#0f0f0f] p-6 text-white shadow-2xl sm:p-8"
          >
            {/* Baris Header Modal */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[14px] leading-[20px] font-semibold tracking-[0.06em] text-[#999999]">
                  {activeStep.stepNumber} / 0{steps.length}
                </span>
                <span className="rounded-full border border-white/16 bg-white/8 px-3 py-1 text-[11px] leading-[16px] font-semibold tracking-[0.06em] text-white">
                  {activeStep.roleLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveStepIndex(null)}
                aria-label="Close step preview"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-[#cccccc] transition-colors hover:bg-white hover:text-[#0f0f0f]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Area Gambar Langkah MVC yang Diperbesar */}
            <div
              data-cursor={activeStep.image ? 'media' : undefined}
              className="mt-5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[16px] border border-white/16 bg-[#111111] p-4 sm:p-5"
            >
              {activeStep.image ? (
                <img
                  src={activeStep.image}
                  alt={activeStep.imageAlt ?? activeStep.title}
                  className="max-h-full max-w-full rounded-[10px] object-contain"
                />
              ) : null}
            </div>

            {/* Judul & Penjelasan Detail Langkah */}
            <div className="mt-6 flex flex-col gap-2">
              <h3
                id={modalTitleId}
                className="text-[22px] leading-[1.25] font-semibold tracking-[-0.015em] text-white sm:text-[26px]"
              >
                {activeStep.title}
              </h3>
              <p className="text-[14px] leading-[24px] font-normal text-[#cccccc] sm:text-[15px]">
                {activeStep.description}
              </p>
            </div>

            {/* Kontrol Pengalih Langkah 01–04 di Bagian Bawah Modal */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-1.5">
                {steps.map((step, idx) => {
                  const isCurrent = idx === activeStepIndex;
                  return (
                    <button
                      key={step.stepNumber}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      aria-label={`Jump to step ${step.stepNumber}: ${step.title}`}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.06em] transition-colors ${
                        isCurrent
                          ? 'bg-white text-[#0f0f0f]'
                          : 'border border-white/14 bg-white/5 text-[#999999] hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {step.stepNumber}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + steps.length) % steps.length,
                    )
                  }
                  aria-label="Previous step"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/16 text-[#e8e8e8] transition-colors hover:bg-white hover:text-[#0f0f0f]"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % steps.length,
                    )
                  }
                  aria-label="Next step"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/16 text-[#e8e8e8] transition-colors hover:bg-white hover:text-[#0f0f0f]"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <section
      id={sectionId}
      aria-label={heading}
      className={`w-full overflow-hidden rounded-[20px] bg-[#0f0f0f] px-4 py-11 text-white sm:rounded-[24px] sm:px-10 sm:py-20 lg:flex lg:flex-col lg:justify-center lg:px-[80px] ${
        isStacked
          ? 'border border-white/14 lg:min-h-[calc(100svh-112px)] lg:py-[64px]'
          : 'lg:min-h-[calc(100svh-44px)] lg:py-[88px]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1346px] flex-col gap-6 sm:gap-9 lg:gap-[44px]">
        {/* Header Section + Tombol Panah Geser Kiri/Kanan */}
        <FadeContent className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col items-start gap-3">
            <h2
              data-cursor="text"
              className="w-fit text-[38px] leading-[1.12] font-semibold tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px] lg:leading-[64px]"
            >
              <SplitText text={heading} splitBy="words" stagger={0.055} yOffset={34} />
            </h2>

            <p className="max-w-[820px] text-[15px] leading-[24px] font-normal text-[#999999] lg:text-[16px]">
              {subtitle}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToPage(0)}
              disabled={activePage === 0}
              aria-label="Scroll to steps 01–02"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0f0f0f] disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToPage(1)}
              disabled={activePage === 1}
              aria-label="Scroll to steps 03–04"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#0f0f0f] disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </FadeContent>

        {/* Track Horizontal 2 Kartu Per Tampilan (01->02 dan 03->04) */}
        <FadeContent delay={0.08} className="w-full">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerLeave={stopDragging}
            onPointerCancel={stopDragging}
            className="flex w-full cursor-grab snap-x snap-mandatory items-stretch overflow-x-auto scroll-smooth select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
          >
            {steps.map((step, index) => {
              const snapClass =
                index === 0 || index === 2 ? 'snap-start' : 'snap-start md:snap-none';

              return (
                <Fragment key={step.stepNumber}>
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 'some' }}
                    transition={{
                      duration: 0.6,
                      delay: Math.min(index, 2) * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`w-[86%] shrink-0 md:w-[calc((100%-44px)/2)] ${snapClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (dragRef.current.moved) {
                          dragRef.current.moved = false;
                          return;
                        }
                        setActiveStepIndex(index);
                      }}
                      data-cursor="view"
                      data-cursor-label="VIEW"
                      aria-label={`Inspect step ${step.stepNumber}: ${step.title}`}
                      className="block h-full w-full rounded-[24px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <SpotlightCard
                        spotlightColor="rgba(255, 255, 255, 0.09)"
                        radius={340}
                        className="flex h-full min-h-[430px] w-full flex-col gap-5 rounded-[24px] border border-white/16 bg-[#1a1a1a] p-5 transition-colors duration-200 hover:border-white/35 sm:p-6 lg:min-h-[480px]"
                      >
                        {/* Header Kartu Langkah (Nomor & Role MVC) */}
                        <div className="flex h-[28px] w-full items-center justify-between gap-2">
                          <span className="text-[14px] leading-[20px] font-semibold tracking-[0.06em] text-[#999999]">
                            {step.stepNumber}
                          </span>
                          <span className="rounded-full border border-white/16 bg-white/8 px-3 py-1 text-[10px] leading-[14px] font-semibold tracking-[0.06em] whitespace-nowrap text-white">
                            {step.roleLabel}
                          </span>
                        </div>

                        {/* Slot Screenshot Kode MVC dari Laporan PKL */}
                        <div className="flex h-[210px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-white/16 bg-[#111111] p-3 sm:h-[240px] sm:p-4 lg:h-[270px]">
                          {step.image ? (
                            <img
                              src={step.image}
                              alt={step.imageAlt ?? step.title}
                              draggable={false}
                              className="max-h-full max-w-full rounded-[8px] object-contain"
                            />
                          ) : null}
                        </div>

                        {/* Judul & Deskripsi Singkat Langkah */}
                        <div className="flex flex-col gap-2">
                          <h3 className="text-[20px] leading-[28px] font-semibold tracking-[-0.01em] text-white sm:text-[22px]">
                            {step.title}
                          </h3>
                          <p className="text-[14px] leading-[22px] font-normal text-[#cccccc]">
                            {step.description}
                          </p>
                        </div>
                      </SpotlightCard>
                    </button>
                  </motion.div>

                  {/* Konektor Panah Melingkar Antar Langkah MVC */}
                  {index < steps.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="flex w-[32px] shrink-0 items-center justify-center md:w-[44px]"
                    >
                      <div className="flex size-[30px] items-center justify-center rounded-full border border-white/16 bg-[#1a1a1a] md:size-[34px]">
                        <img
                          src={iconArrowRight}
                          alt=""
                          aria-hidden="true"
                          width={14}
                          height={14}
                          className="size-[14px] shrink-0"
                        />
                      </div>
                    </div>
                  ) : null}
                </Fragment>
              );
            })}
          </div>
        </FadeContent>
      </div>

      {typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null}
    </section>
  );
}
