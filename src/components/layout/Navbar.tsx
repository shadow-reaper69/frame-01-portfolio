import React, { useState, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { SITE_META } from '@/data/site';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { MotionToggle } from '@/components/motion/MotionToggle';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  const handleClose = useCallback(() => setMenuOpen(false), []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const hash = href.replace('/#', '#');
      if (location.pathname === '/') {
        e.preventDefault();
        if (hash === '#top') {
          scrollTo(0);
        } else {
          scrollTo(hash);
        }
        navigate(href, { replace: true });
      } else {
        e.preventDefault();
        navigate(href);
      }
    },
    [location.pathname, navigate, scrollTo]
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#101114]/95 border-b border-[#3C414B]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Brand Left */}
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault();
                scrollTo(0);
              }
            }}
            className="group inline-flex items-center gap-3 focus-visible:outline-2"
            aria-label="FRAME / 01 Home"
          >
            <FrameSymbol
              size={28}
              variant="monogram"
              className="transition-transform duration-300 group-hover:rotate-90"
            />
            <span className="font-mono text-xs md:text-sm font-medium tracking-[0.16em] text-[#F4F3EE] group-hover:text-[#F9ED69] transition-colors">
              {SITE_META.brand}
            </span>
          </Link>

          {/* Desktop Navigation Right */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className="flex items-center gap-2 lg:gap-4">
              {SITE_META.navItems.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <li>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="group relative inline-flex items-center gap-1.5 px-2 py-1 font-mono text-xs tracking-[0.16em] text-[#F4F3EE] hover:text-[#F9ED69] transition-colors duration-200"
                    >
                      <span className="inline-block w-1.5 h-1.5 bg-[#F9ED69] scale-0 group-hover:scale-100 transition-transform duration-200" />
                      <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                        {item.label}
                      </span>
                      <span className="absolute bottom-0 left-2 right-2 h-[1px] bg-[#F9ED69] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
                    </a>
                  </li>
                  {idx < SITE_META.navItems.length - 1 && (
                    <li aria-hidden="true" className="font-mono text-[10px] text-[#3C414B] select-none">
                      //
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ul>
            <div className="h-5 w-[1px] bg-[#3C414B]" aria-hidden="true" />
            <MotionToggle />
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? 'mobile-editorial-menu' : undefined}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 px-3 py-2 border border-[#3C414B] text-[#F4F3EE] hover:border-[#F9ED69] hover:text-[#F9ED69] font-mono text-xs tracking-[0.14em] uppercase transition-colors"
            >
              <span>MENU</span>
              <Menu className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={handleClose}
        returnFocusRef={triggerRef}
        onNavigate={handleNavClick}
      />
    </>
  );
};
