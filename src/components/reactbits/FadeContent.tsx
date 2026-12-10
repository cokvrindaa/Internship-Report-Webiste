/**
 * Komponen pembungkus FadeContent (React Bits).
 * Memberikan animasi muncul bertahap (fade-in + geser vertikal ringan + opsional blur)
 * setiap kali elemen children memasuki viewport saat halaman digulir.
 */
import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FadeContentProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  scale?: number;
  blur?: boolean;
  viewportMargin?: string;
}

export function FadeContent({
  children,
  className = '',
  delay = 0,
  duration = 0.72,
  yOffset = 32,
  scale = 1,
  blur = false,
  viewportMargin = '0px 0px -16px 0px',
}: FadeContentProps) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: yOffset,
        ...(scale !== 1 ? { scale } : {}),
        ...(blur ? { filter: 'blur(8px)' } : {}),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        ...(scale !== 1 ? { scale: 1 } : {}),
        ...(blur ? { filter: 'blur(0px)' } : {}),
      }}
      viewport={{ once: false, amount: 'some', margin: viewportMargin }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
