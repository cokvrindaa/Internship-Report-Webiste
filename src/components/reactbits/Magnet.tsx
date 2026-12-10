/**
 * Komponen efek magnet Magnet (React Bits).
 * Membuat tombol atau elemen anak di dalamnya sedikit tertarik mengikuti posisi kursor
 * saat di-hover di desktop, lalu membal kembali ke titik tengah ketika mouse menjauh.
 */
import { type MouseEvent, type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagnetProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  disabled?: boolean;
}

export function Magnet({
  children,
  className = '',
  strength = 0.25,
  disabled = false,
}: MagnetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Nilai pergeseran X/Y yang diperhalus menggunakan pegas Motion
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.4 });

  // Hitung jarak kursor terhadap pusat elemen lalu tarik sesuai faktor strength
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((event.clientX - centerX) * strength);
    y.set((event.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      <motion.div style={{ x: springX, y: springY }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
