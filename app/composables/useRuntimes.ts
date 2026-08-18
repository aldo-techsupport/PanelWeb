import { ref } from 'vue'
import { nodeService, pythonService, apacheService } from '~/services/runtimes'
import type { RuntimeVersion } from '~/services/runtimes'

export function useNode() {
  const versions = ref<RuntimeVersion[]>([])
  const loading = ref(true)
  async function load() {
    loading.value = true
    versions.value = await nodeService.getVersions()
    loading.value = false
  }
  if (import.meta.client) load()
  return { versions, loading, reload: load }
}

export function usePython() {
  const versions = ref<RuntimeVersion[]>([])
  const loading = ref(true)
  async function load() {
    loading.value = true
    versions.value = await pythonService.getVersions()
    loading.value = false
  }
  if (import.meta.client) load()
  return { versions, loading, reload: load }
}

export function useApache() {
  const status = ref<{ status: string; version: string } | null>(null)
  const loading = ref(true)
  async function load() {
    loading.value = true
    status.value = await apacheService.getStatus()
    loading.value = false
  }
  if (import.meta.client) load()
  return { status, loading, reload: load }
}
