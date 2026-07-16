import { create } from 'zustand';

const useUIStore = create((set) => ({
  // Command palette
  commandPaletteOpen: false,
  toggleCommandPalette: () =>
    set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

  // Mobile nav
  mobileNavOpen: false,
  toggleMobileNav: () =>
    set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),

  // Modals
  activeModal: null,
  modalData: null,
  openModal: (modal, data = null) =>
    set({ activeModal: modal, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: null }),

  // Global search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  // View preferences
  viewMode: 'grid', // 'grid' | 'list'
  setViewMode: (mode) => set({ viewMode: mode }),

  // Notifications
  unreadCount: 0,
  setUnreadCount: (count) => set({ unreadCount: count }),
}));

export default useUIStore;
