import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      isOpen: false,
      cartShake: false,
      
      toggleCart: (forceState) => set((state) => ({ 
        isOpen: forceState !== undefined ? forceState : !state.isOpen 
      })),
      
      addToCart: (product, variant = null, qty = 1) => {
        const currentCart = get().cart;
        const variantId = variant ? variant.id : 'default';
        const existingItemIndex = currentCart.findIndex(
          (item) => item.product.id === product.id && item.selectedVariant?.id === variantId
        );

        let updatedCart = [...currentCart];

        if (existingItemIndex > -1) {
          // Increment quantity
          updatedCart[existingItemIndex] = {
            ...updatedCart[existingItemIndex],
            quantity: updatedCart[existingItemIndex].quantity + qty
          };
        } else {
          // Add new item
          updatedCart.push({
            id: `${product.id}-${variantId}`,
            product,
            selectedVariant: variant,
            quantity: qty
          });
        }

        // Trigger cart shake animation
        set({ 
          cart: updatedCart, 
          cartShake: true,
          isOpen: true // Automatically open the cart drawer when item is added!
        });

        // Reset cart shake after animation finishes
        setTimeout(() => {
          set({ cartShake: false });
        }, 600);
      },

      removeFromCart: (itemId) => {
        set({
          cart: get().cart.filter((item) => item.id !== itemId)
        });
      },

      updateQuantity: (itemId, amount) => {
        if (amount < 1) return;
        set({
          cart: get().cart.map((item) => 
            item.id === itemId ? { ...item, quantity: amount } : item
          )
        });
      },

      clearCart: () => set({ cart: [] })
    }),
    {
      name: 'flashgrab-cart-storage', // Persist cart in localStorage
      partialize: (state) => ({ cart: state.cart }) // Persist only the cart items array
    }
  )
);
