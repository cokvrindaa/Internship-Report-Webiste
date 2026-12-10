/**
 * Section galeri preview 2 baris besar ("PREVIEW.") pada halaman Project Preview.
 * Baris 1 menampilkan judul vertikal miring "PREVIEW." di kolom kiri bersama track horizontal atas,
 * sedangkan Baris 2 membentang penuh di bawahnya. Setiap baris memiliki scroll/drag inertia
 * independen, pergeseran parallax berlawanan arah saat scroll vertikal, serta lightbox zoom.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  type MotionValue,
} from 'motion/react';
import type { ProjectGalleryItem } from '../../data/projectPreview';
import { FadeContent } from '../reactbits/FadeContent';
import { SplitText } from '../reactbits/SplitText';

// Membatasi angka agar tetap berada dalam rentang [min, max]
function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

interface SmoothGalleryRowProps {
  items: ProjectGalleryItem[];
  smoothProgress: MotionValue<number>;
  parallaxDirection: 1 | -1;
  baseIndex: number;
  onSelectItem: (index: number) => void;
  ariaLabel: string;
}

// Komponen satu baris galeri horizontal mandiri dengan fisika inertia & parallax scroll
function SmoothGalleryRow({
  items,
  smoothProgress,
  parallaxDirection,
  baseIndex,
  onSelectItem,
  ariaLabel,
}: SmoothGalleryRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const targetScrollLeftRef = useRef(0);
  const currentScrollLeftRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const prevProgressRef = useRef(0);
  const clearDidDragTimeoutRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Menghentikan animasi loop requestAnimationFrame saat drag/unmount
  const stopLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    isAnimatingRef.current = false;
  }, []);

  // Menjalankan interpolasi linear (lerp) rAF agar gulir/lemparan drag meluncur halus
  const startLoop = useCallback(() => {
    if (isAnimatingRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    isAnimatingRef.current = true;

    const tick = () => {
      const el = trackRef.current;
      if (!el) {
        isAnimatingRef.current = false;
        rafIdRef.current = null;
        return;
      }

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const target = clamp(targetScrollLeftRef.current, 0, maxScroll);
      targetScrollLeftRef.current = target;

      const next =
        currentScrollLeftRef.current +
        (target - currentScrollLeftRef.current) * 0.12;

      if (Math.abs(target - next) < 0.35) {
        currentScrollLeftRef.current = target;
        el.scrollLeft = target;
        isAnimatingRef.current = false;
        rafIdRef.current = null;
        return;
      }

      currentScrollLeftRef.current = next;
      el.scrollLeft = next;
      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, []);

  // Pasang sinkronisasi parallax scroll vertikal berlawanan arah & wheel horizontal pada track
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxRange = prefersReducedMotion
      ? 0
      : window.innerWidth >= 1024
        ? 140
        : 72;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const initialProgress = smoothProgress.get();
    prevProgressRef.current = initialProgress;

    const initialLeft =
      parallaxRange === 0
        ? 0
        : clamp(
            Math.round(
              (parallaxDirection > 0 ? initialProgress : 1 - initialProgress) *
                parallaxRange,
            ),
            0,
            maxScroll,
          );

    track.scrollLeft = initialLeft;
    currentScrollLeftRef.current = initialLeft;
    targetScrollLeftRef.current = initialLeft;

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const deltaProgress = latest - prevProgressRef.current;
      prevProgressRef.current = latest;

      if (
        isDraggingRef.current ||
        parallaxRange === 0 ||
        Math.abs(deltaProgress) <= 0.00001
      ) {
        return;
      }

      const el = trackRef.current;
      if (!el) return;
      const currentMaxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

      targetScrollLeftRef.current = clamp(
        targetScrollLeftRef.current +
          deltaProgress * parallaxDirection * parallaxRange,
        0,
        currentMaxScroll,
      );
      startLoop();
    });

    const handleWheel = (event: WheelEvent) => {
      const isHorizontalIntent =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        (event.shiftKey && event.deltaY !== 0);
      if (!isHorizontalIntent) return;

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      if (delta === 0) return;

      const el = trackRef.current;
      if (!el) return;
      const currentMaxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

      const canScrollInDirection =
        (delta < 0 && targetScrollLeftRef.current > 0) ||
        (delta > 0 && targetScrollLeftRef.current < currentMaxScroll);
      if (!canScrollInDirection) return;

      event.preventDefault();
      targetScrollLeftRef.current = clamp(
        targetScrollLeftRef.current + delta,
        0,
        currentMaxScroll,
      );
      startLoop();
    };

    track.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      unsubscribe();
      track.removeEventListener('wheel', handleWheel);
      stopLoop();
      if (clearDidDragTimeoutRef.current !== null) {
        window.clearTimeout(clearDidDragTimeoutRef.current);
      }
    };
  }, [parallaxDirection, smoothProgress, startLoop, stopLoop]);

  // Sinkronkan referensi scrollLeft bila track digeser lewat sentuhan layar (touch swipe)
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || isAnimatingRef.current || isDraggingRef.current) return;
    currentScrollLeftRef.current = track.scrollLeft;
    targetScrollLeftRef.current = track.scrollLeft;
  };

  // Handler drag mouse horizontal dengan momentum inertia dan toleransi klik 6px
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    if (clearDidDragTimeoutRef.current !== null) {
      window.clearTimeout(clearDidDragTimeoutRef.current);
      clearDidDragTimeoutRef.current = null;
    }

    stopLoop();
    const startLeft = track.scrollLeft;
    currentScrollLeftRef.current = startLeft;
    targetScrollLeftRef.current = startLeft;
    isDraggingRef.current = true;
    didDragRef.current = false;

    let lastX = event.clientX;
    let totalDrag = 0;
    let velocity = 0;

    const handleWindowPointerMove = (moveEvent: PointerEvent) => {
      const el = trackRef.current;
      if (!el || !isDraggingRef.current) return;

      const step = lastX - moveEvent.clientX;
      lastX = moveEvent.clientX;
      totalDrag += Math.abs(step);
      velocity = velocity * 0.65 + step * 0.35;

      if (totalDrag > 6 && !didDragRef.current) {
        didDragRef.current = true;
        setIsDragging(true);
      }

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const nextLeft = clamp(currentScrollLeftRef.current + step, 0, maxScroll);
      currentScrollLeftRef.current = nextLeft;
      targetScrollLeftRef.current = nextLeft;
      el.scrollLeft = nextLeft;
    };

    const cleanupDrag = () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', cleanupDrag);
      window.removeEventListener('pointercancel', cleanupDrag);

      isDraggingRef.current = false;
      setIsDragging(false);

      const el = trackRef.current;
      if (el) {
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        targetScrollLeftRef.current = clamp(
          targetScrollLeftRef.current + velocity * 14,
          0,
          maxScroll,
        );
        startLoop();
      }

      clearDidDragTimeoutRef.current = window.setTimeout(() => {
        didDragRef.current = false;
        clearDidDragTimeoutRef.current = null;
      }, 0);
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', cleanupDrag);
    window.addEventListener('pointercancel', cleanupDrag);
  };

  return (
    <div
      ref={trackRef}
      role="region"
      aria-label={ariaLabel}
      onScroll={handleScroll}
      onPointerDown={handlePointerDown}
      className={`w-full overflow-x-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div className="flex w-max gap-4 sm:gap-[22px] lg:gap-[24px]">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            data-cursor="media"
            aria-label={`Open ${item.caption}`}
            onClick={() => {
              if (didDragRef.current) {
                didDragRef.current = false;
                return;
              }
              onSelectItem(baseIndex + idx);
            }}
            style={item.bgColor ? { backgroundColor: item.bgColor } : undefined}
            className="group relative aspect-[16/10] w-[84vw] shrink-0 overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#f5f5f5] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f0f0f] sm:w-[540px] sm:rounded-[24px] lg:w-[660px] xl:w-[740px] 2xl:w-[820px]"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              draggable={false}
              className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                item.fit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

interface ProjectGallerySectionProps {
  row1: ProjectGalleryItem[];
  row2: ProjectGalleryItem[];
  hasBottomLink?: boolean;
}

export function ProjectGallerySection({
  row1: galleryRow1,
  row2: galleryRow2,
  hasBottomLink = true,
}: ProjectGallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  // Indeks foto galeri yang sedang diperbesar di lightbox modal (null = tertutup)
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const allItems = [...galleryRow1, ...galleryRow2];
  const activeItem =
    activeItemIndex !== null ? allItems[activeItemIndex] ?? null : null;

  // Pantau progres scroll section untuk menggerakkan parallax Baris 1 & Baris 2 secara berlawanan
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  // Kunci scroll Lenis dan dengarkan tombol keyboard (Escape, ArrowLeft/Right) selama lightbox terbuka
  useEffect(() => {
    if (activeItemIndex === null) return;
    window.__lenis?.stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItemIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveItemIndex((prev) =>
          prev === null ? 0 : (prev + 1) % allItems.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveItemIndex((prev) =>
          prev === null ? 0 : (prev - 1 + allItems.length) % allItems.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.__lenis?.start();
    };
  }, [activeItemIndex, allItems.length]);

  // Modal lightbox monokrom untuk melihat gambar galeri dalam ukuran penuh & berwarna
  const lightboxModal = (
    <AnimatePresence>
      {activeItem && activeItemIndex !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveItemIndex(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[1040px] rounded-[24px] border border-white/16 bg-[#0f0f0f] p-5 text-white shadow-2xl sm:p-7"
          >
            {/* Bagian Atas Modal (Nomor Urut, Judul, & Tombol Tutup) */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 text-[13px] leading-[20px] font-semibold tracking-[0.06em] text-[#999999]">
                  {String(activeItemIndex + 1).padStart(2, '0')} /{' '}
                  {String(allItems.length).padStart(2, '0')}
                </span>
                <h3
                  id="gallery-lightbox-title"
                  className="truncate text-[15px] leading-[22px] font-medium text-white sm:text-[16px]"
                >
                  {activeItem.caption}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveItemIndex(null)}
                aria-label="Close gallery preview"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#cccccc] transition-colors hover:bg-white hover:text-[#0f0f0f]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Panggung Gambar Utama Berwarna Penuh */}
            <div
              data-cursor="media"
              className="mt-4 aspect-[16/10] max-h-[72vh] w-full overflow-hidden rounded-[16px] border border-white/14 bg-[#141414]"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Kontrol Indikator Titik & Panah Sebelumnya/Berikutnya */}
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-1.5">
                {allItems.map((item, idx) => {
                  const isCurrent = idx === activeItemIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveItemIndex(idx)}
                      aria-label={`View ${item.caption}`}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        isCurrent
                          ? 'w-6 bg-white'
                          : 'w-2 bg-white/25 hover:bg-white/55'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveItemIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + allItems.length) % allItems.length,
                    )
                  }
                  aria-label="Previous gallery preview"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/16 text-[#e8e8e8] transition-colors hover:bg-white hover:text-[#0f0f0f]"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveItemIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % allItems.length,
                    )
                  }
                  aria-label="Next gallery preview"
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
      ref={sectionRef}
      aria-label="Project Preview Gallery"
      className={`w-full overflow-x-clip pt-8 sm:pt-20 lg:pt-[108px] ${
        hasBottomLink ? 'pb-0' : 'pb-10 sm:pb-20 lg:pb-[108px]'
      }`}
    >
      {/* Judul Horizontal PREVIEW. Khusus Mobile & Tablet */}
      <FadeContent className="mb-4 lg:hidden">
        <h2
          data-cursor="text"
          className="w-fit text-[44px] leading-none font-bold tracking-[-0.03em] text-[#0f0f0f] sm:text-[60px]"
        >
          <SplitText text="PREVIEW." stagger={0.04} />
        </h2>
      </FadeContent>

      {/* Tata Letak Galeri 2 Baris Kartu Besar */}
      <div className="flex flex-col gap-4 sm:gap-[22px] lg:gap-[24px]">
        {/* Baris 1: Tipografi Vertikal Samping "PREVIEW." + Track Kartu Baris 1 */}
        <div className="flex w-full items-stretch lg:gap-[22px] xl:gap-[24px]">
          <FadeContent className="hidden shrink-0 items-center justify-center self-stretch overflow-hidden lg:flex lg:w-[136px] xl:w-[152px]">
            <div data-cursor="text" className="-rotate-90 select-none">
              <span
                aria-hidden="true"
                className="block text-[84px] leading-[0.9] font-bold tracking-[-0.03em] whitespace-nowrap text-[#0f0f0f] xl:text-[94px] 2xl:text-[104px]"
              >
                PREVIEW.
              </span>
            </div>
          </FadeContent>

          <FadeContent delay={0.06} yOffset={34} scale={0.98} className="min-w-0 flex-1">
            <SmoothGalleryRow
              items={galleryRow1}
              smoothProgress={smoothProgress}
              parallaxDirection={1}
              baseIndex={0}
              onSelectItem={setActiveItemIndex}
              ariaLabel="Project preview gallery row 1"
            />
          </FadeContent>
        </div>

        {/* Baris 2: Track Kartu Baris 2 Membentang Penuh dari Kiri */}
        <FadeContent delay={0.14} yOffset={38} scale={0.98} className="w-full">
          <SmoothGalleryRow
            items={galleryRow2}
            smoothProgress={smoothProgress}
            parallaxDirection={-1}
            baseIndex={galleryRow1.length}
            onSelectItem={setActiveItemIndex}
            ariaLabel="Project preview gallery row 2"
          />
        </FadeContent>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(lightboxModal, document.body)
        : null}
    </section>
  );
}
