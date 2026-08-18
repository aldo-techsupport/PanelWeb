import { clone, mockMutation, mockResult } from './api'
import { apiCredentials as initialCredentials, panelUsers as initialUsers } from '~/mocks/settings'
import type { ApiCredential, PanelUser } from '~/types'

const state = {
  users: clone(initialUsers),
  credentials: clone(initialCredentials),
}

/**
 * Panel settings, users and API credentials service.
 * Flask mapping later: GET/PATCH /api/settings, GET/POST /api/users,
 * GET/POST /api/api-keys
 */
export const settingsService = {
  listUsers(): Promise<PanelUser[]> {
    return mockResult(() => clone(state.users))
  },

  inviteUser(name: string, email: string, role: PanelUser['role']): Promise<PanelUser> {
    return mockMutation(() => {
      const user: PanelUser = {
        id: `user-${Math.random().toString(36).slice(2, 8)}`,
        name,
        email,
        role,
        lastLogin: '—',
      }
      state.users.push(user)
      return clone(user)
    }, 800)
  },

  removeUser(id: string): Promise<void> {
    return mockMutation(() => {
      state.users = state.users.filter(u => u.id !== id)
    }, 600)
  },

  listApiKeys(): Promise<ApiCredential[]> {
    return mockResult(() => clone(state.credentials))
  },

  /**
   * Returns only a masked preview — full keys are never persisted in the
   * frontend (security UX requirement).
   */
  createApiKey(label: string): Promise<ApiCredential> {
    return mockMutation(() => {
      const credential: ApiCredential = {
        id: `key-${Math.random().toString(36).slice(2, 8)}`,
        label,
        prefix: `mp_live_${Math.random().toString(36).slice(2, 6)}…`,
        createdAt: new Date().toISOString(),
        lastUsed: null,
      }
      state.credentials.unshift(credential)
      return clone(credential)
    }, 900)
  },

  revokeApiKey(id: string): Promise<void> {
    return mockMutation(() => {
      state.credentials = state.credentials.filter(c => c.id !== id)
    }, 600)
  },

  checkUpdates(): Promise<{ upToDate: boolean; current: string; latest: string }> {
    return mockMutation(() => ({ upToDate: true, current: '0.9.2', latest: '0.9.2' }), 1600)
  },
}
