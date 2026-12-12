import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS } from '../data/business';
import { Icons8Icon } from './Icons8Icon';

export interface CartEntry {
  key: string;
  name: string;
  price: number;
  qty: number;
}

interface OrderDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onClear: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onClear,
}) => {
  const [orderType, setOrderType] = useState<'Dine-in' | 'Takeaway'>('Takeaway');
  const [orderNote, setOrderNote] = useState('');

  // Escape key close + background body scroll lock while drawer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const trimmedNote = orderNote.trim();

  const whatsappText = encodeURIComponent(
    items.length > 0
      ? `Hi ${BUSINESS.name}! I'd like to place a ${orderType} order:\n\n${items
          .map((i) => `• ${i.qty}× ${i.name} (MVR ${i.price * i.qty})`)
          .join('\n')}\n\nTotal: MVR ${total}${trimmedNote ? `\nNote: ${trimmedNote}` : ''}`
      : `Hi ${BUSINESS.name}! I'd like to ask about the menu or reserve a table.`
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FAF4EC] text-[#160C09] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#160C09]/10">
              <div className="flex items-center gap-2.5">
                <Icons8Icon name="shopping-bag" color="A44B2F" size={20} />
                <h2
                  id="order-drawer-title"
                  className="font-display text-2xl uppercase tracking-tight"
                >
                  Your Order
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="w-11 h-11 rounded-full bg-[#160C09]/8 hover:bg-[#160C09]/15 flex items-center justify-center active:scale-[0.95] cursor-pointer"
              >
                <Icons8Icon name="close" color="160C09" size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
              {items.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center">
                  <p className="text-base font-bold text-[#160C09]">Your order bag is empty.</p>
                  <p className="text-xs text-[#160C09]/60 mt-1 max-w-[24ch]">
                    Add your favorite dishes, kottu, pizzas, or cold drinks from our menu.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#A44B2F] hover:bg-[#8E3B21] text-[#FAF4EC] text-xs font-extrabold shadow-md active:scale-[0.97] transition-colors"
                  >
                    <span>Browse Menu</span>
                    <Icons8Icon name="forward" color="FAF4EC" size={13} />
                  </a>
                </div>
              ) : (
                <>
                  {/* Dine-in / Takeaway Toggle */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#160C09]/8 mb-4">
                    {(['Takeaway', 'Dine-in'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderType(mode)}
                        className={`py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                          orderType === mode
                            ? 'bg-[#160C09] text-[#FAF4EC] shadow-xs'
                            : 'text-[#160C09]/70 hover:text-[#160C09]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-2xl bg-white border border-[#160C09]/10 p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#160C09] leading-snug">
                          {item.name}
                        </p>
                        <p className="text-xs font-bold text-[#A44B2F] tabular-nums mt-0.5">
                          MVR {item.price * item.qty}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-10 h-10 rounded-full bg-[#FAF4EC] border border-[#160C09]/15 flex items-center justify-center hover:bg-[#EEDCC5] active:scale-[0.95] transition-colors cursor-pointer"
                        >
                          <Icons8Icon name="minus" color="160C09" size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-extrabold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-10 h-10 rounded-full bg-[#FAF4EC] border border-[#160C09]/15 flex items-center justify-center hover:bg-[#EEDCC5] active:scale-[0.95] transition-colors cursor-pointer"
                        >
                          <Icons8Icon name="plus" color="160C09" size={14} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Optional Note Field */}
                  <div className="pt-2">
                    <label
                      htmlFor="order-note"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-[#160C09]/60 mb-1.5"
                    >
                      Special Request (Optional)
                    </label>
                    <input
                      id="order-note"
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="e.g. Less spicy, table for 4 at 8 PM..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#160C09]/15 text-xs font-medium text-[#160C09] placeholder:text-[#160C09]/40 focus:outline-none focus:ring-2 focus:ring-[#A44B2F]"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="px-6 py-5 border-t border-[#160C09]/10 bg-white space-y-3">
              {items.length > 0 && (
                <div className="flex items-center justify-between mb-2">
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs font-bold text-[#160C09]/55 hover:text-[#A44B2F] underline cursor-pointer py-1"
                  >
                    Clear bag
                  </button>
                  <div className="text-right">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#160C09]/55 block">
                      Estimated Total
                    </span>
                    <span className="font-display text-3xl text-[#160C09] tabular-nums leading-none">
                      MVR {total}
                    </span>
                  </div>
                </div>
              )}

              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#3D6341] hover:bg-[#315235] text-[#FAF4EC] text-sm font-extrabold shadow-md transition-colors active:scale-[0.98]"
              >
                <Icons8Icon name="whatsapp" color="FAF4EC" size={18} />
                <span>
                  {items.length > 0 ? 'Send Order via WhatsApp' : 'Message us on WhatsApp'}
                </span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#160C09] hover:bg-[#2B1912] text-[#FAF4EC] text-sm font-extrabold transition-colors active:scale-[0.98]"
              >
                <Icons8Icon name="phone" color="FAF4EC" size={16} />
                <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
