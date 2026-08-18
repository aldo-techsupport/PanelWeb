<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Cpu,
  MemoryStick,
  HardDrive,
  Globe,
  Database,
  Layers,
  Activity,
  RefreshCw,
  Play,
  Square,
} from '@lucide/vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ToggleGroup from '@/components/ui/toggle-group/ToggleGroup.vue'
import ToggleGroupItem from '@/components/ui/toggle-group/ToggleGroupItem.vue'
import MetricCard from '@/components/dashboard/MetricCard.vue'
import ResourceChart from '@/components/dashboard/ResourceChart.vue'
import { useServer } from '@/composables/useServer'
import { useServices } from '@/composables/useServices'
import { formatBytes, formatUptime, timeAgo } from '@/lib/format'

const range = ref<'1h' | '6h' | '24h' | '7d'>('1h')
const { info, stats, activity, loading, error, reload, cpuSeries, memorySeries, diskSeries } = useServer(range)
const { services: serviceList, busyServiceId, start, stop } = useServices()

async function toggleService(id: string, status: string) {
  if (status === 'running') {
    await stop(id)
  }
  else {
    await start(id)
  }
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p class="text-sm text-muted-foreground">
          Server overview for
          <span v-if="info" class="font-medium text-foreground">{{ info.hostname }}</span>
          <span v-else>…</span>
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button variant="outline" size="sm" :disabled="loading" @click="reload">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': loading }" />
          Refresh
        </Button>
      </div>
    </div>

    <!-- Error -->
    <ErrorState v-if="error" :message="error" @retry="reload" />

    <template v-else>
      <!-- Resource metric cards -->
      <div v-if="stats" class="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="CPU Usage"
          :value="`${stats.cpu.usage}%`"
          :icon="Cpu"
          :sub="`${stats.cpu.cores} cores · load ${stats.cpu.loadAverage.join(', ')}`"
        />
        <MetricCard
          title="Memory"
          :value="formatBytes(stats.memory.used)"
          :icon="MemoryStick"
          :sub="`of ${formatBytes(stats.memory.total)} (${stats.memory.percent}%)`"
        />
        <MetricCard
          title="Disk"
          :value="formatBytes(stats.disk.used)"
          :icon="HardDrive"
          :sub="`of ${formatBytes(stats.disk.total)} (${stats.disk.percent}%)`"
        />
        <MetricCard
          title="Network"
          :value="`${formatBytes(stats.network.in)}/s`"
          :icon="Activity"
          :sub="`↑ ${formatBytes(stats.network.out)}/s`"
        />
      </div>

      <!-- Charts -->
      <div class="mb-6 grid gap-4 lg:grid-cols-3">
        <Card class="lg:col-span-2">
          <CardHeader class="flex-row items-center justify-between space-y-0">
            <CardTitle class="text-base">Resource Usage</CardTitle>
            <ToggleGroup v-model="range" type="single" size="sm">
              <ToggleGroupItem value="1h">1h</ToggleGroupItem>
              <ToggleGroupItem value="6h">6h</ToggleGroupItem>
              <ToggleGroupItem value="24h">24h</ToggleGroupItem>
              <ToggleGroupItem value="7d">7d</ToggleGroupItem>
            </ToggleGroup>
          </CardHeader>
          <CardContent>
            <ResourceChart
              :cpu="cpuSeries?.points ?? []"
              :memory="memorySeries?.points ?? []"
              :loading="loading"
            />
          </CardContent>
        </Card>

        <!-- Quick counts -->
        <Card>
          <CardHeader>
            <CardTitle class="text-base">Overview</CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="flex items-center justify-between border-b pb-3">
              <div class="flex items-center gap-2">
                <Globe class="h-4 w-4 text-primary" />
                <span class="text-sm">Websites</span>
              </div>
              <span class="text-lg font-semibold">{{ stats?.websites ?? '—' }}</span>
            </div>
            <div class="flex items-center justify-between border-b pb-3">
              <div class="flex items-center gap-2">
                <Database class="h-4 w-4 text-primary" />
                <span class="text-sm">Databases</span>
              </div>
              <span class="text-lg font-semibold">{{ stats?.databases ?? '—' }}</span>
            </div>
            <div class="flex items-center justify-between border-b pb-3">
              <div class="flex items-center gap-2">
                <Layers class="h-4 w-4 text-primary" />
                <span class="text-sm">Services Running</span>
              </div>
              <span class="text-lg font-semibold">{{ stats?.services ?? '—' }}</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Activity class="h-4 w-4 text-primary" />
                <span class="text-sm">Uptime</span>
              </div>
              <span class="text-sm font-medium">{{ stats ? formatUptime(stats.uptime) : '—' }}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Services + Activity -->
      <div class="grid gap-4 lg:grid-cols-2">
        <!-- Services -->
        <Card>
          <CardHeader>
            <CardTitle class="text-base">Services</CardTitle>
          </CardHeader>
          <CardContent class="space-y-2">
            <template v-if="serviceList.length">
              <div
                v-for="service in serviceList.slice(0, 6)"
                :key="service.id"
                class="flex items-center justify-between rounded-md border p-3"
              >
                <div class="flex items-center gap-3">
                  <StatusBadge :status="service.status" />
                  <div>
                    <p class="text-sm font-medium">{{ service.displayName }}</p>
                    <p class="text-xs text-muted-foreground">v{{ service.version }}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  :disabled="busyServiceId === service.id"
                  @click="toggleService(service.id, service.status)"
                >
                  <Square v-if="service.status === 'running'" class="h-4 w-4" />
                  <Play v-else class="h-4 w-4" />
                </Button>
              </div>
            </template>
            <div v-else class="space-y-2">
              <Skeleton v-for="i in 4" :key="i" class="h-14 w-full" />
            </div>
          </CardContent>
        </Card>

        <!-- Recent activity -->
        <Card>
          <CardHeader>
            <CardTitle class="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div v-if="activity.length" class="space-y-3">
              <div v-for="item in activity" :key="item.id" class="flex items-start gap-3">
                <span
                  class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  :class="{
                    'bg-success': item.level === 'success',
                    'bg-destructive': item.level === 'error',
                    'bg-warning': item.level === 'warning',
                    'bg-info': item.level === 'info',
                  }"
                />
                <div class="min-w-0 flex-1">
                  <p class="text-sm">{{ item.message }}</p>
                  <p class="text-xs text-muted-foreground">{{ timeAgo(item.time) }}</p>
                </div>
              </div>
            </div>
            <div v-else class="space-y-3">
              <Skeleton v-for="i in 4" :key="i" class="h-10 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    </template>
  </div>
</template>
