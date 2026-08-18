import { ref, computed } from 'vue'
import { processManager } from '~/services/processManager'
import type { Process } from '~/types'

export function useProcesses() {
  const processes = ref<Process[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const sortField = ref<'pid' | 'cpu' | 'memory'>('cpu')
  const sortDirection = ref<'asc' | 'desc'>('desc')

  const filteredProcesses = computed(() => {
    let result = processes.value

    // Search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(query)
        || p.user.toLowerCase().includes(query)
        || p.command.toLowerCase().includes(query)
      )
    }

    // Sort
    result = [...result].sort((a, b) => {
      const aVal = a[sortField.value]
      const bVal = b[sortField.value]
      const cmp = typeof aVal === 'number' && typeof bVal === 'number'
        ? aVal - bVal
        : String(aVal).localeCompare(String(bVal))
      return sortDirection.value === 'asc' ? cmp : -cmp
    })

    return result
  })

  async function load() {
    loading.value = true
    error.value = null
    try {
      processes.value = await processManager.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load processes'
    }
    finally {
      loading.value = false
    }
  }

  async function kill(pid: number) {
    try {
      await processManager.kill(pid)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to kill process'
      return false
    }
  }

  async function terminate(pid: number) {
    try {
      await processManager.terminate(pid)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to terminate process'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    processes,
    filteredProcesses,
    loading,
    error,
    searchQuery,
    sortField,
    sortDirection,
    reload: load,
    kill,
    terminate,
  }
}
