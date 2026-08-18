import { clone, mockMutation, mockResult } from './api'
import { servicePorts as initialPorts } from '~/mocks/service-port'
import type {
  ServicePortConfig,
  ValidatePortRequest,
  ValidatePortResponse,
  UpdatePortRequest,
  UpdatePortResponse,
  RestartServiceRequest,
} from '~/types/service-port'

/**
 * Service Port Management Service.
 *
 * API CONTRACT (future backend):
 *   GET    /api/services/:service/port          -> getServicePort()
 *   PUT    /api/services/:service/port          -> updateServicePort()
 *   POST   /api/services/:service/port/validate -> validatePort()
 *   POST   /api/services/:service/restart       -> restartService()
 *
 * The frontend sends requests; the server agent executes privileged commands.
 */

const state = {
  services: clone(initialPorts),
}

export const servicePortService = {
  /** Get current port configuration for a service */
  getServicePort(serviceName: string): Promise<ServicePortConfig | null> {
    return mockResult(() => {
      const svc = state.services.find(s => s.serviceName === serviceName || s.id === serviceName)
      if (!svc) return null
      return clone(svc)
    })
  },

  /** List all detectable services */
  listServices(): Promise<ServicePortConfig[]> {
    return mockResult(() => clone(state.services))
  },

  /** Validate if a port is available */
  async validatePort(request: ValidatePortRequest): Promise<ValidatePortResponse> {
    return mockResult(async () => {
      const { port, excludeService } = request
      
      // Check if any other active service already uses this port
      const conflict = state.services.find(s => 
        s.currentListeningPort === port && 
        s.isActive && 
        s.id !== excludeService
      )

      if (conflict) {
        return {
          valid: false,
          conflictsWith: {
            serviceId: conflict.id,
            serviceName: conflict.serviceName,
            port: port,
          },
          alreadyInUse: true,
        }
      }

      return {
        valid: true,
        alreadyInUse: false,
      }
    }, 400)
  },

  /** Update service port with full workflow */
  async updateServicePort(
    serviceName: string,
    request: UpdatePortRequest,
  ): Promise<UpdatePortResponse | null> {
    return mockMutation(async () => {
      const service = state.services.find(s => s.serviceName === serviceName || s.id === serviceName)
      if (!service) return null

      const oldPort = service.currentListeningPort ?? service.defaultPort
      const newPort = request.port

      // Simulate delay for "backend work"
      await new Promise(resolve => setTimeout(resolve, 800))

      // Update the service config
      service.currentConfiguredPort = newPort
      service.currentListeningPort = newPort
      service.isDefaultPort = newPort === service.defaultPort

      return {
        success: true,
        message: `Port updated from ${oldPort} to ${newPort}`,
        oldPort,
        newPort,
        firewallUpdated: request.updateFirewall ?? false,
        serviceRestarted: request.restartService ?? false,
        verificationPassed: true,
        historyId: `hist-${Date.now()}`,
      }
    }, 1500)
  },

  /** Restart a service safely */
  async restartService(
    serviceName: string,
    request?: RestartServiceRequest,
  ): Promise<{ success: boolean; wasRestarted: boolean; nowListening: boolean }> {
    return mockMutation(async () => {
      await new Promise(resolve => setTimeout(resolve, 600))
      
      return {
        success: true,
        wasRestarted: true,
        nowListening: true,
      }
    }, 2000)
  },
}
