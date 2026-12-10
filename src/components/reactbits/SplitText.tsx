/**
 * Komponen tipografi SplitText (React Bits).
 * Memecah teks menjadi per karakter ('chars') atau per kata ('words') di dalam wrapper
 * bertopeng (masked overflow-hidden), lalu memunculkannya dari bawah ke atas secara berurutan.
 */
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface SplitTextProps {
  text: string;
  className?: string;
  splitBy?: 'chars' | 'words';
  delay?: number;
  stagger?: number;
  duration?: number;
  yOffset?: number;
  triggerOnMount?: boolean;
}

export function SplitText({
  text,
  className = '',
  splitBy = 'chars',
  delay = 0,
  stagger = 0.035,
  duration = 0.65,
  yOffset = 48,
  triggerOnMount = false,
}: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  // Pisahkan teks menjadi array karakter atau kata tergantung mode splitBy
  const units = splitBy === 'words' ? text.split(' ') : Array.from(text);
  const shouldAnimate = Boolean(prefersReducedMotion || triggerOnMount || isInView);

  return (
    <span ref={containerRef} className={`inline-block ${className}`} aria-label={text}>
      {units.map((unit, index) => {
        const isSpace = unit === ' ';

        return (
          <span
            key={`${unit}-${index}`}
            className="-mb-[0.06em] inline-block overflow-hidden pb-[0.06em] align-bottom"
            aria-hidden="true"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={prefersReducedMotion ? false : { opacity: 0, y: yOffset }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : shouldAnimate
                    ? {
                        duration,
                        delay: delay + index * stagger,
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : { duration: 0.15, delay: 0 }
              }
            >
              {isSpace ? '\u00A0' : unit}
              {splitBy === 'words' && index < units.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
