import { clone, mockMutation, mockResult } from './api'
import { services as initialServices } from '~/mocks/services'
import type { ServerService } from '~/types'

const state = {
  services: clone(initialServices),
}

/**
 * Server services (daemons) manager.
 * Flask mapping later: GET /api/services, POST /api/services/:id/{start,stop,restart},
 * PATCH /api/services/:id/startup
 */
export const serviceManager = {
  list(): Promise<ServerService[]> {
    return mockResult(() => clone(state.services))
  },

  start(id: string): Promise<ServerService> {
    return mockMutation(() => {
      const service = state.services.find(s => s.id === id)
      if (!service) throw new Error('Service not found')
      service.status = 'running'
      service.uptime = 1
      service.memory = service.memory || 24 * 1024 ** 2
      return clone(service)
    }, 1100)
  },

  stop(id: string): Promise<ServerService> {
    return mockMutation(() => {
      const service = state.services.find(s => s.id === id)
      if (!service) throw new Error('Service not found')
      service.status = 'stopped'
      service.uptime = 0
      service.memory = 0
      return clone(service)
    }, 800)
  },

  async restart(id: string): Promise<ServerService> {
    const service = state.services.find(s => s.id === id)
    if (!service) throw new Error('Service not found')
    service.status = 'restarting'
    return mockMutation(() => {
      const target = state.services.find(s => s.id === id)!
      target.status = 'running'
      target.uptime = 1
      target.memory = target.memory || 24 * 1024 ** 2
      return clone(target)
    }, 1500)
  },

  setStartup(id: string, enabled: boolean): Promise<ServerService> {
    return mockMutation(() => {
      const service = state.services.find(s => s.id === id)
      if (!service) throw new Error('Service not found')
      service.startup = enabled
      return clone(service)
    }, 400)
  },
}
