import React from 'react';
import { motion } from 'motion/react';
import { COMBO_CARDS } from '../data/heroSlides';
import { Icons8Icon } from './Icons8Icon';

interface CombosSectionProps {
  onOrderCombo: (menuId: string) => void;
}

export const CombosSection: React.FC<CombosSectionProps> = ({ onOrderCombo }) => {
  return (
    <section
      id="combos"
      className="relative bg-[#160C09] py-20 md:py-28 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-16">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C8741E] mb-3">
              <span>Bundle &amp; Bite · Island Combos</span>
            </div>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] uppercase text-[#FAF4EC]">
              BIGGER CRAVINGS.
              <br />
              <span className="text-[#A44B2F]">BETTER VALUE.</span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#FAF4EC]/70 max-w-sm leading-relaxed">
            Built for post-surf appetites, family dinners, and late-night Kanditheemu hangouts.
          </p>
        </div>

        {/* Stacked High-Contrast Combo Cards */}
        <div className="space-y-6 md:space-y-8">
          {COMBO_CARDS.map((card, idx) => {
            const ctaIconColor = card.accentClass.includes('text-[#172B19]')
              ? '172B19'
              : 'FAF4EC';
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden p-7 sm:p-10 md:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${card.bgClass}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8">
                  <div className="md:col-span-7 flex flex-col items-start">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-black/12 text-xs font-extrabold uppercase tracking-[0.16em] mb-4">
                      {card.badge}
                    </span>

                    <h3 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.92] uppercase mb-3">
                      {card.title}
                    </h3>

                    <p className="text-sm sm:text-base opacity-80 max-w-md mb-7 font-medium leading-relaxed">
                      {card.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-condensed text-lg font-extrabold uppercase opacity-75">
                          MVR
                        </span>
                        <span className="font-display text-5xl sm:text-6xl leading-none tabular-nums">
                          {card.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOrderCombo(card.menuId)}
                        className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold tracking-wide shadow-md transition-transform duration-150 active:scale-[0.97] hover:opacity-95 cursor-pointer ${card.accentClass}`}
                      >
                        <span>Order this combo</span>
                        <Icons8Icon name="external-link" color={ctaIconColor} size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-5 flex items-center justify-center relative">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-56 sm:w-64 md:w-72 lg:w-80 max-h-[260px] object-contain dish-shadow transition-transform duration-300 hover:scale-105 hover:-rotate-2"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
