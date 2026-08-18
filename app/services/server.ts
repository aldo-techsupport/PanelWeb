import { mockResult } from './api'
import { serverInfo, serverStats, metricSeries, filesystems, networkInterfaces } from '~/mocks/server'
import type { FilesystemInfo, NetworkInterfaceInfo } from '~/mocks/server'
import { activity } from '~/mocks/activity'
import type { ActivityItem, MetricSeries, ResourceRange, ServerInfo, ServerStats } from '~/types'

/**
 * Server statistics & metrics service.
 * Flask mapping later: GET /api/server, GET /api/server/metrics?kind=&range=
 */
export const serverService = {
  getInfo(): Promise<ServerInfo> {
    return mockResult(() => ({ ...serverInfo }))
  },

  getStats(): Promise<ServerStats> {
    return mockResult(() => ({
      ...serverStats,
      cpu: {
        ...serverStats.cpu,
        // Small jitter so refreshes feel alive
        usage: Math.min(96, Math.max(4, serverStats.cpu.usage + Math.round((Math.random() - 0.5) * 10))),
      },
    }))
  },

  getMetrics(kind: 'cpu' | 'memory' | 'disk' | 'network-in' | 'network-out', range: ResourceRange): Promise<MetricSeries> {
    return mockResult(() => metricSeries(kind, range), 180)
  },

  getActivity(): Promise<ActivityItem[]> {
    return mockResult(() => [...activity])
  },

  getFilesystems(): Promise<FilesystemInfo[]> {
    return mockResult(() => filesystems.map(fs => ({ ...fs })))
  },

  getNetworkInterfaces(): Promise<NetworkInterfaceInfo[]> {
    return mockResult(() => networkInterfaces.map(ni => ({ ...ni })))
  },
}
