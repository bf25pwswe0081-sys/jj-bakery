import React, { useState } from 'react';
import {
  CATEGORIES,
  FEATURED_PRODUCTS,
  ProductFilterTab,
  formatPrice,
} from '@/data/cakes';
import { useCartStore } from '@/store/cart';
import { useSceneStore } from '@/store/scene';

const FILTER_TABS: ProductFilterTab[] = [
  'All',
  'Cakes',
  'Donuts',
  'Cookies',
  'Coffee',
];

/**
 * Categories row (Cakes, Donuts, Cookies, Coffee) + Featured Products Grid with filter tabs.
 */
export const CategoriesAndProducts: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProductFilterTab>('All');
  const addItem = useCartStore((s) => s.addItem);
  const setSelectedCake = useSceneStore((s) => s.setSelectedCake);

  const visibleProducts =
    activeTab === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.productType === activeTab);

  const handleCategoryClick = (tab: ProductFilterTab) => {
    setActiveTab(tab);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Categories Row */}
      <section
        aria-label="Product Categories"
        className="w-full bg-[var(--white)] py-16 md:py-20 px-6 md:px-14"
      >
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--rose)] font-semibold mb-2">
                Curated Menu
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-[var(--brown-dark)]">
                Explore by Category
              </h2>
            </div>
            <p className="text-sm text-[var(--brown-dark)]/75 max-w-md">
              Cakes, brioche donuts, brown-butter cookies, and specialty coffee
              made fresh daily.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.filterTab)}
                className="group text-left rounded-[16px] bg-[var(--cream-card)] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
              >
                <div className="h-52 w-full overflow-hidden bg-[var(--bg-pink)]/30">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="text-lg font-semibold text-[var(--brown-dark)]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[var(--brown-dark)]/75 leading-relaxed">
                    {cat.line}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section
        id="products"
        className="w-full bg-[var(--cream-card)] py-16 md:py-24 px-6 md:px-14"
      >
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--rose)] font-semibold mb-2">
                Made to Order
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-[var(--brown-dark)]">
                Featured Collection
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter products"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors duration-200 ${
                    activeTab === tab
                      ? 'bg-[var(--rose)] text-[var(--brown-dark)]'
                      : 'bg-[var(--white)] text-[var(--brown-dark)] hover:bg-[var(--bg-pink)]/60'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="rounded-[16px] bg-[var(--white)] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
              >
                <div>
                  <button
                    onClick={() => setSelectedCake(product)}
                    className="block w-full h-64 overflow-hidden bg-[var(--cream-card)] text-left"
                    aria-label={`View details for ${product.name}`}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-semibold text-[var(--brown-dark)] leading-snug">
                        {product.name}
                      </h3>
                      <span className="text-sm font-semibold text-[var(--brown-blob)] tabular-nums shrink-0">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--brown-dark)]/75 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <button
                    onClick={() =>
                      addItem(product, product.sizes[0]?.label ?? 'Regular')
                    }
                    className="w-full rounded-full bg-[var(--rose)] hover:bg-[var(--rose-hover)] text-[var(--brown-dark)] font-semibold text-xs py-3 px-5 transition-colors duration-200"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
