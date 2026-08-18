import { ref } from 'vue'
import { filesService } from '~/services/files'
import type { FileEntry } from '~/types'

/**
 * File manager state: current path segments + directory listing.
 */
export function useFiles() {
  const segments = ref<string[]>(['www'])
  const entries = ref<FileEntry[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      entries.value = await filesService.list(segments.value)
      entries.value.sort((a, b) => {
        if (a.type !== b.type) return a.type === 'directory' ? -1 : 1
        return a.name.localeCompare(b.name)
      })
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to list files'
    }
    finally {
      loading.value = false
    }
  }

  function openDirectory(name: string) {
    segments.value = [...segments.value, name]
    load()
  }

  function goTo(index: number) {
    segments.value = segments.value.slice(0, index + 1)
    load()
  }

  async function createFolder(name: string): Promise<boolean> {
    try {
      await filesService.createFolder(segments.value, name)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create folder'
      return false
    }
  }

  async function createFile(name: string): Promise<boolean> {
    try {
      await filesService.createFile(segments.value, name)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create file'
      return false
    }
  }

  async function rename(oldName: string, newName: string): Promise<boolean> {
    try {
      await filesService.rename(segments.value, oldName, newName)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to rename'
      return false
    }
  }

  async function remove(name: string): Promise<boolean> {
    try {
      await filesService.remove(segments.value, name)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete'
      return false
    }
  }

  async function setPermissions(name: string, permissions: string): Promise<boolean> {
    try {
      await filesService.setPermissions(segments.value, name, permissions)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to change permissions'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    segments,
    entries,
    loading,
    error,
    reload: load,
    openDirectory,
    goTo,
    createFolder,
    createFile,
    rename,
    remove,
    setPermissions,
  }
}
