import { clone, mockMutation, mockResult } from './api'
import { backups as initialBackups } from '~/mocks/backups'
import type { Backup, BackupType } from '~/types'

const state = {
  backups: clone(initialBackups),
}

/**
 * Backup service.
 * Flask mapping later: GET/POST /api/backups, POST /api/backups/:id/{restore},
 * GET /api/backups/:id/download, DELETE /api/backups/:id
 */
export const backupsService = {
  list(): Promise<Backup[]> {
    return mockResult(() => clone(state.backups))
  },

  create(type: BackupType, target: string): Promise<Backup> {
    return mockMutation(() => {
      const backup: Backup = {
        id: `bk-${Math.random().toString(36).slice(2, 8)}`,
        name: type === 'full' ? 'Full server snapshot' : `${target} backup`,
        type,
        target,
        size: 0,
        createdAt: new Date().toISOString(),
        status: 'running',
      }
      state.backups.unshift(backup)
      return clone(backup)
    }, 600)
  },

  /** Called by the UI when the simulated progress finishes. */
  complete(id: string, size: number): Promise<Backup> {
    return mockResult(() => {
      const backup = state.backups.find(b => b.id === id)
      if (!backup) throw new Error('Backup not found')
      backup.status = 'completed'
      backup.size = size
      return clone(backup)
    }, 120)
  },

  restore(id: string): Promise<void> {
    return mockMutation(() => {
      if (!state.backups.some(b => b.id === id)) throw new Error('Backup not found')
    }, 1800)
  },

  remove(id: string): Promise<void> {
    return mockMutation(() => {
      state.backups = state.backups.filter(b => b.id !== id)
    }, 700)
  },
}
