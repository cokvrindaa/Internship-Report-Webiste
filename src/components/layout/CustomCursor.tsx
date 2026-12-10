/**
 * Komponen kursor kustom bundar adaptif berbasis Motion + Portal DOM.
 * Secara otomatis menyesuaikan bentuk dan warna kursor saat melewati latar terang/gelap
 * (via mix-blend-difference) serta berubah wujud saat hover pada tautan, teks besar,
 * kartu proyek ("VIEW ↗"), foto/media (cincin berlubang), atau kolom input.
 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// Variasi tampilan kursor kustom sesuai elemen yang disentuh pointer
type CursorVariant = 'default' | 'pointer' | 'text' | 'view' | 'media' | 'input';

interface CursorVisualState {
  variant: CursorVariant;
  label: string;
}

// Status awal kursor ketika berada di area netral
const DEFAULT_STATE: CursorVisualState = {
  variant: 'default',
  label: '',
};

// Konfigurasi pegas animasi untuk cincin pengikut agar halus namun responsif
const SPRING_CONFIG = {
  stiffness: 420,
  damping: 30,
  mass: 0.42,
};

// Mendeteksi varian kursor berdasarkan atribut data-cursor atau tag HTML di bawah pointer
function resolveCursorState(target: Element | null): CursorVisualState {
  if (!target) return DEFAULT_STATE;

  const explicit = target.closest<HTMLElement>('[data-cursor]');
  if (explicit) {
    const type = explicit.dataset.cursor as CursorVariant | undefined;
    const label = explicit.dataset.cursorLabel ?? '';
    if (
      type === 'default' ||
      type === 'pointer' ||
      type === 'text' ||
      type === 'view' ||
      type === 'media' ||
      type === 'input'
    ) {
      return { variant: type, label };
    }
  }

  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return { variant: 'input', label: '' };
  }

  if (
    target.closest(
      'a, button, [role="button"], [role="tab"], summary, label[for]',
    )
  ) {
    return { variant: 'pointer', label: '' };
  }

  return DEFAULT_STATE;
}

export function CustomCursor() {
  const [isEligible, setIsEligible] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorState, setCursorState] = useState<CursorVisualState>(DEFAULT_STATE);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const ringX = useSpring(rawX, SPRING_CONFIG);
  const ringY = useSpring(rawY, SPRING_CONFIG);

  const hasMovedRef = useRef(false);
  const isVisibleRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number }>({ x: -120, y: -120 });
  const stateRef = useRef<CursorVisualState>(DEFAULT_STATE);

  // Deteksi perangkat mouse presisi (bukan layar sentuh) & hormati preferensi reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEligibility = () => {
      const eligible = finePointerQuery.matches && !reducedMotionQuery.matches;
      setIsEligible(eligible);
      if (!eligible) {
        isVisibleRef.current = false;
        setIsVisible(false);
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    updateEligibility();
    finePointerQuery.addEventListener('change', updateEligibility);
    reducedMotionQuery.addEventListener('change', updateEligibility);

    return () => {
      finePointerQuery.removeEventListener('change', updateEligibility);
      reducedMotionQuery.removeEventListener('change', updateEligibility);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  // Sembunyikan kursor bawaan hanya ketika kursor mouse kustom aktif dan terlihat
  useEffect(() => {
    if (!isEligible || !isVisible) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [isEligible, isVisible]);

  // Pasang listener pointer, scroll, dan keyboard global (tanpa re-render berlebihan saat menggerakkan mouse)
  useEffect(() => {
    if (!isEligible) return;

    const commitStateIfChanged = (next: CursorVisualState) => {
      if (
        stateRef.current.variant === next.variant &&
        stateRef.current.label === next.label
      ) {
        return;
      }
      stateRef.current = next;
      setCursorState(next);
    };

    const syncFromPoint = () => {
      if (!isVisibleRef.current) return;
      const { x, y } = lastPointRef.current;
      if (x < 0 || y < 0) return;
      const el = document.elementFromPoint(x, y);
      commitStateIfChanged(resolveCursorState(el));
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        if (isVisibleRef.current) {
          isVisibleRef.current = false;
          setIsVisible(false);
        }
        return;
      }

      const x = event.clientX;
      const y = event.clientY;
      lastPointRef.current = { x, y };

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        rawX.jump(x);
        rawY.jump(y);
        ringX.jump(x);
        ringY.jump(y);
      } else {
        rawX.set(x);
        rawY.set(y);
      }

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      const target =
        event.target instanceof Element
          ? event.target
          : document.elementFromPoint(x, y);
      commitStateIfChanged(resolveCursorState(target));
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        isVisibleRef.current = false;
        setIsVisible(false);
        return;
      }
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(syncFromPoint);
      });
    };

    const handleHide = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      setIsPressed(false);
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        handleHide();
      }
    };

    let scrollRaf = 0;
    const handleScroll = () => {
      if (!isVisibleRef.current || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        syncFromPoint();
      });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(syncFromPoint);
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('blur', handleHide);
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mouseleave', handleHide);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('blur', handleHide);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mouseleave', handleHide);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
    };
  }, [isEligible, rawX, rawY, ringX, ringY]);

  if (!isEligible || typeof document === 'undefined') {
    return null;
  }

  const { variant, label } = cursorState;
  const isNormalOverlay = variant === 'view' || variant === 'media';
  const showBlendRing = isVisible && !isNormalOverlay;
  const showBlendDot = isVisible && (variant === 'default' || variant === 'input');

  const blendRingSize =
    variant === 'text'
      ? 84
      : variant === 'pointer'
        ? 52
        : variant === 'input'
          ? 24
          : 34;

  const isFilledBlend = variant === 'pointer' || variant === 'text';

  return createPortal(
    <>
      {/* 1A. Lingkaran luar adaptif (otomatis membalik putih <-> hitam sesuai latar) */}
      <motion.div
        aria-hidden="true"
        data-custom-cursor="ring"
        data-cursor-variant={variant}
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] mix-blend-difference will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={false}
            animate={{
              width: blendRingSize,
              height: blendRingSize,
              opacity: showBlendRing ? 1 : 0,
              scale: showBlendRing ? (isPressed ? 0.82 : 1) : 0.45,
              backgroundColor: isFilledBlend
                ? 'rgba(255, 255, 255, 1)'
                : 'rgba(255, 255, 255, 0)',
              borderColor: isFilledBlend
                ? 'rgba(255, 255, 255, 0)'
                : 'rgba(255, 255, 255, 0.92)',
            }}
            transition={{
              type: 'spring',
              stiffness: 430,
              damping: 32,
              mass: 0.45,
              opacity: { duration: 0.16, ease: 'easeOut' },
              backgroundColor: { duration: 0.18, ease: 'easeOut' },
              borderColor: { duration: 0.18, ease: 'easeOut' },
            }}
            className="rounded-full border-[1.5px]"
          />
        </div>
      </motion.div>

      {/* 1B. Titik presisi tengah tanpa jeda (zero-lag) dengan mix-blend-difference */}
      <motion.div
        aria-hidden="true"
        data-custom-cursor="dot"
        data-cursor-variant={variant}
        style={{ x: rawX, y: rawY }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] mix-blend-difference will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={false}
            animate={{
              width: variant === 'input' ? 2 : 8,
              height: variant === 'input' ? 18 : 8,
              opacity: showBlendDot ? 1 : 0,
              scale: showBlendDot ? (isPressed ? 0.65 : 1) : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 520,
              damping: 34,
              opacity: { duration: 0.14, ease: 'easeOut' },
            }}
            className="rounded-full bg-white"
          />
        </div>
      </motion.div>

      {/* 2A. Badge lingkaran gelap penuh untuk kartu proyek ("VIEW ↗" / "PREVIEW ↗") */}
      <motion.div
        aria-hidden="true"
        data-custom-cursor="badge"
        data-cursor-variant={variant}
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={false}
            animate={{
              opacity: isVisible && variant === 'view' ? 1 : 0,
              scale:
                isVisible && variant === 'view' ? (isPressed ? 0.86 : 1) : 0.45,
            }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 28,
              opacity: { duration: 0.16, ease: 'easeOut' },
            }}
            className="flex size-[84px] items-center justify-center gap-0.5 rounded-full border border-white/20 bg-[#0f0f0f] text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)]"
          >
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
              {label || 'VIEW'}
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 stroke-[2.2]" />
          </motion.div>
        </div>
      </motion.div>

      {/* 2B. Cincin transparan khusus media/foto agar warna asli gambar tetap jernih */}
      <motion.div
        aria-hidden="true"
        data-custom-cursor="media-ring"
        data-cursor-variant={variant}
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={false}
            animate={{
              opacity: isVisible && variant === 'media' ? 1 : 0,
              scale:
                isVisible && variant === 'media' ? (isPressed ? 0.85 : 1) : 0.5,
            }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 28,
              opacity: { duration: 0.16, ease: 'easeOut' },
            }}
            className="flex size-[68px] items-center justify-center rounded-full border-[1.5px] border-white/90 bg-white/10 shadow-[0_6px_24px_rgba(0,0,0,0.28)]"
          />
        </div>
      </motion.div>

      {/* 2C. Titik tengah di dalam cincin media */}
      <motion.div
        aria-hidden="true"
        data-custom-cursor="media-dot"
        data-cursor-variant={variant}
        style={{ x: rawX, y: rawY }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={false}
            animate={{
              opacity: isVisible && variant === 'media' ? 1 : 0,
              scale:
                isVisible && variant === 'media' ? (isPressed ? 0.7 : 1) : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 520,
              damping: 32,
              opacity: { duration: 0.14, ease: 'easeOut' },
            }}
            className="size-[6px] rounded-full bg-white shadow-[0_0_0_1.5px_rgba(15,15,15,0.45)]"
          />
        </div>
      </motion.div>
    </>,
    document.body,
  );
}
