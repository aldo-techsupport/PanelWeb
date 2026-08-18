import { ref } from 'vue'
import { phpService } from '~/services/php'
import type { PhpVersion } from '~/types'

export function usePhp() {
  const versions = ref<PhpVersion[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const busyVersion = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      versions.value = await phpService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load PHP versions'
    }
    finally {
      loading.value = false
    }
  }

  async function wrap(version: string, action: () => Promise<unknown>): Promise<boolean> {
    busyVersion.value = version
    try {
      await action()
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'PHP operation failed'
      return false
    }
    finally {
      busyVersion.value = null
    }
  }

  const install = (v: string) => wrap(v, () => phpService.install(v))
  const start = (v: string) => wrap(v, () => phpService.start(v))
  const stop = (v: string) => wrap(v, () => phpService.stop(v))

  async function toggleExtension(version: string, extension: string, enabled: boolean): Promise<boolean> {
    try {
      await phpService.toggleExtension(version, extension, enabled)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to toggle extension'
      return false
    }
  }

  async function updateSettings(version: string, settings: Record<string, string>): Promise<boolean> {
    try {
      await phpService.updateSettings(version, settings)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to save settings'
      return false
    }
  }

  if (import.meta.client) load()

  return { versions, loading, error, reload: load, busyVersion, install, start, stop, toggleExtension, updateSettings }
}
