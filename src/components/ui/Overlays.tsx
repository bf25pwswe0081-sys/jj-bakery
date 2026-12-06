import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Search as SearchIcon } from 'lucide-react';
import { FEATURED_PRODUCTS, CakeItem } from '@/data/cakes';
import { useSceneStore } from '@/store/scene';
import { Button } from './Button';

interface OverlaysProps {
  onNavigate: (sectionId: string) => void;
}

/**
 * Search, Full-Screen Navigation Menu, and Member Log-in modals.
 */
export const Overlays: React.FC<OverlaysProps> = ({ onNavigate }) => {
  const {
    isSearchOpen,
    setSearchOpen,
    isMenuOpen,
    setMenuOpen,
    isLoginOpen,
    setLoginOpen,
    setSelectedCake,
  } = useSceneStore();

  const [query, setQuery] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSent, setLoginSent] = useState(false);

  const allItems = FEATURED_PRODUCTS;
  const filteredCakes = allItems.filter(
    (cake) =>
      cake.name.toLowerCase().includes(query.toLowerCase()) ||
      cake.flavorNotes.some((n) => n.toLowerCase().includes(query.toLowerCase()))
  );

  const handleSelectCake = (cake: CakeItem) => {
    setSearchOpen(false);
    setSelectedCake(cake);
  };

  return (
    <>
      {/* Fullscreen Hamburger Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[75] bg-[var(--color-chocolate)] text-[var(--color-soft-white)] flex flex-col justify-between p-8 md:p-16"
          >
            <div className="flex items-center justify-between">
              <span className="font-script text-4xl">JJ</span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-full border border-[rgba(251,248,242,0.25)] hover:bg-[var(--color-soft-white)] hover:text-[var(--color-ink)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 md:gap-4 my-auto">
              {[
                { label: 'Home', target: 'hero', sub: '01' },
                { label: 'About Us', target: 'about', sub: '02' },
                { label: 'Products', target: 'products', sub: '03' },
                { label: 'New', target: 'new', sub: '04' },
                { label: 'Contact', target: 'contact', sub: '05' },
              ].map((item) => (
                <button
                  key={item.target}
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate(item.target);
                  }}
                  className="group flex items-baseline justify-between text-left border-b border-[rgba(251,248,242,0.12)] py-3"
                >
                  <span className="font-serif text-4xl md:text-7xl uppercase tracking-tight group-hover:translate-x-3 transition-transform duration-300">
                    {item.label}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] opacity-55">
                    {item.sub}
                  </span>
                </button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] opacity-65">
              <span>24 Rue des Martyrs, Paris</span>
              <span>Daily · 09:00 – 19:30</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-[rgba(20,17,16,0.45)] backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[var(--color-soft-white)] text-[var(--color-ink)] rounded-3xl p-6 md:p-8 shadow-2xl border border-[rgba(20,17,16,0.1)]"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-[rgba(20,17,16,0.12)]">
                <SearchIcon className="w-5 h-5 opacity-50" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by cake or flavor note (e.g. pistachio, matcha, berry)..."
                  className="w-full bg-transparent text-sm focus:outline-none placeholder:text-[var(--color-ink)]/40"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-full hover:bg-[rgba(20,17,16,0.06)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 max-h-80 overflow-y-auto divide-y divide-[rgba(20,17,16,0.06)]">
                {filteredCakes.map((cake) => (
                  <button
                    key={cake.id}
                    onClick={() => handleSelectCake(cake)}
                    className="w-full flex items-center justify-between py-3.5 px-2 hover:bg-[var(--color-cream)]/60 rounded-xl transition-colors text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="w-8 h-8 rounded-full border border-[rgba(20,17,16,0.1)] shrink-0"
                        style={{ backgroundColor: cake.bgColor }}
                      />
                      <div>
                        <p className="font-serif text-lg uppercase">{cake.name}</p>
                        <p className="text-[11px] opacity-60">
                          {cake.flavorNotes.join(' · ')}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </button>
                ))}
                {filteredCakes.length === 0 && (
                  <p className="py-8 text-center text-xs uppercase tracking-[0.15em] opacity-55">
                    No pastries match "{query}"
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Member Log In Modal */}
      <AnimatePresence>
        {isLoginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-[rgba(20,17,16,0.45)] backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLoginOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--color-soft-white)] text-[var(--color-ink)] rounded-3xl p-8 shadow-2xl border border-[rgba(20,17,16,0.1)]"
            >
              <div className="flex items-center justify-between mb-6">
                <p className="text-[11px] uppercase tracking-[0.2em] opacity-60">
                  Private Table
                </p>
                <button
                  onClick={() => setLoginOpen(false)}
                  aria-label="Close login"
                  className="p-1.5 rounded-full hover:bg-[rgba(20,17,16,0.06)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-serif text-3xl uppercase mb-2">
                Member Access
              </h3>
              <p className="text-xs text-[var(--color-espresso)]/75 mb-6 leading-relaxed">
                Sign in with your email for early access to limited seasonal
                editions and atelier tastings.
              </p>

              {loginSent ? (
                <p className="text-xs uppercase tracking-[0.15em] py-4 px-4 rounded-2xl bg-[var(--color-cream)] text-center">
                  Magic link dispatched to {loginEmail}
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (loginEmail) setLoginSent(true);
                  }}
                  className="space-y-4"
                >
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full rounded-full border border-[rgba(20,17,16,0.2)] bg-transparent px-5 py-3 text-sm focus:outline-none focus:border-[var(--color-ink)]"
                  />
                  <Button type="submit" className="w-full">
                    Send Sign-In Link
                  </Button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
