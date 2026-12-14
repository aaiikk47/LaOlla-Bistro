import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { CombosSection } from './components/CombosSection';
import { KineticStatementBand } from './components/KineticStatementBand';
import { FullMenuSection } from './components/FullMenuSection';
import { VisitUsSection } from './components/VisitUsSection';
import { StatementFooter } from './components/StatementFooter';
import { OrderDrawer, CartEntry } from './components/OrderDrawer';
import { Icons8Icon } from './components/Icons8Icon';
import { MENU_ITEMS, MenuItem } from './data/menu';

const CART_STORAGE_KEY = 'la-olla-cart-v1';

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors in private browsing
    }
    return [];
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  const addItem = useCallback(
    (item: MenuItem, portion?: '1 PAX' | '2 PAX', openDrawer = false) => {
      const isTwoPax = portion === '2 PAX' && item.secondaryPrice !== undefined;
      const key = portion ? `${item.id}-${portion}` : item.id;
      const label = portion ? `${item.name} (${portion})` : item.name;
      const price = isTwoPax ? item.secondaryPrice! : item.price;

      setCart((prev) => {
        const existing = prev.find((e) => e.key === key);
        if (existing) {
          return prev.map((e) => (e.key === key ? { ...e, qty: e.qty + 1 } : e));
        }
        return [...prev, { key, name: label, price, qty: 1 }];
      });
      if (openDrawer) {
        setDrawerOpen(true);
      }
    },
    []
  );

  const handleQuickOrderById = useCallback(
    (menuId: string) => {
      const found = MENU_ITEMS.find((m) => m.id === menuId);
      if (found) addItem(found, undefined, true);
      else setDrawerOpen(true);
    },
    [addItem]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="min-h-[100svh] bg-[#160C09] text-[#FAF4EC]">
      <Navbar cartCount={cartCount} onOpenCart={() => setDrawerOpen(true)} />

      <main>
        <HeroStage onQuickOrder={handleQuickOrderById} />
        <CombosSection onOrderCombo={handleQuickOrderById} />
        <KineticStatementBand />
        <FullMenuSection
          cart={cart}
          onAddToCart={addItem}
          onUpdateQty={handleUpdateQty}
        />
        <VisitUsSection />
      </main>

      <StatementFooter />

      {/* Mobile Sticky Bottom Order Bar (visible when items are in bag) */}
      <AnimatePresence>
        {cartCount > 0 && !drawerOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed bottom-4 inset-x-4 z-40 md:hidden pointer-events-none"
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="pointer-events-auto w-full flex items-center justify-between px-5 py-3.5 rounded-full bg-[#160C09] text-[#FAF4EC] border border-[#FAF4EC]/18 shadow-[0_14px_34px_rgba(0,0,0,0.5)] active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 text-sm font-extrabold">
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-[#A44B2F] text-[#FAF4EC] text-xs font-extrabold tabular-nums">
                  {cartCount}
                </span>
                <span>View Order</span>
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-extrabold tabular-nums">
                <span>MVR {cartTotal}</span>
                <Icons8Icon name="forward" color="FAF4EC" size={14} />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <OrderDrawer
        open={drawerOpen}
        items={cart}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCart([])}
      />
    </div>
  );
}
