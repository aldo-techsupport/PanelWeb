import { clone, mockMutation, mockResult } from './api'
import { panelSettings as initialSettings, updateInfo as initialUpdates } from '~/mocks/modules'
import type { PanelSettings, UpdateInfo } from '~/types/modules'

/**
 * Panel Access Security service.
 *
 * API CONTRACT (future backend):
 *   GET  /api/panel/settings           -> getSettings()
 *   PUT  /api/panel/settings           -> updateSettings()
 *   POST /api/panel/regenerate-path    -> regenerateAccessPath()
 *   POST /api/panel/port/validate      -> validatePort()
 *   PUT  /api/panel/port               -> changePort()
 *
 * IMPORTANT: The panel port and access path are NEVER hardcoded in the UI.
 * Components always read them from panelSettings state obtained here.
 * All changes are API operations executed by the server agent.
 */

const state = {
  settings: clone(initialSettings),
  updates: clone(initialUpdates),
}

const SECURE_PATH_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789'

function generateSecurePath(length = 8): string {
  let path = ''
  for (let i = 0; i < length; i++) {
    path += SECURE_PATH_CHARS[Math.floor(Math.random() * SECURE_PATH_CHARS.length)]
  }
  return `/${path}`
}

const RESERVED_PORTS = [20, 21, 22, 25, 53, 80, 110, 143, 443, 465, 587, 993, 995, 3306, 5432, 6379, 27017]

export const panelSettingsService = {
  getSettings(): Promise<PanelSettings> {
    return mockResult(() => clone(state.settings))
  },

  updateSettings(patch: Partial<PanelSettings>): Promise<PanelSettings> {
    return mockMutation(() => {
      Object.assign(state.settings, patch)
      return clone(state.settings)
    }, 800)
  },

  /** Validate a candidate panel port (range + known conflicts). */
  validatePort(port: number): Promise<{ valid: boolean; reason?: string }> {
    return mockResult(() => {
      if (!Number.isInteger(port) || port < 1024 || port > 65535) {
        return { valid: false, reason: 'Port must be between 1024 and 65535' }
      }
      if (RESERVED_PORTS.includes(port)) {
        return { valid: false, reason: `Port ${port} is reserved for a common service` }
      }
      if (port === state.settings.panelPort) {
        return { valid: false, reason: 'This is the current panel port' }
      }
      return { valid: true }
    }, 350)
  },

  /**
   * Change the panel port. In production the server agent will:
   * 1. Update the panel service configuration
   * 2. Open the new port in the firewall BEFORE closing the old one
   * 3. Restart the panel service
   * 4. Verify the panel answers on the new port
   * 5. Only then remove the old firewall rule
   */
  changePort(newPort: number): Promise<PanelSettings> {
    return mockMutation(() => {
      state.settings.panelPort = newPort
      return clone(state.settings)
    }, 1800)
  },

  /** Generate a random secure port in the 10000-60000 range. */
  randomPort(): Promise<number> {
    return mockResult(() => {
      let port = 0
      do {
        port = 10000 + Math.floor(Math.random() * 50000)
      } while (RESERVED_PORTS.includes(port))
      return port
    }, 150)
  },

  /** Regenerate the secure access path (e.g. /wlasf20 -> /x8k2m9qz). */
  regenerateAccessPath(): Promise<PanelSettings> {
    return mockMutation(() => {
      state.settings.accessPath = generateSecurePath()
      return clone(state.settings)
    }, 900)
  },

  /** Set a custom access path. Must start with '/', alphanumeric only. */
  setAccessPath(path: string): Promise<{ valid: boolean; reason?: string; settings?: PanelSettings }> {
    return mockMutation(() => {
      const normalized = path.startsWith('/') ? path : `/${path}`
      if (!/^\/[a-zA-Z0-9_-]{4,32}$/.test(normalized)) {
        return { valid: false, reason: 'Path must be 4-32 characters: letters, numbers, dash, underscore' }
      }
      state.settings.accessPath = normalized
      return { valid: true, settings: clone(state.settings) }
    }, 900)
  },

  /** Build the full panel URL from settings — never hardcode in components. */
  buildPanelUrl(serverIp: string): string {
    const s = state.settings
    return `https://${serverIp}:${s.panelPort}${s.accessPath}`
  },

  /* Updates */
  getUpdateInfo(): Promise<UpdateInfo> {
    return mockResult(() => clone(state.updates))
  },

  applyUpdate(target: 'panel' | 'agent'): Promise<{ taskId: string }> {
    return mockMutation(() => {
      if (target === 'panel') state.updates.currentPanelVersion = state.updates.latestPanelVersion
      else state.updates.currentAgentVersion = state.updates.latestAgentVersion
      state.updates.updateAvailable = false
      return { taskId: `task-update-${Date.now()}` }
    }, 2000)
  },
}
