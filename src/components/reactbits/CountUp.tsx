/**
 * Komponen animasi angka CountUp (React Bits).
 * Menghitung naik secara mulus dari nilai awal (from) menuju nilai target (to)
 * ketika elemen masuk ke viewport, dengan dukungan angka desimal serta awalan/akhiran.
 */
import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

interface CountUpProps {
  to: number;
  from?: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  to,
  from = 0,
  decimals = 0,
  duration = 1.4,
  delay = 0.1,
  prefix = '',
  suffix = '',
  className = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    prefersReducedMotion ? to.toFixed(decimals) : from.toFixed(decimals),
  );

  // Jalankan interpolasi angka saat terlihat di layar dan reset jika keluar viewport
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(to.toFixed(decimals));
      return;
    }

    if (!isInView) {
      setDisplay(from.toFixed(decimals));
      return;
    }

    const controls = animate(from, to, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, from, to, decimals, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
