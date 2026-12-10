/**
 * Komponen navigasi utama berbentuk tombol hamburger bulat mengambang di pojok kanan atas
 * beserta drawer panel geser monokrom. Dirancang agar tidak menutupi konten di bagian atas layar,
 * menyorot section yang sedang terlihat, serta mendukung navigasi balik dari halaman Project Preview.
 */
import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../../data/portfolio';
import { Magnet } from '../reactbits/Magnet';

// Daftar ID section yang diambil dari href NAV_LINKS untuk deteksi posisi scroll
const SECTION_IDS = NAV_LINKS.map((item) => item.href.replace('#', ''));

interface NavbarProps {
  currentPage?: 'home' | 'project-preview';
  onNavigateHomeSection?: (href: string) => void;
}

export function Navbar({
  currentPage = 'home',
  onNavigateHomeSection,
}: NavbarProps) {
  // Section yang sedang aktif disorot & status buka/tutup drawer navigasi
  const [activeSection, setActiveSection] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  // Tutup drawer otomatis saat halaman berubah
  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  // Pantau posisi scroll untuk menyorot menu section yang sedang berada di viewport
  useEffect(() => {
    let ticking = false;

    const updateNavState = () => {
      if (currentPage === 'project-preview') {
        setActiveSection('works');
        ticking = false;
        return;
      }

      const triggerLine = window.innerHeight * 0.34;
      let current = 'home';
      let closestTop = -Infinity;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= triggerLine && top > closestTop) {
          closestTop = top;
          current = id;
        }
      }

      // Sorot bagian Quote/Footer apabila pengguna sudah menggulir mendekati dasar halaman
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'quote';
      }

      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPage]);

  // Hentikan smooth scroll sementara drawer terbuka dan dukung tombol Escape untuk menutup
  useEffect(() => {
    if (!menuOpen) return;
    window.__lenis?.stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.__lenis?.start();
    };
  }, [menuOpen]);

  // Handler klik tautan menu: hidupkan lagi Lenis, tutup drawer, dan navigasikan ke beranda jika perlu
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    window.__lenis?.start();
    setMenuOpen(false);

    if (currentPage === 'project-preview' && onNavigateHomeSection) {
      event.preventDefault();
      onNavigateHomeSection(href);
    }
  };

  return (
    <>
      {/* Tombol Pemicu Hamburger Mengambang di Pojok Kanan Atas */}
      <div className="fixed top-5 right-5 z-[70] sm:top-7 sm:right-7 lg:top-8 lg:right-9">
        <Magnet strength={0.2}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-drawer"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className={`inline-flex size-12 items-center justify-center rounded-full border shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-300 sm:size-[52px] ${
              menuOpen
                ? 'border-white bg-white text-[#0f0f0f] hover:bg-[#e5e5e5]'
                : 'border-white/20 bg-[#141414]/90 text-white hover:scale-105 hover:border-white/45 hover:bg-[#0f0f0f]'
            }`}
          >
            {/* Ikon 2 garis yang beranimasi menyilang membentuk tanda X */}
            <span aria-hidden="true" className="relative h-3.5 w-[18px]">
              <motion.span
                initial={false}
                animate={
                  menuOpen
                    ? { y: 6.25, rotate: 45 }
                    : { y: 3.5, rotate: 0 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 left-0 h-[1.5px] w-full origin-center rounded-full bg-current"
              />
              <motion.span
                initial={false}
                animate={
                  menuOpen
                    ? { y: 6.25, rotate: -45 }
                    : { y: 9.5, rotate: 0 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 left-0 h-[1.5px] w-full origin-center rounded-full bg-current"
              />
            </span>
          </button>
        </Magnet>
      </div>

      {/* Lapisan Latar & Panel Drawer Geser Monokrom */}
      <AnimatePresence>
        {menuOpen ? (
          <>
            {/* Backdrop gelap blur; klik di luar drawer akan menutup menu */}
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[3px]"
            />

            {/* Panel Drawer Kanan */}
            <motion.aside
              key="nav-drawer"
              id="site-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site Navigation"
              initial={{ x: '108%', opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '108%', opacity: 0.7 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-3 right-3 bottom-3 z-[65] flex w-[calc(100vw-24px)] max-w-[380px] flex-col justify-between overflow-y-auto rounded-[24px] border border-white/14 bg-[#0f0f0f]/96 p-6 pt-20 text-white shadow-[0_28px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:top-5 sm:right-5 sm:bottom-5 sm:p-8 sm:pt-24"
            >
              {/* Daftar Tautan Navigasi Utama */}
              <div className="flex flex-col">
                <div className="border-b border-white/10 pb-4">
                  <span
                    data-cursor="text"
                    className="inline-block text-[12px] font-medium tracking-[0.1em] text-[#737373] uppercase"
                  >
                    CokVrinda.
                  </span>
                </div>

                <nav
                  aria-label="Primary Navigation"
                  className="mt-6 flex flex-col gap-1"
                >
                  {NAV_LINKS.map((item, idx) => {
                    const id = item.href.replace('#', '');
                    const isActive = activeSection === id;
                    const indexLabel = String(idx + 1).padStart(2, '0');

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(event) => handleLinkClick(event, item.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group flex items-center justify-between rounded-xl px-2 py-2.5 transition-all duration-200 hover:translate-x-1.5 ${
                          isActive
                            ? 'text-white'
                            : 'text-[#999999] hover:text-white'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="text-[11px] font-medium tracking-[0.06em] text-[#666666] transition-colors group-hover:text-[#999999]">
                            {indexLabel}
                          </span>
                          <span className="text-[24px] leading-[1.2] font-medium tracking-[-0.02em] sm:text-[26px]">
                            {item.label}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full transition-opacity duration-200 ${
                            isActive
                              ? 'bg-white opacity-100'
                              : 'bg-white/40 opacity-0 group-hover:opacity-60'
                          }`}
                        />
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Tombol CTA Kontak & Keterangan Laporan di Bagian Bawah Drawer */}
              <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6">
                <Magnet strength={0.18} className="w-full">
                  <a
                    href="#contact"
                    onClick={(event) => handleLinkClick(event, '#contact')}
                    className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] leading-[20px] font-medium text-[#0f0f0f] transition-colors duration-200 hover:bg-[#e5e5e5]"
                  >
                    Get in touch
                  </a>
                </Magnet>

                <p className="text-center text-[11px] tracking-[0.04em] text-[#737373]">
                  Red System · Internship Report 2026
                </p>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
