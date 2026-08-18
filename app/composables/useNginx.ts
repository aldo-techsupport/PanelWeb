import { ref } from 'vue'
import { nginxService } from '~/services/nginx'
import type { NginxStatus } from '~/types'

export function useNginx() {
  const status = ref<NginxStatus | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)
  const busy = ref(false)

  async function load() {
    loading.value = true
    error.value = null
    try {
      status.value = await nginxService.getStatus()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load Nginx status'
    }
    finally {
      loading.value = false
    }
  }

  async function wrap(action: () => Promise<unknown>): Promise<boolean> {
    busy.value = true
    try {
      await action()
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Nginx operation failed'
      return false
    }
    finally {
      busy.value = false
    }
  }

  const start = () => wrap(() => nginxService.start())
  const stop = () => wrap(() => nginxService.stop())
  const reload = () => wrap(() => nginxService.reload())

  async function saveConfig(config: string): Promise<{ ok: boolean; message: string } | null> {
    try {
      return await nginxService.saveConfig(config)
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to save configuration'
      return null
    }
  }

  async function toggleModule(name: string, enabled: boolean): Promise<boolean> {
    try {
      await nginxService.toggleModule(name, enabled)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to toggle module'
      return false
    }
  }

  if (import.meta.client) load()

  return { status, loading, error, reloadStatus: load, busy, start, stop, reload, saveConfig, toggleModule }
}
