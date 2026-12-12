import React, { useState, useMemo } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory, MenuItem } from '../data/menu';
import { CartEntry } from './OrderDrawer';
import { Icons8Icon } from './Icons8Icon';

interface FullMenuSectionProps {
  cart: CartEntry[];
  onAddToCart: (item: MenuItem, portion?: '1 PAX' | '2 PAX') => void;
  onUpdateQty: (key: string, delta: number) => void;
}

export const FullMenuSection: React.FC<FullMenuSectionProps> = ({
  cart,
  onAddToCart,
  onUpdateQty,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('Burgers & Pizza');
  const [searchQuery, setSearchQuery] = useState('');

  const getQty = (key: string) => cart.find((c) => c.key === key)?.qty ?? 0;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        q.length > 0 || selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (q.length === 0) return true;

      // Match item name & description directly; only match category if user searches the exact category word
      const inName = item.name.toLowerCase().includes(q);
      const inDesc = item.description?.toLowerCase().includes(q) ?? false;
      const inExactCategory = item.category.toLowerCase() === q;
      return inName || inDesc || inExactCategory;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="menu"
      className="relative bg-[#FAF4EC] text-[#160C09] py-20 md:py-28 px-5 md:px-10 scroll-mt-20"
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
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#160C09]/15 text-sm font-medium text-[#160C09] placeholder:text-[#160C09]/40 focus:outline-none focus:ring-2 focus:ring-[#A44B2F]"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-[#160C09]/10 flex items-center justify-center cursor-pointer"
              >
                <Icons8Icon name="close" color="160C09" size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Category Pill Tabs (Scrollable strip on Mobile & Tablet with fade cue; wrapped cleanly on Desktop) */}
        <div className="relative mb-8 border-b border-[#160C09]/10">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto lg:overflow-visible lg:flex-wrap no-scrollbar pb-4 pr-8 lg:pr-0"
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
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute top-0 right-0 bottom-4 w-10 bg-gradient-to-l from-[#FAF4EC] to-transparent"
          />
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
            {filteredItems.map((item) => {
              const singleQty = getQty(item.id);
              const q1 = getQty(`${item.id}-1 PAX`);
              const q2 = getQty(`${item.id}-2 PAX`);
              const isInCart = singleQty > 0 || q1 > 0 || q2 > 0;

              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl bg-white border p-5 flex flex-col justify-between gap-4 transition-colors shadow-[0_4px_20px_rgba(22,12,9,0.03)] ${
                    isInCart
                      ? 'border-[#A44B2F]/45'
                      : 'border-[#160C09]/8 hover:border-[#A44B2F]/35'
                  }`}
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
                      {[
                        {
                          portion: '1 PAX' as const,
                          label: item.primaryLabel ?? '1 PAX',
                          price: item.price,
                          qty: q1,
                          key: `${item.id}-1 PAX`,
                        },
                        {
                          portion: '2 PAX' as const,
                          label: item.secondaryLabel ?? '2 PAX',
                          price: item.secondaryPrice,
                          qty: q2,
                          key: `${item.id}-2 PAX`,
                        },
                      ].map((opt) =>
                        opt.qty > 0 ? (
                          <div
                            key={opt.key}
                            className="flex-1 flex items-center justify-between px-2 py-1.5 rounded-xl bg-[#A44B2F] text-[#FAF4EC] text-xs font-extrabold"
                          >
                            <button
                              type="button"
                              onClick={() => onUpdateQty(opt.key, -1)}
                              aria-label={`Remove one ${item.name} ${opt.label}`}
                              className="w-7 h-7 rounded-lg bg-[#FAF4EC]/15 hover:bg-[#FAF4EC]/25 flex items-center justify-center active:scale-[0.95] cursor-pointer"
                            >
                              <Icons8Icon name="minus" color="FAF4EC" size={13} />
                            </button>
                            <span className="tabular-nums px-1">
                              {opt.label} ({opt.qty})
                            </span>
                            <button
                              type="button"
                              onClick={() => onAddToCart(item, opt.portion)}
                              aria-label={`Add one more ${item.name} ${opt.label}`}
                              className="w-7 h-7 rounded-lg bg-[#FAF4EC]/15 hover:bg-[#FAF4EC]/25 flex items-center justify-center active:scale-[0.95] cursor-pointer"
                            >
                              <Icons8Icon name="plus" color="FAF4EC" size={13} />
                            </button>
                          </div>
                        ) : (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => onAddToCart(item, opt.portion)}
                            className="flex-1 flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#FAF4EC] hover:bg-[#EEDCC5] text-[#160C09] text-xs font-extrabold transition-colors active:scale-[0.97] cursor-pointer"
                          >
                            <span>
                              {opt.label} · MVR {opt.price}
                            </span>
                            <Icons8Icon name="plus" color="A44B2F" size={14} />
                          </button>
                        )
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-end pt-2 border-t border-[#160C09]/6">
                      {singleQty > 0 ? (
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A44B2F] text-[#FAF4EC] p-1 shadow-xs">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-7 h-7 rounded-full bg-[#FAF4EC]/15 hover:bg-[#FAF4EC]/25 flex items-center justify-center active:scale-[0.95] cursor-pointer"
                          >
                            <Icons8Icon name="minus" color="FAF4EC" size={13} />
                          </button>
                          <span className="min-w-6 text-center text-xs font-extrabold tabular-nums">
                            {singleQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-7 h-7 rounded-full bg-[#FAF4EC]/15 hover:bg-[#FAF4EC]/25 flex items-center justify-center active:scale-[0.95] cursor-pointer"
                          >
                            <Icons8Icon name="plus" color="FAF4EC" size={13} />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF4EC] hover:bg-[#EEDCC5] text-xs font-extrabold text-[#160C09] transition-colors active:scale-[0.97] cursor-pointer"
                        >
                          <Icons8Icon name="plus" color="160C09" size={14} />
                          <span>Add to order</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
