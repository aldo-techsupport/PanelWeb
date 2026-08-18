import { ref } from 'vue'
import { databasesService } from '~/services/databases'
import type { CreateDatabaseInput, Database } from '~/types'

export function useDatabases() {
  const databases = ref<Database[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      databases.value = await databasesService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load databases'
    }
    finally {
      loading.value = false
    }
  }

  async function create(input: CreateDatabaseInput): Promise<Database | null> {
    try {
      const db = await databasesService.create(input)
      await load()
      return db
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create database'
      return null
    }
  }

  async function remove(id: string): Promise<boolean> {
    try {
      await databasesService.remove(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete database'
      return false
    }
  }

  if (import.meta.client) load()

  return { databases, loading, error, reload: load, create, remove }
}
