import React from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useSceneStore } from '@/store/scene';
import { useCartStore } from '@/store/cart';

interface HeaderProps {
  activePage: 'home' | 'new';
  onSelectPage: (page: 'home' | 'new', sectionId?: string) => void;
}

/**
 * Clean luxury header shared on both Home and New pages.
 */
export const Header: React.FC<HeaderProps> = ({ activePage, onSelectPage }) => {
  const isMenuOpen = useSceneStore((s) => s.isMenuOpen);
  const setMenuOpen = useSceneStore((s) => s.setMenuOpen);

  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const navItems: {
    label: string;
    page: 'home' | 'new';
    sectionId?: string;
    isActive: boolean;
  }[] = [
    { label: 'Home', page: 'home', sectionId: 'hero', isActive: activePage === 'home' },
    { label: 'About Us', page: 'home', sectionId: 'about', isActive: false },
    { label: 'Products', page: 'home', sectionId: 'products', isActive: false },
    { label: 'New', page: 'new', sectionId: 'new-page', isActive: activePage === 'new' },
    { label: 'Contact', page: activePage, sectionId: 'contact', isActive: false },
  ];

  return (
    <header className="w-full bg-[var(--bg-pink)] text-[var(--brown-dark)] relative z-40">
      <div className="mx-auto max-w-[1440px] flex items-center justify-between px-6 py-6 md:px-14">
        {/* Left: JJ Script Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onSelectPage('home', 'hero');
          }}
          className="font-script text-4xl md:text-[2.6rem] text-[var(--brown-dark)] leading-none select-none"
          aria-label="JJ Bakery Home"
        >
          JJ
        </a>

        {/* Right: Navigation + Shopping Bag + Mobile Menu */}
        <div className="flex items-center gap-8">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[16px] font-medium"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => onSelectPage(item.page, item.sectionId)}
                className={`transition-colors duration-200 ${
                  item.isActive
                    ? 'text-[var(--rose)]'
                    : 'text-[var(--brown-dark)] hover:text-[var(--rose)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={toggleCart}
            aria-label={`Open shopping bag, ${totalCount} items`}
            className="relative p-2 text-[var(--brown-dark)] hover:text-[var(--rose)] transition-colors"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
            {totalCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold bg-[var(--brown-blob)] text-[var(--white)]">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 text-[var(--brown-dark)]"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 stroke-[1.8]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[1.8]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
