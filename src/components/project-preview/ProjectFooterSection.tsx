/**
 * Komponen footer penutup khusus halaman Project Preview Lummora Villa.
 * Menampilkan wordmark lebar penuh "CokVrindaChandraDasa", keterangan hak cipta,
 * serta daftar tautan navigasi yang mengembalikan pengguna ke section terkait di beranda.
 */
import { NAV_LINKS } from '../../data/portfolio';

interface ProjectFooterSectionProps {
  onNavigateSection: (href: string) => void;
}

export function ProjectFooterSection({ onNavigateSection }: ProjectFooterSectionProps) {
  return (
    <footer className="flex w-full flex-col gap-8 overflow-hidden rounded-[20px] bg-[#0f0f0f] pt-10 pb-8 text-white sm:rounded-[24px] sm:pt-16 sm:pb-10 lg:gap-9 lg:pt-[80px] lg:pb-[48px]">
      {/* Wordmark Raksasa Mengikuti Lebar Kontainer (Container Query) */}
      <div
        className="flex w-full items-center justify-center overflow-hidden px-3 sm:px-5"
        style={{ containerType: 'inline-size' }}
      >
        <p
          data-cursor="text"
          className="w-full text-center text-[clamp(1.25rem,8.0cqi,10.5rem)] leading-[1.03] font-medium tracking-[-0.03em] whitespace-nowrap text-white select-none"
        >
          CokVrindaChandraDasa
        </p>
      </div>

      {/* Baris Bawah: Hak Cipta & Tautan Kembali ke Section Beranda */}
      <div className="w-full px-5 sm:px-10 lg:px-[80px]">
        <div className="mx-auto flex w-full max-w-[1346px] flex-col-reverse items-center justify-between gap-5 md:flex-row">
          <p className="text-center text-[13px] leading-[20px] text-[#999999] sm:text-[14px] md:text-left">
            Copyright © 2026 Cok Vrinda All Rights Reserved.
          </p>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:gap-x-9"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateSection(item.href);
                }}
                className="px-[2px] py-1 text-[14px] leading-[24px] text-[#e8e8e8] transition-colors hover:text-white sm:text-[16px]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
