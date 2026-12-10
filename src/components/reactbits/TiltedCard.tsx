/**
 * Komponen efek kemiringan 3D TiltedCard (React Bits) untuk kartu proyek.
 * Menghitung posisi pointer relatif terhadap kartu lalu memiringkannya secara perspektif
 * (rotateX & rotateY) serta memperbesar sedikit saat di-hover pada perangkat mouse.
 */
import { type MouseEvent, type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
}

export function TiltedCard({
  children,
  className = '',
  maxTilt = 6,
  scaleOnHover = 1.015,
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);

  // Pegas halus agar perubahan sudut kemiringan terasa organik
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 22 });
  const springScale = useSpring(scale, { stiffness: 240, damping: 24 });

  // Ubah koordinat kursor menjadi sudut kemiringan X/Y dan sedikit zoom
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    rotateX.set(-py * maxTilt * 2);
    rotateY.set(px * maxTilt * 2);
    scale.set(scaleOnHover);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  return (
    <div style={{ perspective: '1000px' }} className={className}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          scale: springScale,
          transformStyle: 'preserve-3d',
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
