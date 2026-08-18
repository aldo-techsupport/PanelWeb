import { ref, computed } from 'vue'
import { databaseManager } from '~/services/databaseManager'
import type { Database, DatabaseUser } from '~/types'

export function useDatabaseDetail(id: string) {
  const db = ref<Database | null>(null)
  const users = ref<DatabaseUser[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const dbs = await databaseManager.list()
      db.value = dbs.find(d => d.id === id) ?? null
      users.value = await databaseManager.getUsers(id)
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load database'
    }
    finally {
      loading.value = false
    }
  }

  async function backup() {
    try {
      await databaseManager.backup(id)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to backup database'
      return false
    }
  }

  async function restore() {
    try {
      await databaseManager.restore(id)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to restore database'
      return false
    }
  }

  async function deleteUser(userId: string) {
    try {
      await databaseManager.deleteUser(userId)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete user'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    db,
    users,
    loading,
    error,
    reload: load,
    backup,
    restore,
    deleteUser,
  }
}
