import { clone, mockMutation, mockResult } from './api'
import { nginxAccessLog, nginxErrorLog, nginxMainConfig, nginxStatus as initialStatus, nginxVirtualHosts } from '~/mocks/nginx'
import type { NginxStatus } from '~/types'

const state = {
  status: clone(initialStatus),
  config: nginxMainConfig,
}

/**
 * Nginx manager service.
 * Flask mapping later: GET /api/nginx, POST /api/nginx/{start,stop,reload},
 * GET/PUT /api/nginx/config, GET /api/nginx/vhosts, GET /api/nginx/logs
 */
export const nginxService = {
  getStatus(): Promise<NginxStatus> {
    return mockResult(() => clone(state.status))
  },

  start(): Promise<NginxStatus> {
    return mockMutation(() => {
      state.status.status = 'running'
      return clone(state.status)
    }, 1000)
  },

  stop(): Promise<NginxStatus> {
    return mockMutation(() => {
      state.status.status = 'stopped'
      state.status.connections = { active: 0, reading: 0, writing: 0, waiting: 0 }
      state.status.requestsPerSecond = 0
      return clone(state.status)
    }, 700)
  },

  reload(): Promise<NginxStatus> {
    return mockMutation(() => {
      state.status.status = 'running'
      state.status.requestsPerSecond = 128 + Math.floor(Math.random() * 40)
      return clone(state.status)
    }, 1300)
  },

  getConfig(): Promise<string> {
    return mockResult(() => state.config, 200)
  },

  saveConfig(config: string): Promise<{ ok: boolean; message: string }> {
    return mockMutation(() => {
      // Simulate `nginx -t` validation: require balanced braces as a heuristic.
      const opens = (config.match(/{/g) ?? []).length
      const closes = (config.match(/}/g) ?? []).length
      if (opens !== closes) {
        return { ok: false, message: 'nginx: configuration test failed — unexpected end of file, expecting "}"' }
      }
      state.config = config
      return { ok: true, message: 'nginx: configuration file tested successfully' }
    }, 1200)
  },

  getVirtualHosts(): Promise<typeof nginxVirtualHosts> {
    return mockResult(() => clone(nginxVirtualHosts))
  },

  getLogs(kind: 'access' | 'error'): Promise<string[]> {
    return mockResult(() => [...(kind === 'access' ? nginxAccessLog : nginxErrorLog)], 200)
  },

  toggleModule(name: string, enabled: boolean): Promise<NginxStatus> {
    return mockMutation(() => {
      const module = state.status.modules.find(m => m.name === name)
      if (module) module.enabled = enabled
      return clone(state.status)
    }, 900)
  },
}
