/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ReservationSection } from './components/ReservationSection';
import { OrderDrawer } from './components/OrderDrawer';
import { Footer } from './components/Footer';

export function scrollToElementBelowHeader(elementId: string) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const bar = document.getElementById('sticky-topbar-row');
  const headerHeight = bar ? bar.getBoundingClientRect().height : 70;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
  window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
}

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddItem = (id: string) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const scrollToReserve = useCallback(() => {
    scrollToElementBelowHeader('reservar');
  }, []);

  const handleJumpToCategory = useCallback((categoryId: string) => {
    setSearchQuery('');
    setSelectedCategory('all');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToElementBelowHeader(`cat-${categoryId}`);
      });
    });
  }, []);

  const totalCartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);

  return (
    <div className="min-h-screen bg-white text-[#141413]">
      <Navbar
        onReserveClick={scrollToReserve}
        onNavigateSection={scrollToElementBelowHeader}
        onNavigateCategory={handleJumpToCategory}
      />

      <main>
        <Hero onReserveClick={scrollToReserve} />
        <MenuSection
          cart={cart}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          totalCartCount={totalCartCount}
          onOpenOrderDrawer={() => setIsDrawerOpen(true)}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <AboutSection />
        <ReservationSection cart={cart} />
      </main>

      <Footer />

      <OrderDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        cart={cart}
        onAddItem={handleAddItem}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onReserveWithItems={() => {
          setIsDrawerOpen(false);
          scrollToReserve();
        }}
      />
    </div>
  );
}
