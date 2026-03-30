import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/data/products";
import { usePendingFilesStore } from "./usePendingFilesStore";

export interface CartItem extends Product {
  quantity: number;
  imageUrl?: string;
  imageUrls?: string[];
  size?: string;
  cartItemId?: string;
  hasPendingFiles?: boolean;
}

interface CartState {
  cartItems: CartItem[];
  isCartOpen: boolean;
  addToCart: (
    product: Product,
    imageUrl?: string,
    size?: string,
    overridePrice?: number,
    imageUrls?: string[],
    pendingFiles?: File[]
  ) => void;
  removeFromCart: (
    productId: string,
    imageUrl?: string,
    size?: string,
    cartItemId?: string
  ) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartItems: [],
      isCartOpen: false,

      addToCart: (product, imageUrl, size, overridePrice, imageUrls, pendingFiles) => {
        set((state) => {
          const finalPrice = overridePrice ?? product.price;

          if (pendingFiles && pendingFiles.length > 0) {
            const cartItemId = crypto.randomUUID();
            usePendingFilesStore.getState().setFiles(cartItemId, pendingFiles);
            const newItem: CartItem = {
              ...product,
              quantity: pendingFiles.length,
              size,
              price: finalPrice,
              cartItemId,
              hasPendingFiles: true,
            };
            return {
              cartItems: [...state.cartItems, newItem],
              isCartOpen: true,
            };
          }

          if (imageUrls && imageUrls.length > 0) {
            const cartItemId = crypto.randomUUID();
            const newItem: CartItem = {
              ...product,
              quantity: imageUrls.length,
              imageUrls,
              size,
              price: finalPrice,
              cartItemId,
            };
            return {
              cartItems: [...state.cartItems, newItem],
              isCartOpen: true,
            };
          }

          const existingItem = state.cartItems.find(
            (item) =>
              item.id === product.id &&
              item.imageUrl === imageUrl &&
              item.size === size &&
              !item.imageUrls?.length
          );
          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id &&
                item.imageUrl === imageUrl &&
                item.size === size &&
                !item.imageUrls?.length
                  ? { ...item, quantity: item.quantity + 1, price: finalPrice }
                  : item
              ),
              isCartOpen: true,
            };
          }
          return {
            cartItems: [
              ...state.cartItems,
              { ...product, quantity: 1, imageUrl, size, price: finalPrice },
            ],
            isCartOpen: true,
          };
        });
      },

      removeFromCart: (productId, imageUrl, size, cartItemId) => {
        if (cartItemId) {
          usePendingFilesStore.getState().removeFiles(cartItemId);
        }
        set((state) => ({
          cartItems: state.cartItems.filter((item) => {
            if (cartItemId) {
              return item.cartItemId !== cartItemId;
            }
            return !(
              item.id === productId &&
              item.imageUrl === imageUrl &&
              item.size === size
            );
          }),
        }));
      },

      clearCart: () => {
        set({ cartItems: [] });
      },

      toggleCart: () => {
        set((state) => ({ isCartOpen: !state.isCartOpen }));
      },

      getCartTotal: () => {
        return get().cartItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      getCartCount: () => {
        return get().cartItems.reduce(
          (count, item) => count + item.quantity,
          0
        );
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        ...state,
        cartItems: state.cartItems.filter((item) => !item.hasPendingFiles),
      }),
    }
  )
);
