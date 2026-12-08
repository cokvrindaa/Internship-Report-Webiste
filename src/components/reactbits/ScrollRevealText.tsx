import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

interface ScrollWordProps {
  word: string;
  isLast: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  baseOpacity: number;
}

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
}

export function ScrollRevealText({
  text,
  className = '',
  baseOpacity = 0.16,
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.86', 'end 0.48'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    mass: 0.25,
  });

  const words = text.split(' ');
  const total = words.length;
  const overlap = 1.6;
  const step = 1 / (total + overlap);

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => {
        const start = index * step;
        const end = Math.min(1, start + step * (1 + overlap));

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
