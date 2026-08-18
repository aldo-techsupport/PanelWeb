import { ref, computed } from 'vue'
import { websitesService } from '~/services/websites'
import type { Website, CreateWebsiteInput } from '~/types'

export function useWebsites() {
  const websites = ref<Website[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const searchQuery = ref('')

  const filteredWebsites = computed(() => {
    if (!searchQuery.value) return websites.value
    const q = searchQuery.value.toLowerCase()
    return websites.value.filter(w => 
      w.domain.toLowerCase().includes(q)
      || w.rootPath.toLowerCase().includes(q)
    )
  })

  async function load() {
    loading.value = true
    error.value = null
    try {
      websites.value = await websitesService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load websites'
    }
    finally {
      loading.value = false
    }
  }

  async function create(input: CreateWebsiteInput) {
    try {
      await websitesService.create(input)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create website'
      return false
    }
  }

  async function remove(id: string) {
    try {
      await websitesService.remove(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete website'
      return false
    }
  }

  async function restart(id: string) {
    try {
      await websitesService.restart(id)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to restart website'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    websites,
    filteredWebsites,
    loading,
    error,
    searchQuery,
    reload: load,
    create,
    remove,
    restart,
  }
}
