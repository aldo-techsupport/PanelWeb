import { mockResult } from './api'
import { logEntries as initialLogs, databases as initialDatabases } from '~/mocks/core'
import type { LogEntry } from '~/types'

/**
 * Log manager service (mock data only).
 * Flask mapping later: GET /api/logs?category=X&level=Y
 */
export const logManager = {
  list(options?: { category?: string; level?: string }): Promise<LogEntry[]> {
    let logs = initialLogs()
    if (options?.category) {
      logs = logs.filter(l => l.category === options.category)
    }
    if (options?.level) {
      logs = logs.filter(l => l.level === options.level)
    }
    // Sort by timestamp desc
    return mockResult(() => logs.sort((a, b) => b.timestamp.localeCompare(a.timestamp)))
  },

  getLiveStream(): Promise<LogEntry[]> {
    // Mock live stream - returns same data with slight delay
    return mockResult(() => initialLogs().slice(0, 3), 500)
  },

  clear(category?: string): Promise<void> {
    return mockResult(() => null, 200)
  },

  getDatabases(): Promise<any[]> {
    return mockResult(() => initialDatabases())
  },
}
