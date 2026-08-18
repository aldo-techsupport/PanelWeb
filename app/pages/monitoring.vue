<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { Activity, Cpu, HardDrive } from '@lucide/vue'
import { useServer } from '@/composables/useServer'

definePageMeta({ layout: 'default' })

const { stats, loading, refresh } = useServer()

const range = ref<'1h' | '6h' | '24h' | '7d'>('1h')

// Simulate mock data for charts - in production this would come from WebSocket or SSE
const cpuHistory = [5, 8, 12, 15, 20, 18, 25, 30, 28, 35, 40, 38, 42, 35]
const memoryHistory = [40, 42, 45, 48, 50, 52, 55, 58, 60, 62, 65, 68, 66, 64]

const maxCpu = Math.max(...cpuHistory)
const maxMemory = Math.max(...memoryHistory)

function getChartPath(data: number[], width: number, height: number): string {
  if (!data.length) return ''
  const step = width / (data.length - 1)
  const points = data.map((v, i) => `${i * step},${height - (v / max(maxData) * height)}`).join(' ')
  return points
}
</script>

<template>
  <div>
    <PageHeader title="Monitoring" description="Real-time server performance monitoring">
      <template #actions>
        <Button variant="outline" size="sm" @click="refresh()">
          <Activity class="h-4 w-4" />
          Refresh
        </Button>
      </template>
    </PageHeader>

    <!-- Stats Cards -->
    <div v-if="loading" class="grid gap-4 md:grid-cols-4">
      <Skeleton v-for="n in 4" :key="n" class="h-28 rounded-md" />
    </div>

    <div v-else class="grid gap-4 md:grid-cols-4">
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center gap-3">
            <div class="rounded-full bg-primary/10 p-2">
              <Cpu class="h-5 w-5 text-primary" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">CPU Usage</p>
              <p class="text-xl font-semibold">{{ stats?.cpu }}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center gap-3">
            <div class="rounded-full bg-blue-500/10 p-2">
              <LayoutDashboard class="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">RAM Usage</p>
              <p class="text-xl font-semibold">{{ stats?.ram }}GB</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center gap-3">
            <div class="rounded-full bg-green-500/10 p-2">
              <HardDrive class="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">Disk Usage</p>
              <p class="text-xl font-semibold">{{ stats?.disk }}%</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center gap-3">
            <div class="rounded-full bg-purple-500/10 p-2">
              <NetworkWind class="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">Load Avg</p>
              <p class="text-xl font-semibold">{{ stats?.load }}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Charts -->
    <div class="mt-4 grid gap-4 lg:grid-cols-2">
      <!-- CPU Chart -->
      <Card>
        <CardHeader class="pb-3">
          <div class="flex items-center justify-between">
            <CardTitle class="text-base">CPU Usage</CardTitle>
            <Select v-model="range" @update:model-value="() => { /* fetch new data */ }">
              <SelectTrigger class="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">1h</SelectItem>
                <SelectItem value="6h">6h</SelectItem>
                <SelectItem value="24h">24h</SelectItem>
                <SelectItem value="7d">7d</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div class="relative h-48 w-full overflow-hidden">
            <svg class="h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cpGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.3" />
                  <stop offset="100%" stop-color="#94a3b8" stop-opacity="0" />
                </linearGradient>
              </defs>
              <polygon
                fill="url(#cpGrad)"
                :points="`${getChartPath(cpuHistory, 400, 200)},400,200'`"
              />
              <polyline
                fill="none"
                stroke="#94a3b8"
                :stroke-width="2"
                :points="getChartPath(cpuHistory, 400, 200)"
              />
            </svg>
            <div class="absolute right-4 top-4 text-sm font-semibold">
              {{ cpuHistory[cpuHistory.length - 1] }}%
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Memory Chart -->
      <Card>
        <CardHeader class="pb-3">
          <div class="flex items-center justify-between">
            <CardTitle class="text-base">Memory Usage</CardTitle>
            <Select v-model="range" @update:model-value="() => { /* fetch new data */ }">
              <SelectTrigger class="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">1h</SelectItem>
                <SelectItem value="6h">6h</SelectItem>
                <SelectItem value="24h">24h</SelectItem>
                <SelectItem value="7d">7d</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div class="relative h-48 w-full overflow-hidden">
            <svg class="h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.3" />
                  <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
                </linearGradient>
              </defs>
              <polygon
                fill="url(#memGrad)"
                :points="`${getChartPath(memoryHistory, 400, 200)},400,200'`"
              />
              <polyline
                fill="none"
                stroke="#3b82f6"
                :stroke-width="2"
                :points="getChartPath(memoryHistory, 400, 200)"
              />
            </svg>
            <div class="absolute right-4 top-4 text-sm font-semibold">
              {{ memoryHistory[memoryHistory.length - 1] }}%
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <Skeleton v-for="n in 4" :key="`sk-${n}`" v-show="loading" class="h-24 rounded-md" />
  </div>
</template>
