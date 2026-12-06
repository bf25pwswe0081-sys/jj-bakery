import React, { useState } from 'react';
import { Header } from '@/components/ui/Header';
import { Cart } from '@/components/ui/Cart';
import { Overlays } from '@/components/ui/Overlays';
import { CakeDetailModal } from '@/components/ui/CakeDetailModal';
import { Footer } from '@/components/ui/Footer';
import { Hero } from '@/components/sections/Hero';
import { NewPage } from '@/components/sections/NewPage';
import { CategoriesAndProducts } from '@/components/sections/CategoriesAndProducts';
import { CustomOrders } from '@/components/sections/CustomOrders';
import { Story } from '@/components/sections/Story';
import { Reviews } from '@/components/sections/Reviews';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<'home' | 'new'>('home');

  const handleSelectPage = (page: 'home' | 'new', sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      requestAnimationFrame(() => {
        if (sectionId === 'hero' || sectionId === 'new-page') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-pink)] text-[var(--brown-dark)]">
      <Header activePage={activePage} onSelectPage={handleSelectPage} />
      <Overlays
        onNavigate={(sectionId) => {
          if (sectionId === 'new') {
            handleSelectPage('new', 'new-page');
          } else {
            handleSelectPage('home', sectionId);
          }
        }}
      />
      <Cart />
      <CakeDetailModal />

      <main>
        {activePage === 'home' ? (
          <>
            <Hero
              onScrollToCollection={() =>
                handleSelectPage('home', 'products')
              }
            />
            <CategoriesAndProducts />
            <CustomOrders />
            <Story />
            <Reviews />
          </>
        ) : (
          <>
            <NewPage />
            <CategoriesAndProducts />
            <CustomOrders />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
