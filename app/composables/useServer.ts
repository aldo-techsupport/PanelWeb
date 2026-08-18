import { ref, watch, type Ref } from 'vue'
import { serverService } from '~/services/server'
import type { ActivityItem, MetricSeries, ResourceRange, ServerInfo, ServerStats } from '~/types'

/**
 * Dashboard server composable.
 * Wraps the server service; swap the service internals for Flask calls later.
 */
export function useServer(range: Ref<ResourceRange>) {
  const info = ref<ServerInfo | null>(null)
  const stats = ref<ServerStats | null>(null)
  const activity = ref<ActivityItem[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  const cpuSeries = ref<MetricSeries | null>(null)
  const memorySeries = ref<MetricSeries | null>(null)
  const diskSeries = ref<MetricSeries | null>(null)
  const networkInSeries = ref<MetricSeries | null>(null)
  const networkOutSeries = ref<MetricSeries | null>(null)
  const metricsLoading = ref(false)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const [infoData, statsData, activityData] = await Promise.all([
        serverService.getInfo(),
        serverService.getStats(),
        serverService.getActivity(),
      ])
      info.value = infoData
      stats.value = statsData
      activity.value = activityData
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load server data'
    }
    finally {
      loading.value = false
    }
  }

  async function loadMetrics(selected: ResourceRange) {
    metricsLoading.value = true
    try {
      const [cpu, memory, disk, netIn, netOut] = await Promise.all([
        serverService.getMetrics('cpu', selected),
        serverService.getMetrics('memory', selected),
        serverService.getMetrics('disk', selected),
        serverService.getMetrics('network-in', selected),
        serverService.getMetrics('network-out', selected),
      ])
      cpuSeries.value = cpu
      memorySeries.value = memory
      diskSeries.value = disk
      networkInSeries.value = netIn
      networkOutSeries.value = netOut
    }
    catch {
      // keep previous series on failure
    }
    finally {
      metricsLoading.value = false
    }
  }

  watch(range, value => loadMetrics(value), { immediate: false })

  if (import.meta.client) {
    load()
    loadMetrics(range.value)
  }

  return {
    info,
    stats,
    activity,
    loading,
    error,
    reload: load,
    cpuSeries,
    memorySeries,
    diskSeries,
    networkInSeries,
    networkOutSeries,
    metricsLoading,
    reloadMetrics: () => loadMetrics(range.value),
  }
}
