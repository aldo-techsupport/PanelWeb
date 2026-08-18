import { ref } from 'vue'
import { serviceManager } from '~/services/serviceManager'
import type { ServerService } from '~/types'

export function useServices() {
  const services = ref<ServerService[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const busyServiceId = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      services.value = await serviceManager.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load services'
    }
    finally {
      loading.value = false
    }
  }

  async function start(id: string): Promise<boolean> {
    busyServiceId.value = id
    try {
      await serviceManager.start(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to start service'
      return false
    }
    finally {
      busyServiceId.value = null
    }
  }

  async function stop(id: string): Promise<boolean> {
    busyServiceId.value = id
    try {
      await serviceManager.stop(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to stop service'
      return false
    }
    finally {
      busyServiceId.value = null
    }
  }

  async function restart(id: string): Promise<boolean> {
    busyServiceId.value = id
    try {
      await serviceManager.restart(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to restart service'
      return false
    }
    finally {
      busyServiceId.value = null
    }
  }

  async function setStartup(id: string, enabled: boolean): Promise<boolean> {
    try {
      await serviceManager.setStartup(id, enabled)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update startup'
      return false
    }
  }

  if (import.meta.client) load()

  return { services, loading, error, reload: load, busyServiceId, start, stop, restart, setStartup }
}
