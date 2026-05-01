import { create } from "zustand";

// Persist cart to localStorage under this key
const CART_STORAGE_KEY = "bluum_cart";

// Load saved items (if any)
const loadSavedItems = () => {
  try {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // Support older formats where the whole state or an object was saved
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.items)) return parsed.items;
    return [];
  } catch (err) {
    console.error("Failed to load saved cart:", err);
    return [];
  }
};

const FREE_SHIPPING_THRESHOLD = 150;

const buildPricingKey = ({ variantId, price, compareAtPrice, bundleLabel }) =>
  [variantId, price || "", compareAtPrice || "", bundleLabel || ""].join("|");

const useCartStore = create((set, get) => ({
  items: loadSavedItems(),
  isOpen: false,

  // Computed
  get totalItems() {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal: () => {
    return get().items.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity,
      0,
    );
  },

  getFreeShippingProgress: () => {
    const subtotal = get().getSubtotal();
    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 100;
    return (subtotal / FREE_SHIPPING_THRESHOLD) * 100;
  },

  getFreeShippingRemaining: () => {
    const subtotal = get().getSubtotal();
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    return remaining > 0 ? remaining : 0;
  },

  // Actions
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  addItem: (product, variant, quantity = 1, options = {}) =>
    set((state) => {
      const price = options.unitPrice ?? variant.price.amount;
      const compareAtPrice =
        options.compareAtPrice ?? variant.compareAtPrice?.amount ?? "";
      const bundleLabel = options.bundleLabel ?? "";
      const pricingKey =
        options.pricingKey ??
        buildPricingKey({
          variantId: variant.id,
          price,
          compareAtPrice,
          bundleLabel,
        });

      const existingIndex = state.items.findIndex(
        (item) =>
          item.variantId === variant.id && item.pricingKey === pricingKey,
      );

      if (existingIndex > -1) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
        };
        return { items: newItems, isOpen: true };
      }

      return {
        items: [
          ...state.items,
          {
            id: `line-${Date.now()}`,
            productId: product.id,
            variantId: variant.id,
            handle: product.handle,
            title: product.title,
            variantTitle: variant.title,
            price,
            compareAtPrice,
            pricingKey,
            bundleLabel,
            bundleSavings: options.bundleSavings ?? "",
            image: product.images[0]?.url || "",
            quantity,
          },
        ],
        isOpen: true,
      };
    }),

  removeItem: (lineId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== lineId),
    })),

  updateQuantity: (lineId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((item) => item.id !== lineId) };
      }
      return {
        items: state.items.map((item) =>
          item.id === lineId ? { ...item, quantity } : item,
        ),
      };
    }),

  clearCart: () => set({ items: [] }),
}));

// Subscribe to changes in `items` and persist them to localStorage
// Subscribe with correct (selector, listener) order - persist only the items array
useCartStore.subscribe(
  (state) => state.items,
  (items) => {
    try {
      if (typeof window === "undefined") return;
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error("Failed to save cart:", err);
    }
  },
);

export default useCartStore;
