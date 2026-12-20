import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addProduct: (product) => set((state) => {
        const existingItem = state.items.find(
          (item) => item.product.id === product.id
        )
        if (existingItem) {
          return {
            items: state.items.map((item) => 
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }
        }
        return {
          items: [...state.items, { product, quantity: 1 }]
        }
      }),

      updateProduct: (product) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, product }
              : item
          )
        })),

      removeProduct: (id) => set((state) => ({
        items: state.items.filter(
          (item) => item.product.id !== id
        )
      })),

      increaseQuantity: (id) => set((state) => ({
        items: state.items.map((item) => 
          item.product.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      })),

      decreaseQuantity: (id) => set((state) => ({
        items: state.items.map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ).filter((item) => item.quantity > 0)
      })),

      clearCart: () => set({ items: [] })
    }),
    {
      name: 'desserts-cart',
      partialize: (state) => ({ items: state.items })
    }
  )
)

export const selectTotalQuantity = (state) =>
  state.items.reduce((total, item) => total + item.quantity, 0)

export const selectTotalPrice = (state) =>
  state.items.reduce((total, item) => total + item.product.price * item.quantity, 0)
