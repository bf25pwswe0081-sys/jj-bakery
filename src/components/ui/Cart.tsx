import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { formatPKR } from '@/data/cakes';
import { Button } from './Button';

/**
 * Slide-in cart drawer with quantity controls, subtotal, and mock checkout flow.
 */
export const Cart: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart } =
    useCartStore();
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      closeCart();
    }, 2400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-[rgba(20,17,16,0.38)] backdrop-blur-xs"
          />

          <motion.aside
            key="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-md bg-[var(--color-soft-white)] text-[var(--color-ink)] shadow-2xl flex flex-col border-l border-[rgba(20,17,16,0.1)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-6 border-b border-[rgba(20,17,16,0.1)]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">
                  Atelier Selection
                </p>
                <h2 className="font-serif text-2xl uppercase tracking-tight">
                  Your Bag
                </h2>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="p-2 rounded-full hover:bg-[rgba(20,17,16,0.06)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-6 space-y-5">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <CheckCircle2 className="w-12 h-12 text-[var(--color-espresso)] mb-4 stroke-[1.4]" />
                  <h3 className="font-serif text-3xl uppercase mb-2">
                    Order Confirmed
                  </h3>
                  <p className="text-sm text-[var(--color-espresso)]/75 max-w-xs">
                    Our patissiers are tempering chocolate for your order. Pickup
                    and chilled courier details are on the way.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-serif text-2xl uppercase text-[var(--color-espresso)]/60 mb-2">
                    Empty Box
                  </p>
                  <p className="text-xs text-[var(--color-espresso)]/65 max-w-xs">
                    Select a sculptural cake from the collection to begin your
                    tasting box.
                  </p>
                </div>
              ) : (
                items.map((entry) => (
                  <div
                    key={`${entry.cake.id}-${entry.size}`}
                    className="flex gap-4 pb-5 border-b border-[rgba(20,17,16,0.08)]"
                  >
                    <div
                      className="w-16 h-16 rounded-2xl shrink-0 flex items-center justify-center border border-[rgba(20,17,16,0.08)]"
                      style={{ backgroundColor: entry.cake.bgColor }}
                    >
                      <span
                        className="w-7 h-7 rounded-full shadow-sm"
                        style={{ backgroundColor: entry.cake.palette.glaze }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-lg uppercase leading-tight truncate">
                            {entry.cake.name}
                          </h3>
                          <p className="text-[11px] uppercase tracking-[0.14em] opacity-60 mt-0.5">
                            {entry.size}
                          </p>
                        </div>
                        <span className="text-sm font-medium tabular-nums">
                          {formatPKR(entry.unitPrice * entry.quantity)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[rgba(20,17,16,0.18)] rounded-full">
                          <button
                            onClick={() =>
                              updateQuantity(entry.cake.id, entry.size, -1)
                            }
                            aria-label="Decrease quantity"
                            className="p-1.5 hover:opacity-60"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(entry.cake.id, entry.size, 1)
                            }
                            aria-label="Increase quantity"
                            className="p-1.5 hover:opacity-60"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(entry.cake.id, entry.size)}
                          aria-label={`Remove ${entry.cake.name}`}
                          className="text-xs opacity-50 hover:opacity-100 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkedOut && (
              <div className="px-7 py-6 border-t border-[rgba(20,17,16,0.1)] bg-[var(--color-cream)]/50 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.15em] text-[11px] opacity-70">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl tabular-nums">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] opacity-60">
                  Complimentary insulated packaging &amp; chilled delivery over
                  PKR 8,000.
                </p>
                <Button onClick={handleCheckout} className="w-full">
                  Complete Order · {formatPKR(subtotal)}
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
