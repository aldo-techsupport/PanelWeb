import { clone, mockMutation, mockResult } from './api'
import { tasks as initialTasks } from '~/mocks/core'
import type { Task, TaskStatus } from '~/types'

const state = {
  tasks: clone(initialTasks()),
}

/**
 * Task manager service.
 * Flask mapping later: GET/POST /api/tasks, DELETE /api/tasks/:id, PATCH /api/tasks/:id/status
 */
export const taskManager = {
  list(): Promise<Task[]> {
    return mockResult(() => clone(state.tasks))
  },

  cancel(id: string): Promise<void> {
    return mockMutation(() => {
      const task = state.tasks.find(t => t.id === id)
      if (task) {
        task.status = 'cancelled'
        task.logs.push('Task cancelled by user')
      }
      return null
    }, 300)
  },

  retry(id: string): Promise<void> {
    return mockMutation(() => {
      const task = state.tasks.find(t => t.id === id)
      if (task && task.status === 'failed') {
        task.status = 'queued'
        task.progress = 0
        task.error = undefined
        task.startedAt = new Date().toISOString()
      }
      return null
    }, 300)
  },
}
