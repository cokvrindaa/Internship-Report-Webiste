/**
 * Section tautan langsung situs live proyek (jika tersedia).
 * Mengatur jarak vertikal simetris di tengah ruang putih antara galeri dan footer,
 * dilengkapi efek Magnet, garis bawah animasi saat hover, serta badge kursor "VISIT ↗".
 */
import { ArrowUpRight } from 'lucide-react';
import { FadeContent } from '../reactbits/FadeContent';
import { Magnet } from '../reactbits/Magnet';

interface ProjectLiveLinkSectionProps {
  liveUrl: string;
}

export function ProjectLiveLinkSection({ liveUrl }: ProjectLiveLinkSectionProps) {
  return (
    <section
      aria-label="Live Project Link"
      className="flex w-full items-center justify-center px-4 py-12 sm:px-10 sm:py-20 lg:px-[120px] lg:py-[124px]"
    >
      <FadeContent blur yOffset={34} duration={0.75} className="flex w-full justify-center">
        <Magnet strength={0.15}>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            data-cursor-label="VISIT"
            className="group relative inline-flex max-w-full items-center justify-center gap-1.5 text-center text-[clamp(1.02rem,3.4vw,2.75rem)] leading-[1.32] font-semibold tracking-[-0.02em] whitespace-nowrap text-[#0f0f0f] sm:gap-0 sm:tracking-[-0.015em]"
          >
            {/* Teks URL dengan garis bawah tipis yang melebar saat di-hover */}
            <span className="relative">
              {liveUrl}
              <span
                aria-hidden="true"
                className="absolute right-0 -bottom-1 left-0 h-[2px] origin-left scale-x-0 bg-[#0f0f0f] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </span>
            {/* Ikon panah diposisikan absolut di sm+ agar teks URL tepat simetris di tengah layar */}
            <span className="inline-flex shrink-0 sm:absolute sm:top-1/2 sm:left-full sm:ml-3 sm:-translate-y-1/2">
              <ArrowUpRight className="size-[0.78em] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </Magnet>
      </FadeContent>
    </section>
  );
}
