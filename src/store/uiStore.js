import { create } from 'zustand'

const useUIStore = create((set) => ({
  // Age gate
  ageGateAccepted: localStorage.getItem('ageGateAccepted') === 'true',
  showAgeGate: localStorage.getItem('ageGateAccepted') !== 'true',
  
  acceptAgeGate: () => {
    localStorage.setItem('ageGateAccepted', 'true')
    set({ ageGateAccepted: true, showAgeGate: false })
  },
  
  declineAgeGate: () => {
    window.location.href = 'https://google.com'
  },

  // Search modal
  isSearchOpen: false,
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),

  // Mobile menu
  isMobileMenuOpen: false,
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  // Newsletter popup
  isNewsletterOpen: false,
  openNewsletter: () => set({ isNewsletterOpen: true }),
  closeNewsletter: () => set({ isNewsletterOpen: false }),

  // Quick add modal
  quickAddProduct: null,
  openQuickAdd: (product) => set({ quickAddProduct: product }),
  closeQuickAdd: () => set({ quickAddProduct: null }),
}))

export default useUIStore
