/**
 * Komponen animasi teks BlurText (React Bits).
 * Memecah kalimat menjadi kata per kata, lalu memunculkannya secara berurutan (stagger)
 * dari kondisi blur + bergeser ke bawah menjadi tajam ketika memasuki viewport.
 */
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  yOffset?: number;
}

export function BlurText({
  text,
  className = '',
  delay = 0,
  stagger = 0.04,
  duration = 0.6,
  yOffset = 16,
}: BlurTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  // Deteksi apakah elemen teks sedang terlihat di dalam layar
  const isInView = useInView(containerRef, { once: false, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const shouldAnimate = Boolean(prefersReducedMotion || isInView);

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block will-change-[transform,opacity,filter]"
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: yOffset, filter: 'blur(10px)' }
          }
          animate={
            shouldAnimate
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: yOffset, filter: 'blur(10px)' }
          }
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
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
}
