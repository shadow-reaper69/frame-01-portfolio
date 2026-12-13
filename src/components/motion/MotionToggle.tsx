import React from 'react';
import { Activity, Pause } from 'lucide-react';
import { useMotionPreference } from '@/providers/MotionProvider';

export const MotionToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { isReducedMotion, osReducedMotion, toggleReducedMotion } = useMotionPreference();

  return (
    <button
      type="button"
      onClick={toggleReducedMotion}
      disabled={osReducedMotion}
      aria-pressed={isReducedMotion}
      title={
        osReducedMotion
          ? 'Reduced motion is enforced by your operating system'
          : isReducedMotion
          ? 'Enable full editorial motion'
          : 'Reduce motion'
      }
      className={`inline-flex items-center gap-2 px-3 py-1.5 border border-[#3C414B] text-[11px] font-mono tracking-[0.1em] uppercase transition-colors duration-200 hover:border-[#F9ED69] hover:text-[#F9ED69] disabled:opacity-60 disabled:cursor-not-allowed ${
        isReducedMotion ? 'text-[#F9ED69] border-[#F9ED69]/60' : 'text-[#92969D]'
      } ${className}`}
    >
      {isReducedMotion ? (
        <Pause className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Activity className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{isReducedMotion ? 'MOTION: REDUCED' : 'MOTION: ON'}</span>
    </button>
  );
};

