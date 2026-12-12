import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { CUSTOMER_QUOTES } from '../data/heroSlides';
import { Icons8Icon } from './Icons8Icon';

export const KineticStatementBand: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);

  // Trigger continuously from the moment the section enters the viewport until it exits
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring-damped scroll progress for silky motion-graphics scrub
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  // Continuous opposite-direction kinetic text flow (fast, snappy scroll distance)
  const topLineX = useTransform(smoothProgress, [0, 0.4, 0.56, 1], ['-42vw', '-2vw', '4vw', '42vw']);
  const bottomLineX = useTransform(smoothProgress, [0, 0.4, 0.56, 1], ['42vw', '2vw', '-4vw', '-42vw']);
  const textScale = useTransform(smoothProgress, [0, 0.4, 0.56, 1], [0.9, 1.03, 1.03, 0.92]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.25, 0.65, 0.85], [0, 0.75, 0.75, 0]);

  // Sweeping floating food cutouts across the pure aesthetic stage
  const drinksY = useTransform(smoothProgress, [0, 1], ['30vh', '-30vh']);
  const drinksX = useTransform(smoothProgress, [0, 1], ['-10vw', '6vw']);
  const drinksRotate = useTransform(smoothProgress, [0, 1], [-24, 18]);

  const pizzaY = useTransform(smoothProgress, [0, 1], ['-28vh', '28vh']);
  const pizzaX = useTransform(smoothProgress, [0, 1], ['10vw', '-8vw']);
  const pizzaRotate = useTransform(smoothProgress, [0, 1], [26, -20]);

  const burgerY = useTransform(smoothProgress, [0, 1], ['36vh', '-36vh']);
  const burgerRotate = useTransform(smoothProgress, [0, 1], [16, -22]);

  const tomatoY = useTransform(smoothProgress, [0, 1], ['-20vh', '24vh']);
  const tomatoRotate = useTransform(smoothProgress, [0, 1], [-32, 36]);

  const mintY = useTransform(smoothProgress, [0, 1], ['24vh', '-24vh']);
  const mintRotate = useTransform(smoothProgress, [0, 1], [28, -36]);

  const fryX = useTransform(smoothProgress, [0, 1], ['-18vw', '20vw']);
  const fryY = useTransform(smoothProgress, [0, 1], ['16vh', '-12vh']);
  const fryRotate = useTransform(smoothProgress, [0, 1], [-36, 26]);

  return (
    <section className="relative bg-[#F3E2C6] text-[#160C09]">
      {/* PURE AESTHETIC STICKY KINETIC STAGE (Brisk Scroll Scrub, stable svh prevents mobile URL-bar jump) */}
      <div ref={stageRef} style={{ overflowAnchor: 'none' }} className="relative h-[130svh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col items-center justify-center px-5">
          {/* Subtle dot grid texture */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#160C09 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Floating Scroll-Scrubbed Food Cutouts */}
          <motion.img
            src="/images/hero/hero-drinks-duo.webp"
            alt="Skyblue Mojito & Ferero Shake"
            style={{ x: drinksX, y: drinksY, rotate: drinksRotate }}
            className="absolute left-[2%] sm:left-[6%] bottom-[12%] w-32 sm:w-44 lg:w-56 object-contain dish-shadow pointer-events-none z-20"
          />

          <motion.img
            src="/images/hero/hero-pizza.webp"
            alt="Tandoori Chicken Pizza"
            style={{ x: pizzaX, y: pizzaY, rotate: pizzaRotate }}
            className="absolute right-[2%] sm:right-[6%] top-[12%] w-36 sm:w-48 lg:w-60 object-contain dish-shadow pointer-events-none z-20"
          />

          <motion.img
            src="/images/hero/hero-burger.webp"
            alt="Crispy Chicken Tower Burger"
            style={{ y: burgerY, rotate: burgerRotate }}
            className="hidden md:block absolute right-[12%] bottom-[8%] w-36 lg:w-44 object-contain dish-shadow pointer-events-none z-10 opacity-95"
          />

          <motion.img
            src="/images/garnish/tomato.webp"
            alt=""
            aria-hidden="true"
            style={{ y: tomatoY, rotate: tomatoRotate }}
            className="absolute left-[14%] top-[16%] w-14 sm:w-20 lg:w-24 object-contain garnish-shadow pointer-events-none z-30"
          />

          <motion.img
            src="/images/garnish/mint.webp"
            alt=""
            aria-hidden="true"
            style={{ y: mintY, rotate: mintRotate }}
            className="absolute left-[46%] top-[18%] w-14 sm:w-20 lg:w-24 object-contain garnish-shadow pointer-events-none z-30"
          />

          <motion.img
            src="/images/garnish/fry.webp"
            alt=""
            aria-hidden="true"
            style={{ x: fryX, y: fryY, rotate: fryRotate }}
            className="absolute left-[42%] bottom-[18%] w-16 sm:w-24 lg:w-28 object-contain garnish-shadow pointer-events-none z-30"
          />

          {/* Giant Opposite-Flowing Kinetic Typography (Pure Aesthetic Centerpiece) */}
          <motion.div
            style={{ scale: textScale }}
            className="relative z-10 w-full text-center select-none"
          >
            <motion.h2
              style={{ x: topLineX }}
              className="font-display text-[19vw] sm:text-[15.5vw] lg:text-[12.5rem] leading-[0.84] uppercase tracking-tight text-[#160C09] whitespace-nowrap will-change-transform"
            >
              GOOD FOOD.
            </motion.h2>
            <motion.p
              style={{ x: bottomLineX }}
              className="font-display text-[19vw] sm:text-[15.5vw] lg:text-[12.5rem] leading-[0.84] uppercase tracking-tight text-[#A44B2F] whitespace-nowrap will-change-transform"
            >
              GOOD MOOD.
            </motion.p>
          </motion.div>

          {/* Micro Scroll Prompt */}
          <motion.div
            style={{ opacity: scrollHintOpacity }}
            className="absolute bottom-7 inset-x-0 flex flex-col items-center gap-1.5 z-30 pointer-events-none"
          >
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#160C09]/60">
              Keep scrolling
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-4 rounded-full bg-[#A44B2F]/70"
            />
          </motion.div>
        </div>
      </div>

      {/* Verified Rating Pill + Customer Quotes Strip (Moved down below the aesthetic stage) */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-5 md:px-10 pb-20 md:pb-28 -mt-4">
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#160C09] text-[#FAF4EC] text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] shadow-md">
            <Icons8Icon name="star" color="E5A93C" size={14} />
            <span>4.6★ Google Maps · 19 Reviews · Kanditheemu</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {CUSTOMER_QUOTES.slice(0, 3).map((q, idx) => (
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24, delay: idx * 0.06 }}
              className={`rounded-2xl bg-[#FAF4EC] border border-[#160C09]/10 p-6 shadow-md flex flex-col justify-between ${
                idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <p className="text-base md:text-lg font-extrabold text-[#160C09] leading-snug mb-4">
                &ldquo;{q.quote}&rdquo;
              </p>
              <footer className="flex items-center justify-between text-xs font-bold text-[#160C09]/65">
                <span>{q.author}</span>
                <span className="text-[#A44B2F]">{q.source}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
