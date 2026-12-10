/**
 * Komponen overlay transisi halaman 5 kolom hitam bertingkat (Staggered Vertical Split-Shutter).
 * Saat berpindah dari halaman daftar proyek ke Project Preview (maupun sebaliknya):
 * 1. Fase 'covering': Tirai atas & bawah pada tiap kolom menutup ke tengah secara berurutan dari kanan ke kiri.
 * 2. Fase 'holding': Layar tertutup penuh #050505 sesaat agar pergantian rute & posisi scroll berlangsung mulus.
 * 3. Fase 'revealing': Tirai membuka kembali dari tengah ke atas & bawah secara berurutan dari kiri ke kanan.
 */
import { motion } from 'motion/react';

// Fase siklus hidup animasi transisi antar halaman
export type TransitionPhase = 'idle' | 'covering' | 'holding' | 'revealing';

// Konstanta durasi tiap fase transisi dalam milidetik (sinkron dengan timer di App.tsx)
export const PAGE_TRANSITION_COVER_MS = 650;
export const PAGE_TRANSITION_HOLD_MS = 110;
export const PAGE_TRANSITION_REVEAL_MS = 700;

// Indeks 5 kolom vertikal (0 = paling kiri, 4 = paling kanan) dan kurva easing halus
const COLUMNS = [0, 1, 2, 3, 4] as const;
const SHUTTER_EASE = [0.76, 0, 0.24, 1] as const;
const COLUMN_STAGGER_S = 0.055;
const COVER_DURATION_S = 0.42;
const REVEAL_DURATION_S = 0.46;

interface PageTransitionOverlayProps {
  phase: TransitionPhase;
}

export function PageTransitionOverlay({ phase }: PageTransitionOverlayProps) {
  // Jangan merender elemen ke DOM saat tidak ada transisi yang berjalan
  if (phase === 'idle') return null;

  const isRevealing = phase === 'revealing';
  const blockPointer = phase === 'covering' || phase === 'holding';

  return (
    <div
      key="page-transition-shutter"
      aria-hidden="true"
      data-page-transition={phase}
      className={`fixed inset-0 z-[90] grid grid-cols-5 overflow-hidden ${
        blockPointer ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {COLUMNS.map((colIndex) => {
        // Menutup kanan -> kiri saat covering; membuka kiri -> kanan saat revealing
        const delay = isRevealing
          ? colIndex * COLUMN_STAGGER_S
          : (COLUMNS.length - 1 - colIndex) * COLUMN_STAGGER_S;
        const duration = isRevealing ? REVEAL_DURATION_S : COVER_DURATION_S;
        const targetScaleY = isRevealing ? 0 : 1;

        return (
          <div
            key={colIndex}
            // Overlap 1px ke kanan (-mr-px) mencegah celah subpixel tipis di antara kolom
            className="relative -mr-px h-full w-[calc(100%+1px)] overflow-hidden"
          >
            {/* Paruh Atas Tirai: memanjang dari atas menuju garis tengah (50.6% agar rapat) */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: targetScaleY }}
              transition={{ duration, delay, ease: SHUTTER_EASE }}
              className="absolute inset-x-0 top-0 h-[50.6%] origin-top bg-[#050505] will-change-transform"
            />

            {/* Paruh Bawah Tirai: memanjang dari bawah menuju garis tengah (50.6% agar rapat) */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: targetScaleY }}
              transition={{ duration, delay, ease: SHUTTER_EASE }}
              className="absolute inset-x-0 bottom-0 h-[50.6%] origin-bottom bg-[#050505] will-change-transform"
            />
          </div>
        );
      })}
    </div>
  );
}
