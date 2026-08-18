import { defineStore } from 'pinia'

const STORAGE_KEY = 'mypanel.sidebar.collapsed'

export const useSidebarStore = defineStore('sidebar', {
  state: () => ({
    collapsed: false,
    mobileOpen: false,
  }),
  actions: {
    hydrate() {
      if (import.meta.client) {
        this.collapsed = localStorage.getItem(STORAGE_KEY) === '1'
      }
    },
    toggleCollapsed() {
      this.collapsed = !this.collapsed
      if (import.meta.client) {
        localStorage.setItem(STORAGE_KEY, this.collapsed ? '1' : '0')
      }
    },
    setMobileOpen(open: boolean) {
      this.mobileOpen = open
    },
  },
})
