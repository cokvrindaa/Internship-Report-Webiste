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
  blur?: boolean;
}

export function FadeContent({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  yOffset = 28,
  blur = false,
}: FadeContentProps) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: yOffset,
        ...(blur ? { filter: 'blur(8px)' } : {}),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        ...(blur ? { filter: 'blur(0px)' } : {}),
      }}
      viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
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
