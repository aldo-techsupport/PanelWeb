import { ref } from 'vue'
import { logManager } from '~/services/logManager'
import type { LogEntry, LogCategory, LogLevel } from '~/types'

export function useLogs() {
  const logs = ref<LogEntry[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const selectedCategory = ref<LogCategory | 'all'>('all')
  const selectedLevel = ref<LogLevel | 'all'>('all')

  async function load(category?: LogCategory, level?: LogLevel) {
    loading.value = true
    error.value = null
    try {
      logs.value = await logManager.list({ category, level })
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load logs'
    }
    finally {
      loading.value = false
    }
  }

  async function clear() {
    try {
      await logManager.clear(selectedCategory.value !== 'all' ? selectedCategory.value : undefined)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to clear logs'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    logs,
    loading,
    error,
    selectedCategory,
    selectedLevel,
    reload: load,
    clear,
  }
}
