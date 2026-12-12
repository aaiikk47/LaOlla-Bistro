import React from 'react';
import { BUSINESS } from '../data/business';
import { Icons8Icon } from './Icons8Icon';

export const StatementFooter: React.FC = () => {
  return (
    <footer className="relative bg-[#A44B2F] text-[#FAF4EC] pt-16 md:pt-24 pb-12 px-5 md:px-10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        {/* Giant Typographic Statement */}
        <div className="border-b border-[#FAF4EC]/20 pb-10 md:pb-14 mb-10 md:mb-14">
          <p className="font-display text-[15vw] sm:text-[11vw] lg:text-[9.5rem] leading-[0.86] uppercase tracking-tight text-[#FAF4EC]">
            GOOD FOOD
            <br />
            HELPS.
          </p>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="font-display text-3xl tracking-tight text-[#FAF4EC]">
                {BUSINESS.shortName}
              </span>
            </div>
            <p className="text-sm text-[#FAF4EC]/80 leading-relaxed max-w-xs">
              All-day casual bistro &amp; shaded garden café on Main Street, Kanditheemu,
              Shaviyani Atoll, Maldives.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FAF4EC]/65 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <a href="#home" className="hover:underline">
                  Signature Showcase
                </a>
              </li>
              <li>
                <a href="#combos" className="hover:underline">
                  Island Combos
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:underline">
                  Full MVR Menu
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:underline">
                  Courtyard &amp; Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FAF4EC]/65 mb-4">
              Contact &amp; Orders
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <Icons8Icon name="phone" color="FAF4EC" size={16} />
                  <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2 hover:underline break-all"
                >
                  <Icons8Icon name="mail" color="FAF4EC" size={16} />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-[#FAF4EC]/85">
                <Icons8Icon name="marker" color="FAF4EC" size={16} className="mt-0.5" />
                <span>{BUSINESS.addressFull}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FAF4EC]/65 mb-4">
              Opening Hours
            </h3>
            <p className="text-sm font-bold mb-1">{BUSINESS.hoursDays}</p>
            <p className="text-sm text-[#FAF4EC]/85 mb-5">{BUSINESS.hoursTime}</p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF4EC] text-[#160C09] hover:bg-white text-xs font-extrabold transition-colors"
              >
                <Icons8Icon name="instagram" color="160C09" size={16} />
                <span>{BUSINESS.instagramHandle}</span>
              </a>

              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF4EC]/15 hover:bg-[#FAF4EC]/25 text-xs font-extrabold transition-colors"
              >
                <Icons8Icon name="facebook" color="FAF4EC" size={16} />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF4EC]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF4EC]/65 font-medium">
          <p>© {new Date().getFullYear()} {BUSINESS.name} · Kanditheemu, Shaviyani Atoll.</p>
          <p>Dine-In · Takeaway · Card &amp; NFC Accepted</p>
        </div>
      </div>
    </footer>
  );
};
