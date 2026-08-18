import { ref, computed } from 'vue'
import { domainManager } from '~/services/domainManager'
import type { Domain } from '~/types'

export function useDomains() {
  const domains = ref<Domain[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  const filteredDomains = computed(() => domains.value)

  async function load() {
    loading.value = true
    error.value = null
    try {
      domains.value = await domainManager.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load domains'
    }
    finally {
      loading.value = false
    }
  }

  async function createDomain(input: any) {
    try {
      await domainManager.create(input)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create domain'
      return false
    }
  }

  async function deleteDomain(id: string) {
    try {
      await domainManager.delete(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete domain'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    domains,
    filteredDomains,
    loading,
    error,
    reload: load,
    createDomain,
    deleteDomain,
  }
}
