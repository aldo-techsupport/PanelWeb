import { ref } from 'vue'
import { appsService } from '~/services/apps'
import type { StoreApp } from '~/types'

export function useApps() {
  const apps = ref<StoreApp[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const busyAppId = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      apps.value = await appsService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load applications'
    }
    finally {
      loading.value = false
    }
  }

  async function install(id: string): Promise<boolean> {
    busyAppId.value = id
    try {
      await appsService.install(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Install failed'
      return false
    }
    finally {
      busyAppId.value = null
    }
  }

  async function update(id: string): Promise<boolean> {
    busyAppId.value = id
    try {
      await appsService.update(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Update failed'
      return false
    }
    finally {
      busyAppId.value = null
    }
  }

  async function uninstall(id: string): Promise<boolean> {
    busyAppId.value = id
    try {
      await appsService.uninstall(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Uninstall failed'
      return false
    }
    finally {
      busyAppId.value = null
    }
  }

  if (import.meta.client) load()

  return { apps, loading, error, reload: load, busyAppId, install, update, uninstall }
}
