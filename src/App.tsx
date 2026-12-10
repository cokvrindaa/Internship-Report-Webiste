/**
 * Komponen utama (root) aplikasi Portofolio & Laporan Web PKL.
 * Mengatur routing SPA antara halaman utama ('/') dan halaman Project Preview
 * multi-proyek (seperti Lummora Villa & Sepatu Store), sinkronisasi posisi scroll
 * via Lenis, serta membungkus aplikasi dengan kursor kustom, smooth scroll, dan navbar.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import {
  PAGE_TRANSITION_COVER_MS,
  PAGE_TRANSITION_HOLD_MS,
  PAGE_TRANSITION_REVEAL_MS,
  PageTransitionOverlay,
  type TransitionPhase,
} from './components/layout/PageTransitionOverlay';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { AboutCompanySection } from './components/sections/AboutCompanySection';
import { CompanyServicesSection } from './components/sections/CompanyServicesSection';
import { HeroSection } from './components/sections/HeroSection';
import { IntroSection } from './components/sections/IntroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { QuoteFooterSection } from './components/sections/QuoteFooterSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ToolsSection } from './components/sections/ToolsSection';
import { PROJECT_PREVIEWS_BY_PATH } from './data/projectPreview';
import { ProjectPreviewPage } from './pages/ProjectPreviewPage';

// Konstanta path fallback dan judul tab browser halaman beranda
const DEFAULT_PREVIEW_PATH = '/projects/lummora-villa';
const HOME_TITLE = 'Cok Vrinda Chandra Dasa — Portfolio & Web PKL';

// Menentukan path halaman preview aktif jika URL cocok dengan registry proyek, selain itu null (beranda)
function resolvePreviewPathFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const normalized = window.location.pathname.replace(/\/+$/, '') || '/';
  return PROJECT_PREVIEWS_BY_PATH[normalized] ? normalized : null;
}

export default function App() {
  // State path preview aktif (null = beranda), fase transisi tirai hitam, serta ref target scroll
  const [previewPath, setPreviewPath] = useState<string | null>(resolvePreviewPathFromLocation);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const previewPathRef = useRef<string | null>(previewPath);
  const lastHomeScrollYRef = useRef<number | null>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const instantHomeScrollRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const isTransitioningRef = useRef(false);
  const activePreview = previewPath ? PROJECT_PREVIEWS_BY_PATH[previewPath] ?? null : null;

  // Jaga ref path selalu mutakhir agar listener popstate membaca nilai terbaru tanpa re-subscribe
  previewPathRef.current = previewPath;

  // Batalkan seluruh timer animasi transisi yang masih berjalan
  const clearTransitionTimers = useCallback(() => {
    for (const timerId of timersRef.current) {
      window.clearTimeout(timerId);
    }
    timersRef.current = [];
  }, []);

  // Jalankan sekuens tirai split-shutter hitam: covering -> swap route (holding) -> revealing -> idle
  const runPageTransition = useCallback(
    (commitRoute: () => void) => {
      if (isTransitioningRef.current) return;

      // Lewati tirai transisi jika pengguna mengaktifkan preferensi reduce-motion
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        commitRoute();
        return;
      }

      clearTransitionTimers();
      isTransitioningRef.current = true;
      window.__lenis?.stop();
      setTransitionPhase('covering');

      const t1 = window.setTimeout(() => {
        commitRoute();
        setTransitionPhase('holding');

        const t2 = window.setTimeout(() => {
          setTransitionPhase('revealing');

          const t3 = window.setTimeout(() => {
            isTransitioningRef.current = false;
            setTransitionPhase('idle');
            window.__lenis?.resize();
            window.__lenis?.start();
          }, PAGE_TRANSITION_REVEAL_MS);

          timersRef.current.push(t3);
        }, PAGE_TRANSITION_HOLD_MS);

        timersRef.current.push(t2);
      }, PAGE_TRANSITION_COVER_MS);

      timersRef.current.push(t1);
    },
    [clearTransitionTimers],
  );

  // Bersihkan timer transisi bila komponen root di-unmount
  useEffect(() => {
    return () => {
      clearTransitionTimers();
      isTransitioningRef.current = false;
      window.__lenis?.start();
    };
  }, [clearTransitionTimers]);

  // Perbarui judul tab browser sesuai halaman dan nama proyek aktif
  useEffect(() => {
    document.title = activePreview
      ? `${activePreview.titleTop} ${activePreview.titleBottom} — Project Preview | Cok Vrinda`
      : HOME_TITLE;
  }, [activePreview]);

  // Matikan scrollRestoration otomatis browser agar posisi halaman tidak melompat sebelum tirai menutup
  useEffect(() => {
    if (typeof window === 'undefined' || !('scrollRestoration' in window.history)) return;
    window.history.scrollRestoration = 'manual';
  }, []);

  // Dengarkan tombol Back/Forward browser dan putar animasi tirai hitam saat berpindah rute
  useEffect(() => {
    const handlePopState = () => {
      const nextPreviewPath = resolvePreviewPathFromLocation();
      if (nextPreviewPath === previewPathRef.current) {
        return;
      }

      // Bila ada transisi aktif yang belum tuntas saat user menekan Back/Forward berulang kali, sinkronkan segera
      if (isTransitioningRef.current) {
        clearTransitionTimers();
        isTransitioningRef.current = false;
        if (nextPreviewPath === null) {
          instantHomeScrollRef.current = true;
          pendingSectionRef.current =
            window.location.hash || (lastHomeScrollYRef.current !== null ? '__RESTORE_Y__' : '#works');
        }
        setPreviewPath(nextPreviewPath);
        setTransitionPhase('idle');
        window.__lenis?.start();
        return;
      }

      runPageTransition(() => {
        if (nextPreviewPath === null) {
          instantHomeScrollRef.current = true;
          pendingSectionRef.current =
            window.location.hash || (lastHomeScrollYRef.current !== null ? '__RESTORE_Y__' : '#works');
        }
        setPreviewPath(nextPreviewPath);
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [clearTransitionTimers, runPageTransition]);

  // Atur posisi scroll ketika berpindah halaman dan hitung ulang ukuran dokumen untuk Lenis
  useEffect(() => {
    window.__lenis?.resize();

    if (activePreview) {
      window.__lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      return;
    }

    const targetHref = pendingSectionRef.current;
    if (!targetHref) return;
    pendingSectionRef.current = null;

    const shouldSnapInstant = instantHomeScrollRef.current;
    instantHomeScrollRef.current = false;

    // Tunggu 2 frame animasi + jeda singkat supaya tinggi DOM beranda sudah stabil sebelum scroll
    let raf2 = 0;
    let timerId = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        timerId = window.setTimeout(() => {
          window.__lenis?.resize();
          if (targetHref === '__RESTORE_Y__') {
            const savedY = lastHomeScrollYRef.current ?? 0;
            if (shouldSnapInstant) {
              window.__lenis?.scrollTo(savedY, { immediate: true, force: true });
              window.scrollTo(0, savedY);
            } else {
              window.__lenis?.scrollTo(savedY, { duration: 0.8 });
              if (!window.__lenis) window.scrollTo({ top: savedY, behavior: 'smooth' });
            }
            return;
          }
          if (targetHref === '#home') {
            if (shouldSnapInstant) {
              window.__lenis?.scrollTo(0, { immediate: true, force: true });
              window.scrollTo(0, 0);
            } else {
              window.__lenis?.scrollTo(0, { duration: 1.0 });
              if (!window.__lenis) window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
          }
          const targetEl = document.querySelector<HTMLElement>(targetHref);
          if (!targetEl) return;
          if (shouldSnapInstant) {
            if (window.__lenis) {
              window.__lenis.scrollTo(targetEl, { offset: -24, immediate: true, force: true });
            } else {
              const targetY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 24);
              window.scrollTo({ top: targetY, behavior: 'auto' });
            }
            return;
          }
          if (window.__lenis) {
            window.__lenis.scrollTo(targetEl, { offset: -24, duration: 1.05 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }, shouldSnapInstant ? 16 : 40);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [activePreview]);

  // Handler navigasi SPA menuju halaman detail proyek disertai transisi tirai hitam
  const navigateToPreview = useCallback(
    (path: string) => {
      const normalized = (path || DEFAULT_PREVIEW_PATH).replace(/\/+$/, '');
      const targetPath = PROJECT_PREVIEWS_BY_PATH[normalized] ? normalized : DEFAULT_PREVIEW_PATH;
      if (previewPathRef.current === null) {
        lastHomeScrollYRef.current = window.scrollY;
      }
      runPageTransition(() => {
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
        setPreviewPath(targetPath);
      });
    },
    [runPageTransition],
  );

  // Handler navigasi SPA kembali ke beranda beserta section hash tujuannya
  const navigateToHome = useCallback(
    (sectionHref?: string) => {
      const cleanHash = sectionHref && sectionHref.startsWith('#') ? sectionHref : '';
      const nextUrl = cleanHash ? `/${cleanHash}` : '/';

      // Bila sedang di halaman preview, tutup layar dengan tirai hitam lalu lompat langsung ke section tujuan
      if (previewPath !== null) {
        instantHomeScrollRef.current = true;
        runPageTransition(() => {
          pendingSectionRef.current = cleanHash || '#home';
          window.history.pushState({}, '', nextUrl);
          setPreviewPath(null);
        });
        return;
      }

      pendingSectionRef.current = cleanHash || '#home';
      window.history.pushState({}, '', nextUrl);
      setPreviewPath(null);
    },
    [previewPath, runPageTransition],
  );

  return (
    <MotionConfig reducedMotion="user">
      {/* Komponen global: kursor bundar adaptif, smooth scroll, navbar, & overlay transisi halaman */}
      <CustomCursor />
      <SmoothScroll />
      <Navbar
        currentPage={activePreview ? 'project-preview' : 'home'}
        onNavigateHomeSection={navigateToHome}
      />
      <PageTransitionOverlay phase={transitionPhase} />

      {/* Kontainer utama halaman */}
      <div className="min-h-screen w-full bg-white text-[#0f0f0f]">
        {activePreview ? (
          <ProjectPreviewPage
            key={activePreview.slug}
            project={activePreview}
            onNavigateHome={navigateToHome}
          />
        ) : (
          <main className="flex w-full flex-col gap-4 p-3 sm:gap-[22px] sm:p-[22px]">
            <HeroSection />
            <IntroSection />
            <AboutCompanySection />
            <CompanyServicesSection />
            <SkillsSection />
            <ToolsSection />
            <ProjectsSection onOpenProjectPreview={navigateToPreview} />
            <QuoteFooterSection />
          </main>
        )}
      </div>
    </MotionConfig>
  );
}
