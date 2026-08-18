import { clone, mockResult } from './api'
import { processes as initialProcesses } from '~/mocks/core'
import type { Process } from '~/types'

const state = {
  processes: clone(initialProcesses()),
}

/**
 * Process manager service.
 * Flask mapping later: GET /api/processes, DELETE /api/processes/:pid
 */
export const processManager = {
  list(): Promise<Process[]> {
    return mockResult(() => clone(state.processes))
  },

  kill(pid: number): Promise<void> {
    return mockResult(() => {
      const idx = state.processes.findIndex(p => p.pid === pid)
      if (idx !== -1) {
        state.processes.splice(idx, 1)
      }
      return null
    }, 400)
  },

  terminate(pid: number): Promise<void> {
    return mockResult(() => {
      const idx = state.processes.findIndex(p => p.pid === pid)
      if (idx !== -1) {
        state.processes.splice(idx, 1)
      }
      return null
    }, 600)
  },
}
