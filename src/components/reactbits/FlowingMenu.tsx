/**
 * Komponen daftar interaktif FlowingMenu (React Bits) untuk section Tools.
 * Saat baris di-hover (desktop) atau di-tap (sentuh), tirai putih berisi marquee berjalan
 * muncul tepat dari sisi terdekat (atas atau bawah) tempat kursor masuk/keluar.
 */
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';

// Struktur satu item baris menu FlowingMenu
export interface FlowingMenuItemData {
  id: string;
  label: string;
  subtitle: string;
  tags: string[];
  icon: ReactNode;
}

interface FlowingMenuProps {
  items: FlowingMenuItemData[];
  speedSeconds?: number;
}

// Menghitung kuadrat jarak Euclidean untuk membandingkan kedekatan titik pointer ke tepi elemen
function distMetric(x: number, y: number, x2: number, y2: number): number {
  const xDiff = x - x2;
  const yDiff = y - y2;
  return xDiff * xDiff + yDiff * yDiff;
}

// Menentukan apakah kursor masuk/keluar paling dekat dengan sisi atas atau bawah baris
function findClosestEdge(
  mouseX: number,
  mouseY: number,
  width: number,
  height: number,
): 'top' | 'bottom' {
  const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0);
  const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height);
  return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
}

interface FlowingMenuRowProps {
  item: FlowingMenuItemData;
  index: number;
  speedSeconds: number;
  isTouchActive: boolean;
  onTouchToggle: (id: string) => void;
}

function FlowingMenuRow({
  item,
  index,
  speedSeconds,
  isTouchActive,
  onTouchToggle,
}: FlowingMenuRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Animasi masuk/keluar tirai marquee putih berdasarkan arah tepi (atas/bawah)
  const animateIn = (edge: 'top' | 'bottom') => {
    if (!marqueeRef.current || !marqueeInnerRef.current) return;
    const fromY = edge === 'top' ? '-101%' : '101%';
    const innerFromY = edge === 'top' ? '101%' : '-101%';

    if (prefersReducedMotion) {
      marqueeRef.current.style.transform = 'translate3d(0, 0%, 0)';
      marqueeInnerRef.current.style.transform = 'translate3d(0, 0%, 0)';
      return;
    }

    animate(
      marqueeRef.current,
      { y: [fromY, '0%'] },
      { duration: 0.56, ease: [0.16, 1, 0.3, 1] },
    );
    animate(
      marqueeInnerRef.current,
      { y: [innerFromY, '0%'] },
      { duration: 0.56, ease: [0.16, 1, 0.3, 1] },
    );
  };

  const animateOut = (edge: 'top' | 'bottom') => {
    if (!marqueeRef.current || !marqueeInnerRef.current) return;
    const toY = edge === 'top' ? '-101%' : '101%';
    const innerToY = edge === 'top' ? '101%' : '-101%';

    if (prefersReducedMotion) {
      marqueeRef.current.style.transform = `translate3d(0, ${toY}, 0)`;
      marqueeInnerRef.current.style.transform = `translate3d(0, ${innerToY}, 0)`;
      return;
    }

    animate(
      marqueeRef.current,
      { y: toY },
      { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
    );
    animate(
      marqueeInnerRef.current,
      { y: innerToY },
      { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
    );
  };

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    if (!rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
    );
    animateIn(edge);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    if (!rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
    );
    animateOut(edge);
  };

  const wasTouchActiveRef = useRef(false);

  useEffect(() => {
    if (wasTouchActiveRef.current && !isTouchActive) {
      animateOut('bottom');
    }
    wasTouchActiveRef.current = isTouchActive;
  }, [isTouchActive]);

  // Handler sentuhan (mobile/tablet) untuk buka-tutup tirai marquee lewat klik/tap
  const handleClick = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    if (isTouchActive) {
      onTouchToggle('');
    } else {
      animateIn('top');
      onTouchToggle(item.id);
    }
  };

  const renderMarqueeTrack = (keyPrefix: string) =>
    item.tags.map((tag, tagIdx) => (
      <div
        key={`${keyPrefix}-${tagIdx}`}
        className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
      >
        <span className="text-[clamp(1.35rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-[#0f0f0f] uppercase">
          {item.label}
        </span>
        <span className="inline-flex h-[40px] items-center gap-2.5 rounded-full bg-[#0f0f0f] px-4 text-[12px] font-medium whitespace-nowrap text-white sm:h-[48px] sm:px-5 sm:text-[13px]">
          <span className="flex size-5 items-center justify-center text-white/90">
            {item.icon}
          </span>
          <span>{tag}</span>
        </span>
      </div>
    ));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.58, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-white/14 last:border-b"
    >
      <div
        ref={rowRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="relative overflow-hidden"
      >
      {/* Tampilan Baris Normal Sebelum Hover */}
      <button
        type="button"
        aria-label={`${item.label} — ${item.subtitle}`}
        className="flex w-full items-center justify-between gap-4 px-2 py-6 text-left transition-colors sm:px-4 sm:py-8 lg:px-6 lg:py-9"
      >
        <div className="flex items-baseline gap-4 sm:gap-7">
          <span className="font-mono text-[12px] tracking-[0.06em] text-[#737373] sm:text-[13px]">
            0{index + 1}
          </span>
          <span className="text-[clamp(1.45rem,3.4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-white uppercase">
            {item.label}
          </span>
        </div>

        <span className="hidden text-right text-[13px] font-normal text-[#999999] sm:inline-block lg:text-[15px]">
          {item.subtitle}
        </span>
      </button>

      {/* Tirai Marquee Cair Berarah (Muncul dari atas/bawah sesuai posisi kursor) */}
      <div
        ref={marqueeRef}
        aria-hidden="true"
        style={{ transform: 'translate3d(0, 101%, 0)' }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-white will-change-transform"
      >
        <div
          ref={marqueeInnerRef}
          style={{ transform: 'translate3d(0, -101%, 0)' }}
          className="flex h-full w-full items-center will-change-transform"
        >
          <div
            className="flowing-marquee-track flex w-max items-center"
            style={{ animationDuration: `${speedSeconds}s` }}
          >
            <div className="flex shrink-0 items-center">{renderMarqueeTrack('a')}</div>
            <div className="flex shrink-0 items-center">{renderMarqueeTrack('b')}</div>
          </div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}

export function FlowingMenu({ items, speedSeconds = 18 }: FlowingMenuProps) {
  const [touchActiveId, setTouchActiveId] = useState<string>('');

  return (
    <div className="w-full overflow-hidden">
      {items.map((item, index) => (
        <FlowingMenuRow
          key={item.id}
          item={item}
          index={index}
          speedSeconds={speedSeconds}
          isTouchActive={touchActiveId === item.id}
          onTouchToggle={setTouchActiveId}
        />
      ))}
    </div>
  );
}
