import { clone, mockResult } from './api'
import { databases as initialDatabases, dbUsers as initialDbUsers } from '~/mocks/core'
import type { Database, DatabaseUser } from '~/types'

const state = {
  databases: clone(initialDatabases()),
  dbUsers: clone(initialDbUsers()),
}

/**
 * Database manager service.
 * Flask mapping later: GET/POST /api/databases, DELETE /api/databases/:id
 */
export const databaseManager = {
  list(): Promise<Database[]> {
    return mockResult(() => clone(state.databases))
  },

  getUsers(dbId: string): Promise<DatabaseUser[]> {
    // In real scenario, filter by database, for now return all
    return mockResult(() => clone(state.dbUsers))
  },

  backup(dbId: string): Promise<void> {
    return mockResult(() => null, 800)
  },

  restore(dbId: string): Promise<void> {
    return mockMutation(() => null, 1200)
  },

  deleteUser(userId: string): Promise<void> {
    return mockMutation(() => {
      const idx = state.dbUsers.findIndex(u => u.id === userId)
      if (idx !== -1) {
        state.dbUsers.splice(idx, 1)
      }
      return null
    }, 300)
  },
}
