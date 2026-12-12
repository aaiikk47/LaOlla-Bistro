import React, { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { CombosSection } from './components/CombosSection';
import { KineticStatementBand } from './components/KineticStatementBand';
import { FullMenuSection } from './components/FullMenuSection';
import { VisitUsSection } from './components/VisitUsSection';
import { StatementFooter } from './components/StatementFooter';
import { OrderDrawer, CartEntry } from './components/OrderDrawer';
import { MENU_ITEMS, MenuItem } from './data/menu';

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  return (
    <div className="min-h-screen bg-[#160C09] text-[#FAF4EC]">
      <Navbar cartCount={cartCount} onOpenCart={() => setDrawerOpen(true)} />

      <main>
        <HeroStage onQuickOrder={handleQuickOrderById} />
        <CombosSection onOrderCombo={handleQuickOrderById} />
        <KineticStatementBand />
        <FullMenuSection cart={cart} onAddToCart={addItem} />
        <VisitUsSection />
      </main>

      <StatementFooter />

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
