import { create } from 'zustand'

const useRestaurantStore = create((set) => ({
  restaurant: null,
  settings: null,

  setRestaurant: (restaurant) =>
    set({
      restaurant,
      settings: restaurant.settings,
    }),

  updateSettings: (settings) =>
    set((state) => ({
      settings: { ...state.settings, ...settings },
      restaurant: state.restaurant
        ? { ...state.restaurant, settings: { ...state.restaurant.settings, ...settings } }
        : null,
    })),

  clearRestaurant: () => set({ restaurant: null, settings: null }),
}))

export default useRestaurantStore
