import React, { useRef, useState } from 'react';
import { useMotionPreference } from '@/providers/MotionProvider';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}

/**
 * Adapted from React Bits Magnet (MIT).
 * Subtle pointer-follow pull for primary desktop CTAs; automatically disabled
 * on coarse/touch pointers and when reduced motion is active.
 */
export const Magnet: React.FC<MagnetProps> = ({
  children,
  strength = 0.28,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { isReducedMotion } = useMotionPreference();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isReducedMotion || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: isReducedMotion
          ? 'none'
          : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
};

