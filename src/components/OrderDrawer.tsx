import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const whatsappText = encodeURIComponent(
    items.length > 0
      ? `Hi La Olla Bistro! I'd like to place an order:\n\n${items
          .map((i) => `• ${i.qty}× ${i.name} (MVR ${i.price * i.qty})`)
          .join('\n')}\n\nTotal: MVR ${total}\n(Dine-in / Takeaway)`
      : `Hi La Olla Bistro! I'd like to place an order or reserve a table.`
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
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Your Order Bag"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FAF4EC] text-[#160C09] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#160C09]/10">
              <div className="flex items-center gap-2.5">
                <Icons8Icon name="shopping-bag" color="A44B2F" size={20} />
                <h2 className="font-display text-2xl uppercase tracking-tight">Your Order</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="w-9 h-9 rounded-full bg-[#160C09]/8 hover:bg-[#160C09]/15 flex items-center justify-center cursor-pointer"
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
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A44B2F] hover:bg-[#8E3B21] text-[#FAF4EC] text-xs font-extrabold shadow-md active:scale-[0.97] transition-colors"
                  >
                    <span>Browse Menu</span>
                    <Icons8Icon name="forward" color="FAF4EC" size={13} />
                  </a>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-2xl bg-white border border-[#160C09]/10 p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#160C09]">{item.name}</p>
                      <p className="text-xs font-bold text-[#A44B2F] tabular-nums mt-0.5">
                        MVR {item.price * item.qty}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-7 h-7 rounded-full bg-[#FAF4EC] border border-[#160C09]/15 flex items-center justify-center hover:bg-[#EEDCC5] transition-colors cursor-pointer"
                      >
                        <Icons8Icon name="minus" color="160C09" size={14} />
                      </button>
                      <span className="w-5 text-center text-sm font-extrabold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-7 h-7 rounded-full bg-[#FAF4EC] border border-[#160C09]/15 flex items-center justify-center hover:bg-[#EEDCC5] transition-colors cursor-pointer"
                      >
                        <Icons8Icon name="plus" color="160C09" size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-6 py-5 border-t border-[#160C09]/10 bg-white space-y-3">
              {items.length > 0 && (
                <div className="flex items-center justify-between mb-2">
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs font-bold text-[#160C09]/50 hover:text-[#A44B2F] underline cursor-pointer"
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
                href={`https://wa.me/9609893949?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#3D6341] hover:bg-[#315235] text-[#FAF4EC] text-sm font-extrabold shadow-md transition-colors active:scale-[0.98]"
              >
                <Icons8Icon name="whatsapp" color="FAF4EC" size={18} />
                <span>Send Order via WhatsApp</span>
              </a>

              <a
                href="tel:+9609893949"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#160C09] hover:bg-[#2B1912] text-[#FAF4EC] text-sm font-extrabold transition-colors active:scale-[0.98]"
              >
                <Icons8Icon name="phone" color="FAF4EC" size={16} />
                <span className="tabular-nums">Call +960 989-3949</span>
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
