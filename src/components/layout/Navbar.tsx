import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/portfolio';
import { Magnet } from '../reactbits/Magnet';

const SECTION_IDS = NAV_LINKS.map((item) => item.href.replace('#', ''));

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateNavState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);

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

      // Highlight quote/footer when scrolled near bottom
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
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out ${
        isScrolled
          ? 'px-3 pt-3 sm:px-6 sm:pt-4'
          : 'px-3 pt-3 sm:px-[22px] sm:pt-[22px]'
      }`}
    >
      <header
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
          isScrolled
            ? 'max-w-[1040px] rounded-full border border-white/15 bg-[#0f0f0f]/86 px-4 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-6 sm:py-3'
            : 'max-w-none rounded-[20px] border border-transparent bg-transparent px-5 py-5 sm:rounded-[24px] sm:px-6 sm:py-[26px] lg:px-10 lg:py-[30px]'
        }`}
      >
        {/* Mobile Brand Label */}
        <a
          href="#home"
          className="text-[16px] font-medium tracking-[-0.02em] text-white md:hidden"
        >
          CokVrinda.
        </a>

        {/* Desktop & Tablet Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden items-center md:flex ${
            isScrolled ? 'gap-4 lg:gap-8' : 'gap-4 lg:gap-10'
          }`}
        >
          {NAV_LINKS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative whitespace-nowrap px-[2px] py-1 leading-[24px] transition-colors duration-200 ${
                  isScrolled ? 'text-[14px] lg:text-[15px]' : 'text-[14px] lg:text-[16px]'
                } ${
                  isActive
                    ? 'font-medium text-white'
                    : 'font-normal text-[#d4d4d4] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-white transition-all duration-300 ease-out ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop & Tablet CTA */}
        <div className="hidden shrink-0 md:block">
          <Magnet strength={0.2}>
            <a
              href="#contact"
              className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-white font-medium text-[#0f0f0f] transition-all duration-200 hover:bg-[#e5e5e5] ${
                isScrolled
                  ? 'px-5 py-2.5 text-[13px] leading-[18px] lg:text-[14px]'
                  : 'px-5 py-3 text-[14px] leading-[20px] lg:px-6 lg:py-[14px] lg:text-[15px]'
              }`}
            >
              Get in touch
            </a>
          </Magnet>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/15 md:hidden"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>

      {/* Floating Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2.5 max-w-[1040px] overflow-hidden rounded-[22px] border border-white/15 bg-[#0f0f0f]/95 px-4 py-4 shadow-[0_20px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                      isActive
                        ? 'bg-white/12 font-medium text-white'
                        : 'text-[#d4d4d4] hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2.5 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#0f0f0f]"
              >
                Get in touch
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
