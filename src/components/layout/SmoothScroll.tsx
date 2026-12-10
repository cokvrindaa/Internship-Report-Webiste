/**
 * Komponen global penyedia smooth scrolling vertikal menggunakan library Lenis.
 * Mengambil alih gulir roda mouse/sentuhan agar terasa halus, menyimpannya di window.__lenis
 * agar komponen lain (modal/drawer) bisa menjeda scroll, serta mencegat klik tautan anchor (#section).
 */
import { useEffect } from 'react';
import Lenis from 'lenis';

// Deklarasi global agar instance Lenis dapat diakses dari mana saja via window.__lenis
declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Nonaktifkan smooth scroll jika pengguna memilih prefers-reduced-motion di OS
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;

    // Loop requestAnimationFrame untuk memperbarui fisika Lenis di setiap frame
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Tangani seluruh klik link anchor (#id) agar menggulir mulus ke target section
    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector<HTMLElement>(href);
      if (!targetEl) return;

      event.preventDefault();
      // Pastikan Lenis kembali aktif bila sebelumnya dijeda oleh drawer/modal
      lenis.start();
      if (href === '#home') {
        lenis.scrollTo(0, { duration: 1.1 });
      } else {
        lenis.scrollTo(targetEl, { offset: -24, duration: 1.15 });
      }
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);

    // Bersihkan listener dan hancurkan instance Lenis saat komponen di-unmount
    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return null;
}
