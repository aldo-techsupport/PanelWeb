import { clone, mockMutation, mockResult } from './api'
import { databases as initialDatabases } from '~/mocks/databases'
import type { CreateDatabaseInput, Database } from '~/types'

const state = {
  databases: clone(initialDatabases),
}

/**
 * Databases service.
 * Flask mapping later: GET/POST /api/databases, DELETE /api/databases/:id,
 * POST /api/databases/:id/password, POST /api/databases/:id/backup
 */
export const databasesService = {
  list(): Promise<Database[]> {
    return mockResult(() => clone(state.databases))
  },

  create(input: CreateDatabaseInput): Promise<Database> {
    return mockMutation(() => {
      const db: Database = {
        id: `db-${Math.random().toString(36).slice(2, 8)}`,
        name: input.name,
        engine: input.engine,
        user: input.user,
        host: 'localhost',
        port: 3306,
        size: 0,
        status: 'online',
        createdAt: new Date().toISOString(),
      }
      state.databases.unshift(db)
      return clone(db)
    }, 1300)
  },

  remove(id: string): Promise<void> {
    return mockMutation(() => {
      state.databases = state.databases.filter(d => d.id !== id)
    }, 900)
  },

  changePassword(id: string, _password: string): Promise<void> {
    return mockMutation(() => {
      if (!state.databases.some(d => d.id === id)) throw new Error('Database not found')
    }, 700)
  },

  backup(id: string): Promise<{ size: number }> {
    return mockMutation(() => {
      const db = state.databases.find(d => d.id === id)
      if (!db) throw new Error('Database not found')
      return { size: db.size }
    }, 1600)
  },

  restore(id: string): Promise<void> {
    return mockMutation(() => {
      if (!state.databases.some(d => d.id === id)) throw new Error('Database not found')
    }, 1800)
  },
}
