/**
 * Komponen ScrollRevealText (React Bits) untuk efek teks berubah warna/opasitas per kata saat scroll.
 * Mengubah opasitas setiap kata secara bertahap dari baseOpacity (redup) ke 1 (hitam pekat)
 * mengikuti progres scroll halaman atau kontainer sticky parent via targetRef.
 */
import { useRef, type RefObject } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from 'motion/react';

interface ScrollWordProps {
  word: string;
  isLast: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  baseOpacity: number;
}

// Merender satu kata yang opasitasnya dipetakan langsung ke rentang progres scroll
function ScrollWord({
  word,
  isLast,
  progress,
  range,
  baseOpacity,
}: ScrollWordProps) {
  const opacity = useTransform(progress, range, [baseOpacity, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block will-change-[opacity]"
      aria-hidden="true"
    >
      {word}
      {isLast ? '' : '\u00A0'}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  baseOpacity?: number;
  offset?: UseScrollOptions['offset'];
  targetRef?: RefObject<HTMLElement | null>;
  progressRange?: [number, number];
}

export function ScrollRevealText({
  text,
  className = '',
  baseOpacity = 0.16,
  offset = ['start 0.86', 'end 0.48'],
  targetRef,
  progressRange = [0, 1],
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Pantau progres scroll terhadap section target (mendukung section sticky)
  const { scrollYProgress } = useScroll({
    target: targetRef ?? containerRef,
    offset,
  });

  // Perhalus progres scroll dengan spring agar perubahan opasitas tidak patah-patah
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.28,
  });

  // Hitung jendela progres [start, end] bertumpang tindih per kata supaya transisi terasa mengalir
  const words = text.split(' ');
  const total = words.length;
  const [rangeStart, rangeEnd] = progressRange;
  const span = Math.max(0.01, rangeEnd - rangeStart);
  const overlap = 1.6;
  const step = span / (total + overlap);

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => {
        const start = rangeStart + index * step;
        const end = Math.min(rangeEnd, start + step * (1 + overlap));

        return (
          <ScrollWord
            key={`${word}-${index}`}
            word={word}
            isLast={index === total - 1}
            progress={smoothProgress}
            range={[start, end]}
            baseOpacity={baseOpacity}
          />
        );
      })}
    </span>
  );
}
