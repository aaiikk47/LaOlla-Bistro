import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'motion/react';
import { HERO_SLIDES } from '../data/heroSlides';
import { Icons8Icon } from './Icons8Icon';

interface HeroStageProps {
  onQuickOrder: (menuId: string) => void;
}

const MOBILE_AUTOPLAY_MS = 3800;

export const HeroStage: React.FC<HeroStageProps> = ({ onQuickOrder }) => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [autoplayResetKey, setAutoplayResetKey] = useState(0);
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;
  const programmaticScrollUntil = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slide = HERO_SLIDES[activeIndex];

  // Preload & decode Slides 2-5 after Slide 1 paints so initial load has zero bandwidth contention
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const urls = new Set<string>();
      HERO_SLIDES.slice(1).forEach((s) => {
        urls.add(s.heroImage);
        s.garnishes.forEach((g) => urls.add(g.src));
      });
      urls.forEach((src) => {
        const img = new Image();
        img.src = src;
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

  // Track mobile (< 768px) vs tablet/desktop (>= 768px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Mobile-only automatic slide switching (resets whenever user manually taps/swipes)
  useEffect(() => {
    if (!isMobile) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, MOBILE_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [isMobile, autoplayResetKey]);

  // Desktop & tablet scroll-driven progression across all 5 dishes
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isMobile) return;
    if (Date.now() < programmaticScrollUntil.current) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * HERO_SLIDES.length);

    if (nextIdx === activeIndexRef.current) return;
    setDirection(nextIdx > activeIndexRef.current ? 1 : -1);
    setActiveIndex(nextIdx);
  });

  const scrollToSlideBucket = useCallback(
    (targetIndex: number) => {
      if (isMobile) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const maxScroll = Math.max(0, rect.height - window.innerHeight);
      const targetProgress =
        targetIndex === 0 ? 0 : (targetIndex + 0.35) / HERO_SLIDES.length;
      programmaticScrollUntil.current = Date.now() + 350;
      window.scrollTo({
        top: containerTop + targetProgress * maxScroll,
        behavior: 'auto',
      });
    },
    [isMobile]
  );

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === activeIndexRef.current) return;
      setDirection(normalized > activeIndexRef.current ? 1 : -1);
      setActiveIndex(normalized);
      if (isMobile) {
        setAutoplayResetKey((k) => k + 1);
      } else {
        scrollToSlideBucket(normalized);
      }
    },
    [isMobile, scrollToSlideBucket]
  );

  const nextSlide = useCallback(() => {
    const next = (activeIndexRef.current + 1) % HERO_SLIDES.length;
    setDirection(1);
    setActiveIndex(next);
    if (isMobile) {
      setAutoplayResetKey((k) => k + 1);
    } else {
      scrollToSlideBucket(next);
    }
  }, [isMobile, scrollToSlideBucket]);

  const prevSlide = useCallback(() => {
    const prev = (activeIndexRef.current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    setDirection(-1);
    setActiveIndex(prev);
    if (isMobile) {
      setAutoplayResetKey((k) => k + 1);
    } else {
      scrollToSlideBucket(prev);
    }
  }, [isMobile, scrollToSlideBucket]);

  // Keyboard arrow navigation (ignores inputs and when hero is scrolled out of view)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < window.innerHeight * 0.35 || rect.top > window.innerHeight * 0.65) {
          return;
        }
      }
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide]);

  // Clean horizontal swipe for mobile manual switching (never interferes with vertical scrolling)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length === 0) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      style={{ overflowAnchor: 'none' }}
      className="relative h-[100svh] md:h-[250svh] w-full select-none"
    >
      <div
        style={{ contain: 'layout paint' }}
        className="md:sticky md:top-0 h-[100svh] min-h-[560px] max-h-[100svh] w-full overflow-hidden flex flex-col justify-between relative"
      >
        {/* Pre-mounted Flavor-Matched Backgrounds (Pure GPU opacity switch, zero DOM mount/unmount) */}
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id + '-bg'}
            aria-hidden="true"
            className="absolute inset-0 z-0 transition-opacity duration-300 ease-out pointer-events-none"
            style={{
              background: s.bgGradient,
              opacity: idx === activeIndex ? 1 : 0,
            }}
          />
        ))}

        {/* Subtle Editorial Grain & Radial Vignette */}
        <div className="absolute inset-0 z-[1] bg-grain opacity-35 pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_35%,rgba(10,4,2,0.42)_100%)] pointer-events-none" />

        {/* LAYER 1 (BACK): Giant Low-Opacity Condensed Watermark Typography */}
        <div className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none overflow-hidden">
          <motion.span
            key={slide.id + '-watermark'}
            initial={{ opacity: 0, x: direction * 90 }}
            animate={{ opacity: 0.14, x: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[32vw] md:text-[24vw] leading-none uppercase text-[#FAF4EC] whitespace-nowrap tracking-tight will-change-transform"
          >
            {slide.watermark}
          </motion.span>
        </div>

        {/* LAYER 3 (FRONT-AROUND): Floating Cutout Garnishes (Lightweight GPU transform, no mouse spring loop) */}
        <div className="absolute inset-0 z-[6] pointer-events-none overflow-hidden">
          <div key={slide.id + '-garnishes'} className="absolute inset-0 w-full h-full">
            {slide.garnishes.map((g, idx) => (
              <motion.img
                key={slide.id + '-g-' + idx}
                src={g.src}
                alt={g.alt}
                initial={{
                  opacity: 0,
                  x: -g.initialX * 0.85,
                  y: -g.initialY * 0.7,
                  scale: 0.6,
                  rotate: g.rotate - direction * 24,
                }}
                animate={{
                  opacity: 0.96,
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotate: g.rotate,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 24,
                  mass: 0.55,
                  delay: idx * 0.015,
                }}
                className={`absolute object-contain garnish-shadow will-change-transform ${g.className}`}
              />
            ))}
          </div>
        </div>

        {/* MAIN 3-COLUMN HUD STAGE */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative z-10 flex-1 min-h-0 w-full max-w-[1440px] mx-auto px-5 md:px-10 pt-16 sm:pt-20 lg:pt-24 pb-2 md:pb-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-2 sm:gap-4"
        >
          {/* LEFT COLUMN: Eyebrow, Dish Pill, Giant Condensed Headline, Description (Zero popLayout reflow) */}
          <div className="lg:col-span-4 order-2 lg:order-1 relative flex flex-col items-start text-left">
            <motion.div
              key={slide.id + '-left'}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start w-full will-change-transform"
            >
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#FAF4EC]/85 mb-2">
                <span>{slide.eyebrow}</span>
              </div>

              <span className="inline-block px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#160C09]/40 border border-[#FAF4EC]/20 text-[11px] sm:text-xs md:text-sm font-bold text-[#FAF4EC] mb-2.5 sm:mb-3.5">
                {slide.pillName}
              </span>

              <h1 className="font-display text-[clamp(2.3rem,8.5vw,3.4rem)] lg:text-6xl xl:text-[4.65rem] leading-[0.88] uppercase text-[#FAF4EC] drop-shadow-[0_4px_14px_rgba(10,4,2,0.28)] mb-2 sm:mb-3.5">
                {slide.headline.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="text-xs sm:text-sm md:text-[15px] leading-snug sm:leading-relaxed text-[#FAF4EC]/85 max-w-[34ch] font-medium line-clamp-2 sm:line-clamp-3">
                {slide.description}
              </p>

              {/* Mobile & Tablet Price + Order / Menu CTA Row */}
              <div className="flex lg:hidden items-center justify-between sm:justify-start gap-3 mt-3.5 sm:mt-4 w-full sm:w-auto">
                <div className="flex items-baseline gap-1 shrink-0">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#FAF4EC]/75">
                    MVR
                  </span>
                  <span className="font-display text-4xl sm:text-5xl text-[#FAF4EC] tabular-nums leading-none">
                    {slide.price}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onQuickOrder(slide.menuId)}
                    className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#FAF4EC] text-[#160C09] text-xs sm:text-sm font-extrabold shadow-lg active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap"
                  >
                    <Icons8Icon name="shopping-bag" color="160C09" size={14} />
                    <span>Order Now</span>
                  </button>
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#160C09]/35 border border-[#FAF4EC]/30 text-[#FAF4EC] text-xs sm:text-sm font-extrabold hover:bg-[#160C09]/55 active:scale-[0.97] transition-colors whitespace-nowrap"
                  >
                    Menu
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CENTER COLUMN (LAYER 2): Hero Transparent WebP Dish Cutout (Single GPU AnimatePresence) */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex items-center justify-center h-[28svh] sm:h-[34svh] lg:h-[56svh] min-h-[175px]">
            {/* Lightweight GPU-free radial contact shadow beneath dish */}
            <div
              aria-hidden="true"
              className="absolute bottom-[4%] w-[62%] h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(10,4,2,0.5)_0%,transparent_72%)] pointer-events-none"
            />
            <AnimatePresence mode="sync" initial={false} custom={direction}>
              <motion.div
                key={slide.id + '-dish'}
                custom={direction}
                initial={{
                  opacity: 0,
                  scale: 0.78,
                  x: direction * 120,
                  rotate: direction * 14,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.82,
                  x: -direction * 120,
                  rotate: -direction * 12,
                  transition: { duration: 0.14, ease: 'easeIn' },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 25,
                  mass: 0.6,
                }}
                className="absolute inset-0 flex items-center justify-center w-full h-full will-change-transform"
              >
                <img
                  src={slide.heroImage}
                  alt={slide.pillName}
                  draggable={false}
                  className="max-h-full w-auto max-w-[78vw] sm:max-w-[440px] lg:max-w-[500px] object-contain dish-shadow animate-hero-float pointer-events-none"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN (DESKTOP): Giant Tabular Price + Order CTA (Zero popLayout reflow) */}
          <div className="hidden lg:flex lg:col-span-3 order-3 relative flex-col items-end text-right">
            <motion.div
              key={slide.id + '-price'}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-end will-change-transform"
            >
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FAF4EC]/75 mb-1">
                Fresh To Order
              </span>
              <div className="flex items-baseline gap-2 mb-5">
                <span className="font-condensed text-2xl font-extrabold uppercase tracking-wider text-[#FAF4EC]/80">
                  MVR
                </span>
                <span className="font-display text-7xl xl:text-8xl leading-none text-[#FAF4EC] tabular-nums drop-shadow-[0_4px_14px_rgba(10,4,2,0.28)]">
                  {slide.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onQuickOrder(slide.menuId)}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF4EC] text-[#160C09] text-sm font-extrabold tracking-wide shadow-[0_14px_30px_rgba(10,4,2,0.32)] hover:bg-white transition-transform duration-150 active:scale-[0.97] cursor-pointer"
              >
                <Icons8Icon name="shopping-bag" color="160C09" size={16} />
                <span>Add To Order</span>
              </button>

              <p className="mt-4 text-xs text-[#FAF4EC]/75 font-medium">
                Card &amp; NFC accepted · Dine-in &amp; Takeaway
              </p>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM HUD BAR: Slide Counter, Circular Thumbnail Dock & Scroll Cue */}
        <div className="relative z-20 shrink-0 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-3.5 sm:pb-5 md:pb-6 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          {/* Counter + Scroll/Swipe Cue */}
          <div className="flex items-center justify-between lg:justify-start w-full lg:w-auto gap-3">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl sm:text-2xl md:text-3xl text-[#FAF4EC] tabular-nums leading-none">
                {slide.indexLabel}
              </span>
              <span className="text-xs font-bold text-[#FAF4EC]/55 tabular-nums">
                / 0{HERO_SLIDES.length}
              </span>
              <div className="w-12 sm:w-16 h-1 rounded-full bg-[#FAF4EC]/20 overflow-hidden ml-1">
                <div
                  className="h-full bg-[#FAF4EC] rounded-full transition-[width] duration-200 ease-out"
                  style={{ width: `${((activeIndex + 1) / HERO_SLIDES.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FAF4EC]/85 whitespace-nowrap shrink-0">
              <span>{isMobile ? 'Swipe / Scroll' : 'Scroll'}</span>
              {isMobile && (
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center justify-center rotate-90"
                >
                  <Icons8Icon name="forward" color="FAF4EC" size={11} />
                </motion.span>
              )}
            </div>
          </div>

          {/* Center: Circular Thumbnail Dock */}
          <div
            role="tablist"
            aria-label="Signature dishes"
            className="flex items-center justify-self-center justify-center gap-2 sm:gap-3 bg-[#160C09]/55 border border-[#FAF4EC]/15 rounded-full px-2.5 py-1.5 sm:py-2 shadow-xl max-w-full"
          >
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${item.pillName} - MVR ${item.price}`}
                  onClick={() => goToSlide(idx)}
                  className={`relative group flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full transition-transform duration-200 cursor-pointer active:scale-[0.95] shrink-0 ${
                    isActive
                      ? 'ring-2 ring-[#FAF4EC] bg-[#FAF4EC]/22 scale-105 sm:scale-110'
                      : 'bg-[#FAF4EC]/8 opacity-75 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <img
                    src={item.heroImage}
                    alt={item.shortName}
                    className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 object-contain"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Spacer on Desktop */}
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
