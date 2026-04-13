import { create } from 'zustand'

const useAuthStore = create((set) => ({
  customer: null,
  accessToken: localStorage.getItem('customerAccessToken') || null,
  isAuthenticated: !!localStorage.getItem('customerAccessToken'),

  login: (customer, token) => {
    localStorage.setItem('customerAccessToken', token)
    set({ customer, accessToken: token, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem('customerAccessToken')
    set({ customer: null, accessToken: null, isAuthenticated: false })
  },

  setCustomer: (customer) => set({ customer }),
}))

export default useAuthStore
