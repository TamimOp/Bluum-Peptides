import { create } from 'zustand'

const FREE_SHIPPING_THRESHOLD = 150

const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,
  
  // Computed
  get totalItems() {
    return get().items.reduce((sum, item) => sum + item.quantity, 0)
  },
  
  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0)
  },
  
  getSubtotal: () => {
    return get().items.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0)
  },
  
  getFreeShippingProgress: () => {
    const subtotal = get().getSubtotal()
    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 100
    return (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  },
  
  getFreeShippingRemaining: () => {
    const subtotal = get().getSubtotal()
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal
    return remaining > 0 ? remaining : 0
  },

  // Actions
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set(state => ({ isOpen: !state.isOpen })),

  addItem: (product, variant, quantity = 1) => set(state => {
    const existingIndex = state.items.findIndex(
      item => item.variantId === variant.id
    )

    if (existingIndex > -1) {
      const newItems = [...state.items]
      newItems[existingIndex] = {
        ...newItems[existingIndex],
        quantity: newItems[existingIndex].quantity + quantity,
      }
      return { items: newItems, isOpen: true }
    }

    return {
      items: [...state.items, {
        id: `line-${Date.now()}`,
        productId: product.id,
        variantId: variant.id,
        handle: product.handle,
        title: product.title,
        variantTitle: variant.title,
        price: variant.price.amount,
        image: product.images[0]?.url || '',
        quantity,
      }],
      isOpen: true,
    }
  }),

  removeItem: (lineId) => set(state => ({
    items: state.items.filter(item => item.id !== lineId),
  })),

  updateQuantity: (lineId, quantity) => set(state => {
    if (quantity <= 0) {
      return { items: state.items.filter(item => item.id !== lineId) }
    }
    return {
      items: state.items.map(item =>
        item.id === lineId ? { ...item, quantity } : item
      ),
    }
  }),

  clearCart: () => set({ items: [] }),
}))

export default useCartStore
