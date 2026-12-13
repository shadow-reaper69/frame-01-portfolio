import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { SITE_META } from '@/data/site';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { MotionToggle } from '@/components/motion/MotionToggle';
import { useMotionPreference } from '@/providers/MotionProvider';
import { MOTION_EASE } from '@/lib/motion';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  returnFocusRef,
  onNavigate,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const navigatedRef = useRef(false);
  const { isReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (!isOpen) return;

    navigatedRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const appShell = document.getElementById('app-shell');
    appShell?.setAttribute('inert', '');

    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleExitComplete = () => {
    const appShell = document.getElementById('app-shell');
    appShell?.removeAttribute('inert');
    if (!navigatedRef.current) {
      returnFocusRef.current?.focus();
    }
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          id="mobile-editorial-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={isReducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -16 }}
          transition={
            isReducedMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: MOTION_EASE.editorial }
          }
          className="fixed inset-0 z-[80] bg-[#101114] text-[#F4F3EE] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#3C414B]">
            <div className="flex items-center gap-3">
              <FrameSymbol size={28} variant="monogram" />
              <span className="font-mono text-xs tracking-[0.16em]">{SITE_META.brand}</span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 px-3 py-2 border border-[#3C414B] hover:border-[#F9ED69] hover:text-[#F9ED69] font-mono text-xs tracking-[0.14em] uppercase"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-8">
            <ul className="space-y-4">
              {SITE_META.navItems.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    isReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.32,
                          delay: 0.05 * idx,
                          ease: MOTION_EASE.editorial,
                        }
                  }
                  className="border-b border-[#3C414B] pb-3"
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      navigatedRef.current = true;
                      onNavigate(e, item.href);
                      onClose();
                    }}
                    className="flex items-baseline justify-between group"
                  >
                    <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight group-hover:text-[#F9ED69] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#F9ED69]" aria-hidden="true">
                      0{idx + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="pt-4 border-t border-[#3C414B] flex items-center justify-between gap-4">
            <MotionToggle />
            <GraphicMark variant="broken-ring" size={44} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
