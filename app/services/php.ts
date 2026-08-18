import { clone, mockMutation, mockResult } from './api'
import { phpVersions as initialVersions } from '~/mocks/php'
import type { PhpVersion } from '~/types'

const state = {
  versions: clone(initialVersions),
}

/**
 * PHP manager service.
 * Flask mapping later: GET /api/php, POST /api/php/:version/install,
 * POST /api/php/:version/{start,stop,restart}, PATCH /api/php/:version/settings
 */
export const phpService = {
  list(): Promise<PhpVersion[]> {
    return mockResult(() => clone(state.versions))
  },

  install(version: string): Promise<PhpVersion> {
    return mockMutation(() => {
      const php = state.versions.find(v => v.version === version)
      if (!php) throw new Error('PHP version not found')
      php.status = 'running'
      if (php.extensions.length === 0) {
        php.extensions = [
          { name: 'mysqli', enabled: true },
          { name: 'pdo_mysql', enabled: true },
          { name: 'curl', enabled: true },
          { name: 'gd', enabled: true },
          { name: 'mbstring', enabled: true },
          { name: 'opcache', enabled: true },
        ]
      }
      return clone(php)
    }, 350)
  },

  start(version: string): Promise<PhpVersion> {
    return mockMutation(() => {
      const php = state.versions.find(v => v.version === version)
      if (!php) throw new Error('PHP version not found')
      php.status = 'running'
      return clone(php)
    }, 900)
  },

  stop(version: string): Promise<PhpVersion> {
    return mockMutation(() => {
      const php = state.versions.find(v => v.version === version)
      if (!php) throw new Error('PHP version not found')
      php.status = 'stopped'
      return clone(php)
    }, 700)
  },

  toggleExtension(version: string, extension: string, enabled: boolean): Promise<PhpVersion> {
    return mockMutation(() => {
      const php = state.versions.find(v => v.version === version)
      if (!php) throw new Error('PHP version not found')
      const ext = php.extensions.find(e => e.name === extension)
      if (ext) ext.enabled = enabled
      else php.extensions.push({ name: extension, enabled })
      return clone(php)
    }, 600)
  },

  updateSettings(version: string, settings: Record<string, string>): Promise<PhpVersion> {
    return mockMutation(() => {
      const php = state.versions.find(v => v.version === version)
      if (!php) throw new Error('PHP version not found')
      php.settings = { ...settings }
      return clone(php)
    }, 800)
  },
}
