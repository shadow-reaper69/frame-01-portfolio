import React, { useEffect, useRef, useState } from 'react';
import { useMotionPreference } from '@/providers/MotionProvider';

/**
 * Invert difference-blend cursor that stretches fluidly like water along
 * pointer velocity (with subtle glitch jitter) and settles into a clean circle at rest.
 * Automatically disabled on touch/coarse pointers and when reduced motion is active.
 */
export const GlitchCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isReducedMotion) {
      setEnabled(false);
      document.body.classList.remove('has-glitch-cursor');
      return;
    }

    const mq = window.matchMedia('(pointer: fine)');
    const syncPointer = () => {
      const fine = mq.matches;
      setEnabled(fine);
      document.body.classList.toggle('has-glitch-cursor', fine);
    };

    syncPointer();
    mq.addEventListener('change', syncPointer);

    return () => {
      mq.removeEventListener('change', syncPointer);
      document.body.classList.remove('has-glitch-cursor');
    };
  }, [isReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;
    let running = false;

    const tick = () => {
      const cursor = cursorRef.current;
      if (!cursor) {
        running = false;
        return;
      }

      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.24;
      currentY += dy * 0.24;

      const speed = Math.hypot(dx, dy);

      if (speed > 0.35) {
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        const stretch = 1 + Math.min(speed * 0.032, 1.25);
        const squash = 1 / Math.sqrt(stretch);

        // Subtle glitch micro-offset while moving fast
        const jitterX = speed > 4 && Math.random() > 0.78 ? (Math.random() - 0.5) * 8 : 0;
        const jitterY = speed > 4 && Math.random() > 0.78 ? (Math.random() - 0.5) * 8 : 0;

        // Organic water-like border-radius morph while in motion
        const r1 = 44 + Math.round(Math.sin(currentX * 0.08) * 10);
        const r2 = 56 - Math.round(Math.cos(currentY * 0.08) * 10);
        cursor.style.borderRadius = `${r1}% ${100 - r1}% ${r2}% ${100 - r2}% / ${r2}% ${r1}% ${100 - r1}% ${100 - r2}%`;
        cursor.style.transform = `translate3d(${currentX + jitterX}px, ${currentY + jitterY}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${stretch.toFixed(3)}, ${squash.toFixed(3)})`;

        rafId = window.requestAnimationFrame(tick);
      } else {
        // Settled at rest -> crisp circle
        currentX = targetX;
        currentY = targetY;
        cursor.style.borderRadius = '50%';
        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(0deg) scale(1, 1)`;
        running = false;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (currentX === -100 && currentY === -100) {
        currentX = e.clientX;
        currentY = e.clientY;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="glitch-cursor"
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
};
