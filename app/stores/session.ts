import { defineStore } from 'pinia'
import { currentUser } from '~/mocks/settings'
import type { PanelUser } from '~/types'

export const useSessionStore = defineStore('session', {
  state: () => ({
    user: { ...currentUser } as PanelUser,
  }),
})
