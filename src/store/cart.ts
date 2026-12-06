import { create } from 'zustand';
import { CakeItem, CakeSize } from '@/data/cakes';

export interface CartEntry {
  cake: CakeItem;
  size: CakeSize;
  unitPrice: number;
  quantity: number;
}

interface CartState {
  items: CartEntry[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (cake: CakeItem, size?: CakeSize) => void;
  removeItem: (cakeId: string, size: CakeSize) => void;
  updateQuantity: (cakeId: string, size: CakeSize, delta: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

  addItem: (cake, size = 'Mini') =>
    set((state) => {
      const sizeObj = cake.sizes.find((s) => s.label === size) ?? cake.sizes[0];
      const unitPrice = Math.round(cake.price * sizeObj.multiplier);
      const existing = state.items.find(
        (item) => item.cake.id === cake.id && item.size === size
      );

      if (existing) {
        return {
          isOpen: true,
          items: state.items.map((item) =>
            item.cake.id === cake.id && item.size === size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        isOpen: true,
        items: [...state.items, { cake, size, unitPrice, quantity: 1 }],
      };
    }),

  removeItem: (cakeId, size) =>
    set((state) => ({
      items: state.items.filter(
        (item) => !(item.cake.id === cakeId && item.size === size)
      ),
    })),

  updateQuantity: (cakeId, size, delta) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.cake.id === cakeId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0),
    })),

  clearCart: () => set({ items: [] }),
}));
