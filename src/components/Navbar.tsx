import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS } from '../data/business';
import { Icons8Icon } from './Icons8Icon';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', sub: 'Signature Showcase' },
  { label: 'Combos', href: '#combos', sub: 'Island Deals & Platters' },
  { label: 'Menu', href: '#menu', sub: 'Full MVR Food & Drinks' },
  { label: 'Visit Us', href: '#visit', sub: 'Courtyard & Directions' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sidebarOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-5 md:px-10 py-3 sm:py-4 md:py-5 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
          {/* Left: Mobile Sidebar Trigger + Brand Wordmark */}
          <div className="pointer-events-auto flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#160C09]/65 backdrop-blur-md border border-[#FAF4EC]/18 shadow-lg active:scale-[0.95] transition-transform cursor-pointer"
            >
              <Icons8Icon name="menu" color="FAF4EC" size={20} />
            </button>

            <a
              href="#home"
              className="group flex items-center gap-2 bg-[#160C09]/65 backdrop-blur-md border border-[#FAF4EC]/15 rounded-full pl-1.5 pr-3.5 py-1.5 shadow-lg focus:outline-none whitespace-nowrap shrink-0"
              aria-label="La Olla Bistro Home"
            >
              <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 rounded-full overflow-hidden ring-1 ring-[#FAF4EC]/30 shadow-sm shrink-0">
                <img
                  src="/images/brand/logo-terracotta.jpg"
                  alt={BUSINESS.name}
                  className="w-full h-full object-cover"
                />
              </span>
              <span className="font-display text-lg sm:text-xl md:text-2xl tracking-tight text-[#FAF4EC] leading-none">
                LA OLLA<span className="text-[#FAF4EC]/70">.</span>
              </span>
            </a>
          </div>

          {/* Center Nav Links (Desktop & Tablet >= md) */}
          <nav
            aria-label="Primary"
            className="pointer-events-auto hidden md:flex items-center gap-0.5 lg:gap-1 bg-[#160C09]/65 backdrop-blur-md border border-[#FAF4EC]/15 rounded-full px-1.5 lg:px-2 py-1.5 shadow-lg whitespace-nowrap"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-semibold text-[#FAF4EC]/85 hover:text-[#FAF4EC] hover:bg-[#FAF4EC]/12 transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA Pill */}
          <div className="pointer-events-auto flex items-center gap-2 shrink-0 whitespace-nowrap">
            <a
              href={BUSINESS.phoneHref}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#160C09]/65 backdrop-blur-md border border-[#FAF4EC]/20 text-xs font-bold text-[#FAF4EC] hover:bg-[#160C09]/80 transition-colors active:scale-[0.97] whitespace-nowrap"
            >
              <Icons8Icon name="phone" color="FAF4EC" size={14} />
              <span className="tabular-nums">{BUSINESS.phoneShort}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FAF4EC] text-[#160C09] text-xs sm:text-sm font-extrabold tracking-tight shadow-lg hover:bg-white transition-transform duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap"
            >
              <Icons8Icon name="shopping-bag" color="160C09" size={16} />
              <span>Order Now</span>
              {cartCount > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#A44B2F] text-[#FAF4EC] text-xs font-extrabold tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs md:hidden"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-[82vw] max-w-[320px] bg-[#160C09] text-[#FAF4EC] border-r border-[#FAF4EC]/12 shadow-2xl flex flex-col justify-between md:hidden"
            >
              {/* Top Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#FAF4EC]/10">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 rounded-full overflow-hidden ring-1 ring-[#FAF4EC]/30 shrink-0">
                    <img
                      src="/images/brand/logo-terracotta.jpg"
                      alt={BUSINESS.name}
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span className="font-display text-2xl tracking-tight text-[#FAF4EC] leading-none">
                    LA OLLA<span className="text-[#A44B2F]">.</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 rounded-full bg-[#FAF4EC]/10 hover:bg-[#FAF4EC]/20 flex items-center justify-center active:scale-[0.95] cursor-pointer"
                >
                  <Icons8Icon name="close" color="FAF4EC" size={16} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setSidebarOpen(false)}
                    className="group flex items-center justify-between rounded-2xl px-4 py-3.5 hover:bg-[#FAF4EC]/8 active:bg-[#FAF4EC]/12 transition-colors"
                  >
                    <div>
                      <span className="block font-display text-3xl uppercase leading-none text-[#FAF4EC] group-hover:text-[#C8741E] transition-colors">
                        {link.label}
                      </span>
                      <span className="block text-xs font-medium text-[#FAF4EC]/55 mt-1">
                        {link.sub}
                      </span>
                    </div>
                    <span className="font-condensed text-xs font-extrabold text-[#FAF4EC]/35 tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              {/* Bottom Practical Info & Direct Actions */}
              <div className="px-5 py-5 border-t border-[#FAF4EC]/10 bg-[#1F110C] space-y-3">
                <div className="space-y-1.5 text-xs text-[#FAF4EC]/75 mb-3">
                  <p className="flex items-center gap-2 font-semibold">
                    <Icons8Icon name="clock" color="A8D5AC" size={14} />
                    <span>{BUSINESS.hoursShort}</span>
                  </p>
                  <p className="flex items-center gap-2 font-semibold">
                    <Icons8Icon name="marker" color="A8D5AC" size={14} />
                    <span>{BUSINESS.addressShort}</span>
                  </p>
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-semibold hover:text-[#FAF4EC] transition-colors"
                  >
                    <Icons8Icon name="instagram" color="A8D5AC" size={14} />
                    <span>{BUSINESS.instagramHandle}</span>
                  </a>
                </div>

                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#3D6341] text-[#FAF4EC] text-xs font-extrabold active:scale-[0.98] transition-transform"
                >
                  <Icons8Icon name="whatsapp" color="FAF4EC" size={16} />
                  <span>Order on WhatsApp</span>
                </a>

                <a
                  href={BUSINESS.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF4EC]/10 border border-[#FAF4EC]/20 text-[#FAF4EC] text-xs font-extrabold active:scale-[0.98] transition-transform"
                >
                  <Icons8Icon name="phone" color="FAF4EC" size={14} />
                  <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
