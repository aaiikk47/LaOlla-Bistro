import React, { useState, useMemo } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory, MenuItem } from '../data/menu';
import { CartEntry } from './OrderDrawer';
import { Icons8Icon } from './Icons8Icon';

interface FullMenuSectionProps {
  cart: CartEntry[];
  onAddToCart: (item: MenuItem, portion?: '1 PAX' | '2 PAX') => void;
}

export const FullMenuSection: React.FC<FullMenuSectionProps> = ({ cart, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('Burgers & Pizza');
  const [searchQuery, setSearchQuery] = useState('');

  const getQty = (key: string) => cart.find((c) => c.key === key)?.qty ?? 0;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        q.length > 0 || selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="menu"
      className="relative bg-[#FAF4EC] text-[#160C09] py-20 md:py-28 px-5 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Menu Heading + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#A44B2F] mb-2">
              All Prices In Maldivian Rufiyaa (MVR)
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] uppercase text-[#160C09]">
              THE FULL MENU.
            </h2>
          </div>

          <div className="relative w-full lg:w-80">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
              <Icons8Icon name="search" color="160C09" size={16} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kottu, pizza, mojito, illy..."
              aria-label="Search menu items"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#160C09]/15 text-sm font-medium text-[#160C09] placeholder:text-[#160C09]/40 focus:outline-none focus:ring-2 focus:ring-[#A44B2F]"
            />
          </div>
        </div>

        {/* Category Pill Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar pb-4 mb-8 border-b border-[#160C09]/10"
        >
          {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat && searchQuery.trim().length === 0;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSearchQuery('');
                }}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer active:scale-[0.97] ${
                  active
                    ? 'bg-[#A44B2F] text-[#FAF4EC] shadow-sm'
                    : 'bg-white text-[#160C09]/75 border border-[#160C09]/10 hover:border-[#A44B2F]/40 hover:text-[#160C09]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-white border border-[#160C09]/10">
            <p className="text-lg font-bold text-[#160C09]">
              No dishes match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 text-sm font-extrabold text-[#A44B2F] underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl bg-white border border-[#160C09]/8 hover:border-[#A44B2F]/40 p-5 flex flex-col justify-between gap-4 transition-colors shadow-[0_4px_20px_rgba(22,12,9,0.03)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-extrabold text-[#160C09] leading-snug">
                          {item.name}
                        </h3>
                        {item.popular && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#A44B2F]/12 text-[#A44B2F] text-[10px] font-extrabold uppercase tracking-wider">
                            <Icons8Icon name="fire" color="A44B2F" size={11} />
                            Fav
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C8A60] mt-0.5">
                        {item.category}
                      </p>
                    </div>

                    {!item.secondaryPrice && (
                      <span className="shrink-0 font-display text-2xl text-[#A44B2F] tabular-nums leading-none">
                        <span className="text-xs font-sans font-extrabold mr-0.5 text-[#160C09]/50">
                          MVR
                        </span>
                        {item.price}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="mt-2 text-xs text-[#160C09]/65 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                {/* Action Row */}
                {item.secondaryPrice ? (
                  <div className="flex items-center gap-2 pt-2 border-t border-[#160C09]/6">
                    {(() => {
                      const q1 = getQty(`${item.id}-1 PAX`);
                      const q2 = getQty(`${item.id}-2 PAX`);
                      return (
                        <>
                          <button
                            type="button"
                            onClick={() => onAddToCart(item, '1 PAX')}
                            className={`flex-1 flex items-center justify-between px-3 py-2 rounded-xl text-xs font-extrabold transition-colors active:scale-[0.97] cursor-pointer ${
                              q1 > 0
                                ? 'bg-[#A44B2F] text-[#FAF4EC]'
                                : 'bg-[#FAF4EC] hover:bg-[#EEDCC5] text-[#160C09]'
                            }`}
                          >
                            <span>
                              {item.primaryLabel} · MVR {item.price}
                              {q1 > 0 ? ` (${q1})` : ''}
                            </span>
                            <Icons8Icon name="plus" color={q1 > 0 ? 'FAF4EC' : 'A44B2F'} size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToCart(item, '2 PAX')}
                            className={`flex-1 flex items-center justify-between px-3 py-2 rounded-xl text-xs font-extrabold transition-colors active:scale-[0.97] cursor-pointer ${
                              q2 > 0
                                ? 'bg-[#A44B2F] text-[#FAF4EC]'
                                : 'bg-[#FAF4EC] hover:bg-[#EEDCC5] text-[#160C09]'
                            }`}
                          >
                            <span>
                              {item.secondaryLabel} · MVR {item.secondaryPrice}
                              {q2 > 0 ? ` (${q2})` : ''}
                            </span>
                            <Icons8Icon name="plus" color={q2 > 0 ? 'FAF4EC' : 'A44B2F'} size={14} />
                          </button>
                        </>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="flex items-center justify-end pt-2 border-t border-[#160C09]/6">
                    {(() => {
                      const q = getQty(item.id);
                      return (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors active:scale-[0.97] cursor-pointer ${
                            q > 0
                              ? 'bg-[#A44B2F] text-[#FAF4EC] hover:bg-[#8E3B21]'
                              : 'bg-[#FAF4EC] hover:bg-[#EEDCC5] text-[#160C09]'
                          }`}
                        >
                          <Icons8Icon name="plus" color={q > 0 ? 'FAF4EC' : '160C09'} size={14} />
                          <span>{q > 0 ? `Added (${q})` : 'Add to order'}</span>
                        </button>
                      );
                    })()}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
