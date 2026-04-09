import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Cart, CartItem, Product, ProductVariant } from '@/types';
import { calculateCartTotal, addToCart as addCartItem, removeFromCart as removeCartItem, updateCartItemQuantity as updateQuantity } from './utils';

interface CartState {
  cart: Cart;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const initialCart: Cart = {
  items: [],
  total: 0,
  itemCount: 0,
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: initialCart,
      itemCount: 0,

      addItem: (product: Product, variant: ProductVariant, quantity: number = 1) => {
        const newCart = addCartItem(get().cart, product, variant, quantity);
        set({ 
          cart: newCart,
          itemCount: newCart.itemCount,
        });
      },

      removeItem: (productId: string, variantId: string) => {
        const newCart = removeCartItem(get().cart, productId, variantId);
        set({ 
          cart: newCart,
          itemCount: newCart.itemCount,
        });
      },

      updateQuantity: (productId: string, variantId: string, quantity: number) => {
        const newCart = updateQuantity(get().cart, productId, variantId, quantity);
        set({ 
          cart: newCart,
          itemCount: newCart.itemCount,
        });
      },

      clearCart: () => {
        set({ 
          cart: initialCart,
          itemCount: 0,
        });
      },
    }),
    {
      name: 'educolandia-cart',
    }
  )
);
