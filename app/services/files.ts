import { clone, mockMutation, mockResult } from './api'
import { filesystem } from '~/mocks/files'
import type { FileEntry } from '~/types'

/** In-memory mutable copy of the mock filesystem. */
const root: FileEntry = clone(filesystem)

function resolveParent(segments: string[]): { parent: FileEntry; index: number } | null {
  let node = root
  for (let i = 0; i < segments.length - 1; i++) {
    const next = node.children?.find(c => c.name === segments[i] && c.type === 'directory')
    if (!next) return null
    node = next
  }
  const index = node.children?.findIndex(c => c.name === segments[segments.length - 1]) ?? -1
  if (index === -1) return null
  return { parent: node, index }
}

function listAt(segments: string[]): FileEntry[] {
  let node = root
  for (const segment of segments) {
    const next = node.children?.find(c => c.name === segment && c.type === 'directory')
    if (!next) return []
    node = next
  }
  return clone(node.children ?? [])
}

/**
 * File manager service.
 * Flask mapping later: GET /api/files?path=, POST /api/files/folder,
 * POST /api/files/rename, DELETE /api/files, POST /api/files/upload
 */
export const filesService = {
  list(segments: string[]): Promise<FileEntry[]> {
    return mockResult(() => listAt(segments), 200)
  },

  createFolder(segments: string[], name: string): Promise<FileEntry[]> {
    return mockMutation(() => {
      let node = root
      for (const segment of segments) {
        const next = node.children?.find(c => c.name === segment && c.type === 'directory')
        if (!next) throw new Error('Directory not found')
        node = next
      }
      if (node.children?.some(c => c.name === name)) throw new Error(`"${name}" already exists`)
      node.children = node.children ?? []
      node.children.push({
        id: `fs-${Math.random().toString(36).slice(2, 8)}`,
        name,
        type: 'directory',
        size: 0,
        modified: new Date().toISOString(),
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: [],
      })
      return clone(node.children)
    }, 450)
  },

  createFile(segments: string[], name: string): Promise<FileEntry[]> {
    return mockMutation(() => {
      let node = root
      for (const segment of segments) {
        const next = node.children?.find(c => c.name === segment && c.type === 'directory')
        if (!next) throw new Error('Directory not found')
        node = next
      }
      if (node.children?.some(c => c.name === name)) throw new Error(`"${name}" already exists`)
      node.children = node.children ?? []
      node.children.push({
        id: `fs-${Math.random().toString(36).slice(2, 8)}`,
        name,
        type: 'file',
        size: 0,
        modified: new Date().toISOString(),
        permissions: '-rw-r--r--',
        owner: 'www',
      })
      return clone(node.children)
    }, 400)
  },

  rename(segments: string[], oldName: string, newName: string): Promise<FileEntry[]> {
    return mockMutation(() => {
      const resolved = resolveParent([...segments, oldName])
      if (!resolved) throw new Error('Entry not found')
      if (resolved.parent.children?.some(c => c.name === newName)) throw new Error(`"${newName}" already exists`)
      const entry = resolved.parent.children![resolved.index]
      entry.name = newName
      entry.modified = new Date().toISOString()
      return clone(resolved.parent.children!)
    }, 450)
  },

  remove(segments: string[], name: string): Promise<FileEntry[]> {
    return mockMutation(() => {
      const resolved = resolveParent([...segments, name])
      if (!resolved) throw new Error('Entry not found')
      resolved.parent.children!.splice(resolved.index, 1)
      return clone(resolved.parent.children!)
    }, 600)
  },

  setPermissions(segments: string[], name: string, permissions: string): Promise<FileEntry[]> {
    return mockMutation(() => {
      const resolved = resolveParent([...segments, name])
      if (!resolved) throw new Error('Entry not found')
      resolved.parent.children![resolved.index].permissions = permissions
      return clone(resolved.parent.children!)
    }, 400)
  },
}
