import { clone, mockMutation, mockResult } from './api'

/**
 * Runtime services for Node.js, Python, Apache that are shared with nginx.ts/php.ts patterns.
 */

export interface RuntimeVersion {
  id: string
  name: 'nodejs' | 'python' | 'apache'
  version: string
  installed: boolean
  active: boolean
  configPath: string
  port?: number
}

const state = {
  nodeVersions: [] as RuntimeVersion[],
  pythonVersions: [] as RuntimeVersion[],
  apacheStatus: null as object | null,
}

export const nodeService = {
  getVersions(): Promise<RuntimeVersion[]> {
    return mockResult(() => clone(state.nodeVersions))
  },
  install(version: string): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 1500))
    }, 2000)
  },
  uninstall(id: string): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 800))
    }, 1000)
  },
  restart(): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 1200))
    }, 1400)
  },
}

export const pythonService = {
  getVersions(): Promise<RuntimeVersion[]> {
    return mockResult(() => clone(state.pythonVersions))
  },
  install(version: string): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 1500))
    }, 2000)
  },
  uninstall(id: string): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 800))
    }, 1000)
  },
  activateVirtualEnv(venvName: string): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 1000))
    }, 1200)
  },
}

export const apacheService = {
  getStatus(): Promise<{ status: string; version: string }> {
    return mockResult(() => ({ status: 'running', version: '2.4.54' }))
  },
  restart(): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 1400))
    }, 1600)
  },
  reload(): Promise<void> {
    return mockMutation(async () => {
      await new Promise(r => setTimeout(r, 800))
    }, 1000)
  },
}
