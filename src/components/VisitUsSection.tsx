import React from 'react';
import { BUSINESS } from '../data/business';
import { Icons8Icon } from './Icons8Icon';

export const VisitUsSection: React.FC = () => {
  return (
    <section
      id="visit"
      className="relative bg-[#1E3521] text-[#FAF4EC] py-20 md:py-28 px-5 md:px-10 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Courtyard Story & Practical Info */}
        <div className="lg:col-span-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#A8D5AC] mb-3">
            Shaded Open-Air Garden Courtyard
          </span>
          <h2 className="font-display text-5xl sm:text-6xl leading-[0.92] uppercase mb-5">
            FIND US ON
            <br />
            MAIN STREET.
          </h2>
          <p className="text-sm sm:text-base text-[#FAF4EC]/80 leading-relaxed max-w-lg mb-8">
            Set under leafy shade trees along Al Khatheeb Alifulhu Magu in Kanditheemu, La Olla
            Bistro is built for unhurried island mornings, post-surf lunches, and breezy evening
            hangouts. Quiet, family-friendly, and 100% alcohol-free Halal dining.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="rounded-2xl bg-[#FAF4EC]/8 border border-[#FAF4EC]/12 p-4">
              <div className="mb-2">
                <Icons8Icon name="clock" color="A8D5AC" size={22} />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FAF4EC]/65">
                Opening Hours
              </h3>
              <p className="text-sm font-bold mt-1">Daily · 7:00 AM – 12:00 AM</p>
            </div>

            <div className="rounded-2xl bg-[#FAF4EC]/8 border border-[#FAF4EC]/12 p-4">
              <div className="mb-2">
                <Icons8Icon name="marker" color="A8D5AC" size={22} />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FAF4EC]/65">
                Address
              </h3>
              <p className="text-sm font-bold mt-1">
                Al Khatheeb Alifulhu Magu, Kanditheemu 03010
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF4EC]/8 border border-[#FAF4EC]/12 p-4">
              <div className="mb-2">
                <Icons8Icon name="credit-card" color="A8D5AC" size={22} />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FAF4EC]/65">
                Payments Accepted
              </h3>
              <p className="text-sm font-bold mt-1">Credit/Debit Cards, NFC &amp; MVR Cash</p>
            </div>

            <div className="rounded-2xl bg-[#FAF4EC]/8 border border-[#FAF4EC]/12 p-4">
              <div className="mb-2">
                <Icons8Icon name="group" color="A8D5AC" size={22} />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FAF4EC]/65">
                Groups &amp; Takeaway
              </h3>
              <p className="text-sm font-bold mt-1">Walk-ins welcome · Call for 6+ pax</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF4EC] text-[#172B19] text-sm font-extrabold shadow-lg hover:bg-white transition-transform active:scale-[0.97]"
            >
              <span>Open in Google Maps</span>
              <Icons8Icon name="external-link" color="172B19" size={16} />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF4EC]/12 border border-[#FAF4EC]/25 text-[#FAF4EC] text-sm font-extrabold hover:bg-[#FAF4EC]/20 transition-colors active:scale-[0.97]"
            >
              <Icons8Icon name="phone" color="FAF4EC" size={16} />
              <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right: Authentic Kanditheemu Courtyard Photo Collage (1 long portrait + 2 stacked short portraits) */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 h-[380px] sm:h-[460px] lg:h-[520px]">
          <div className="rounded-3xl overflow-hidden h-full min-h-0 shadow-2xl border border-[#FAF4EC]/15">
            <img
              src="/images/brand/signage.jpg"
              alt="La Olla Bistro warm-lit storefront signage in Kanditheemu"
              loading="lazy"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="grid grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3 sm:gap-4 h-full min-h-0">
            <div className="rounded-3xl overflow-hidden h-full min-h-0 shadow-2xl border border-[#FAF4EC]/15">
              <img
                src="/images/brand/courtyard.jpg"
                alt="Shaded outdoor courtyard seating at La Olla Bistro"
                loading="lazy"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-3xl overflow-hidden h-full min-h-0 shadow-2xl border border-[#FAF4EC]/15">
              <img
                src="/images/brand/garden.jpg"
                alt="Relaxed garden tables under the trees"
                loading="lazy"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
