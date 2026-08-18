import { clone, mockMutation, mockResult } from './api'
import { apps as initialApps } from '~/mocks/apps'
import type { StoreApp } from '~/types'

const state = {
  apps: clone(initialApps),
}

/**
 * App Store service.
 * Flask mapping later: GET /api/apps, POST /api/apps/:id/install,
 * POST /api/apps/:id/update, POST /api/apps/:id/uninstall
 */
export const appsService = {
  list(): Promise<StoreApp[]> {
    return mockResult(() => clone(state.apps))
  },

  install(id: string): Promise<StoreApp> {
    return mockMutation(() => {
      const app = state.apps.find(a => a.id === id)
      if (!app) throw new Error('Application not found')
      app.installed = true
      app.installedVersion = app.version
      app.updateAvailable = false
      app.running = true
      return clone(app)
    }, 400)
  },

  update(id: string): Promise<StoreApp> {
    return mockMutation(() => {
      const app = state.apps.find(a => a.id === id)
      if (!app) throw new Error('Application not found')
      app.installedVersion = app.version
      app.updateAvailable = false
      return clone(app)
    }, 400)
  },

  uninstall(id: string): Promise<StoreApp> {
    return mockMutation(() => {
      const app = state.apps.find(a => a.id === id)
      if (!app) throw new Error('Application not found')
      app.installed = false
      app.installedVersion = undefined
      app.running = false
      app.updateAvailable = false
      return clone(app)
    }, 900)
  },
}
