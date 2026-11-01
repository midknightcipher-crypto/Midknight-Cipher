import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Cart, CartItem, Product, ProductVariant } from '@/types'
import { cartApi } from '@/lib/api/cart'

interface CartStore {
  cart: Cart | null
  isLoading: boolean
  isOpen: boolean
  sessionId: string | null

  // Actions
  setCart: (cart: Cart | null) => void
  setSessionId: (sessionId: string) => void
  loadCart: () => Promise<void>
  addItem: (variant: ProductVariant, product: Product, quantity: number) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: null,
      isLoading: false,
      isOpen: false,
      sessionId: null,

      setCart: (cart) => set({ cart }),

      setSessionId: (sessionId) => set({ sessionId }),

      loadCart: async () => {
        set({ isLoading: true })
        try {
          const sessionId = get().sessionId
          if (sessionId) {
            const cart = await cartApi.getCart(sessionId)
            set({ cart })
          }
        } catch (error) {
          console.error('Failed to load cart:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      addItem: async (variant, product, quantity) => {
        set({ isLoading: true })
        try {
          const sessionId = get().sessionId || `session-${Date.now()}`
          if (!get().sessionId) {
            set({ sessionId })
          }

          await cartApi.addToCart({ variant_id: variant.id, quantity }, sessionId)
          
          // Reload cart
          const cart = await cartApi.getCart(sessionId)
          set({ cart })
        } catch (error) {
          console.error('Failed to add item:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      removeItem: async (itemId) => {
        set({ isLoading: true })
        try {
          const sessionId = get().sessionId
          if (sessionId) {
            await cartApi.removeCartItem(itemId, sessionId)
            const cart = await cartApi.getCart(sessionId)
            set({ cart })
          }
        } catch (error) {
          console.error('Failed to remove item:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      updateQuantity: async (itemId, quantity) => {
        set({ isLoading: true })
        try {
          const sessionId = get().sessionId
          if (sessionId) {
            await cartApi.updateCartItem(itemId, quantity, sessionId)
            const cart = await cartApi.getCart(sessionId)
            set({ cart })
          }
        } catch (error) {
          console.error('Failed to update quantity:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      clearCart: async () => {
        set({ isLoading: true })
        try {
          const sessionId = get().sessionId
          if (sessionId) {
            await cartApi.clearCart(sessionId)
            set({ cart: null })
          }
        } catch (error) {
          console.error('Failed to clear cart:', error)
        } finally {
          set({ isLoading: false })
        }
      },

      openCart: () => set({ isOpen: true }),

      closeCart: () => set({ isOpen: false }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: 'midknight-cipher-cart',
      partialize: (state) => ({ cart: state.cart, sessionId: state.sessionId }),
    }
  )
)

// Helper hooks
export const useCartItemCount = () => {
  return useCartStore((state) =>
    state.cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0
  )
}

export const useCartTotal = () => {
  return useCartStore((state) => state.cart?.totalAmount || 0)
}
