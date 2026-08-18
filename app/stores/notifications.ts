import { defineStore } from 'pinia'
import { notifications as seed } from '~/mocks/settings'
import type { NotificationItem } from '~/types'

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    items: [...seed] as NotificationItem[],
  }),
  getters: {
    unreadCount: state => state.items.filter(n => !n.read).length,
  },
  actions: {
    markRead(id: string) {
      const item = this.items.find(n => n.id === id)
      if (item) item.read = true
    },
    markAllRead() {
      this.items.forEach(n => (n.read = true))
    },
    clearAll() {
      this.items = []
    },
    push(item: Omit<NotificationItem, 'id' | 'read' | 'time'>) {
      this.items.unshift({
        ...item,
        id: `ntf-${Math.random().toString(36).slice(2, 8)}`,
        time: new Date().toISOString(),
        read: false,
      })
    },
  },
})
