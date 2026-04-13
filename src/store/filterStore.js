import { create } from 'zustand'

const useFilterStore = create((set) => ({
  inStockOnly: false,
  priceRange: [0, 200],
  sortBy: 'alphabetical-asc', // 'alphabetical-asc', 'alphabetical-desc', 'price-asc', 'price-desc', 'featured'

  setInStockOnly: (val) => set({ inStockOnly: val }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSortBy: (sort) => set({ sortBy: sort }),
  resetFilters: () => set({ inStockOnly: false, priceRange: [0, 200], sortBy: 'alphabetical-asc' }),
}))

export default useFilterStore
