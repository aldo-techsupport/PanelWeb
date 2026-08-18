import { ref } from 'vue'
import { backupsService } from '~/services/backups'
import type { Backup, BackupType } from '~/types'

export function useBackups() {
  const backups = ref<Backup[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      backups.value = await backupsService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load backups'
    }
    finally {
      loading.value = false
    }
  }

  async function create(type: BackupType, target: string): Promise<Backup | null> {
    try {
      const backup = await backupsService.create(type, target)
      await load()
      return backup
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create backup'
      return null
    }
  }

  async function restore(id: string): Promise<boolean> {
    try {
      await backupsService.restore(id)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to restore backup'
      return false
    }
  }

  async function remove(id: string): Promise<boolean> {
    try {
      await backupsService.remove(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete backup'
      return false
    }
  }

  if (import.meta.client) load()

  return { backups, loading, error, reload: load, create, restore, remove }
}
