import { create } from 'zustand'

const useUiStore = create((set) => ({
  sidebarOpen: true,
  theme: 'dark',
  activeModal: null,
  modalData: null,
  toast: null,

  toggleSidebar: () =>
    set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  setTheme: (theme) => set({ theme }),

  openModal: (modal, data = null) =>
    set({ activeModal: modal, modalData: data }),

  closeModal: () => set({ activeModal: null, modalData: null }),

  showToast: (message, type = 'info', duration = 3000) => {
    set({ toast: { message, type, id: Date.now() } })
    if (duration > 0) {
      setTimeout(() => {
        set({ toast: null })
      }, duration)
    }
  },

  clearToast: () => set({ toast: null }),
}))

export default useUiStore
