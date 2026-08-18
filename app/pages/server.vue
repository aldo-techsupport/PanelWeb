<script setup lang="ts">
import { onMounted, ref } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardDescription from '@/components/ui/card/CardDescription.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Progress from '@/components/ui/progress/Progress.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ResourceChart from '@/components/dashboard/ResourceChart.vue'
import ServerChart from '@/components/server/ServerChart.vue'
import ToggleGroup from '@/components/ui/toggle-group/ToggleGroup.vue'
import ToggleGroupItem from '@/components/ui/toggle-group/ToggleGroupItem.vue'
import { RefreshCw, Server, Cpu, MemoryStick, HardDrive, Network, Clock, Activity, Wifi, Globe } from '@lucide/vue'
import { serverService } from '~/services/server'
import type { FilesystemInfo, NetworkInterfaceInfo } from '~/mocks/server'
import type { ServerInfo, ServerStats, ResourceRange } from '~/types'
import { formatBytes, formatUptime, formatRate } from '~/lib/format'

definePageMeta({ layout: 'default' })

const info = ref<ServerInfo | null>(null)
const stats = ref<ServerStats | null>(null)
const filesystems = ref<FilesystemInfo[]>([])
const interfaces = ref<NetworkInterfaceInfo[]>([])
const loading = ref(true)
const refreshing = ref(false)
const error = ref<string | null>(null)
const range = ref<ResourceRange>('1h')

async function load(isRefresh = false) {
  if (isRefresh) refreshing.value = true
  else loading.value = true
  error.value = null
  try {
    const [i, s, fs, nets] = await Promise.all([
      serverService.getInfo(),
      serverService.getStats(),
      serverService.getFilesystems(),
      serverService.getNetworkInterfaces(),
    ])
    info.value = i
    stats.value = s
    filesystems.value = fs
    interfaces.value = nets
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load server information'
  }
  finally {
    loading.value = false
    refreshing.value = false
  }
}

function usageColor(percent: number): string {
  if (percent >= 90) return 'bg-destructive'
  if (percent >= 70) return 'bg-warning'
  return 'bg-success'
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString()
}

onMounted(() => load())
</script>

<template>
  <div>
    <PageHeader title="Server Info" description="Complete overview of your server system, hardware and network">
      <template #actions>
        <Button variant="outline" size="sm" :disabled="refreshing" @click="load(true)">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': refreshing }" />
          {{ refreshing ? 'Refreshing…' : 'Refresh' }}
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="load()" />

    <template v-else-if="loading">
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Skeleton v-for="n in 4" :key="n" class="h-28 w-full" />
      </div>
      <Skeleton class="mt-4 h-64 w-full" />
      <div class="mt-4 grid gap-4 lg:grid-cols-2">
        <Skeleton class="h-72 w-full" />
        <Skeleton class="h-72 w-full" />
      </div>
    </template>

    <template v-else-if="info && stats">
      <!-- Quick stat cards -->
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent class="p-5">
            <div class="flex items-center justify-between">
              <div class="text-sm text-muted-foreground">CPU Usage</div>
              <Cpu class="h-4 w-4 text-primary" />
            </div>
            <div class="mt-2 text-2xl font-semibold">{{ stats.cpu.usage }}%</div>
            <Progress class="mt-2 h-1.5" :class="usageColor(stats.cpu.usage)" :model-value="stats.cpu.usage" />
          </CardContent>
        </Card>

        <Card>
          <CardContent class="p-5">
            <div class="flex items-center justify-between">
              <div class="text-sm text-muted-foreground">Memory</div>
              <MemoryStick class="h-4 w-4 text-primary" />
            </div>
            <div class="mt-2 text-2xl font-semibold">
              {{ formatBytes(stats.memory.used) }}
            </div>
            <div class="mt-1 text-xs text-muted-foreground">
              of {{ formatBytes(stats.memory.total) }}
            </div>
            <Progress class="mt-2 h-1.5" :class="usageColor(stats.memory.used / stats.memory.total * 100)" :model-value="stats.memory.used / stats.memory.total * 100" />
          </CardContent>
        </Card>

        <Card>
          <CardContent class="p-5">
            <div class="flex items-center justify-between">
              <div class="text-sm text-muted-foreground">Disk ({{ stats.disk.mount }})</div>
              <HardDrive class="h-4 w-4 text-primary" />
            </div>
            <div class="mt-2 text-2xl font-semibold">
              {{ formatBytes(stats.disk.used) }}
            </div>
            <div class="mt-1 text-xs text-muted-foreground">
              of {{ formatBytes(stats.disk.total) }}
            </div>
            <Progress class="mt-2 h-1.5" :class="usageColor(stats.disk.used / stats.disk.total * 100)" :model-value="stats.disk.used / stats.disk.total * 100" />
          </CardContent>
        </Card>

        <Card>
          <CardContent class="p-5">
            <div class="flex items-center justify-between">
              <div class="text-sm text-muted-foreground">Uptime</div>
              <Clock class="h-4 w-4 text-primary" />
            </div>
            <div class="mt-2 text-2xl font-semibold">{{ formatUptime(stats.uptime) }}</div>
            <div class="mt-1 text-xs text-muted-foreground">
              Boot: {{ info.bootTime ? formatDate(info.bootTime) : '—' }}
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Resource charts -->
      <Card class="mt-4">
        <CardHeader class="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Resource Usage</CardTitle>
            <CardDescription>CPU, memory, disk and network over time</CardDescription>
          </div>
          <ToggleGroup v-model="range" type="single" size="sm">
            <ToggleGroupItem value="1h">1h</ToggleGroupItem>
            <ToggleGroupItem value="6h">6h</ToggleGroupItem>
            <ToggleGroupItem value="24h">24h</ToggleGroupItem>
            <ToggleGroupItem value="7d">7d</ToggleGroupItem>
          </ToggleGroup>
        </CardHeader>
        <CardContent>
          <div class="grid gap-4 lg:grid-cols-2">
            <ServerChart title="CPU" kind="cpu" :range="range" />
            <ServerChart title="Memory" kind="memory" :range="range" />
            <ServerChart title="Disk" kind="disk" :range="range" />
            <ServerChart title="Network" kind="network-in" :range="range" />
          </div>
        </CardContent>
      </Card>

      <div class="mt-4 grid gap-4 lg:grid-cols-2">
        <!-- System information -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Server class="h-4 w-4 text-primary" />
              System
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-3 text-sm">
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Hostname</span>
              <span class="font-medium">{{ info.hostname }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Operating System</span>
              <span class="font-medium">{{ info.os }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Distribution</span>
              <span class="font-medium">{{ info.distribution ?? '—' }} {{ info.version ?? '' }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Kernel</span>
              <span class="font-medium">{{ info.kernel }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Architecture</span>
              <span class="font-medium">{{ info.arch }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Timezone</span>
              <span class="font-medium">{{ info.timezone ?? '—' }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Panel Version</span>
              <Badge variant="secondary">{{ info.panelVersion }}</Badge>
            </div>
          </CardContent>
        </Card>

        <!-- Hardware -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Cpu class="h-4 w-4 text-primary" />
              Hardware
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-3 text-sm">
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">CPU Model</span>
              <span class="max-w-[60%] text-right font-medium">{{ stats.cpu.model }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">CPU Cores</span>
              <span class="font-medium">{{ stats.cpu.cores }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">RAM</span>
              <span class="font-medium">{{ formatBytes(stats.memory.total) }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Swap</span>
              <span class="font-medium">{{ formatBytes(stats.swap.used) }} / {{ formatBytes(stats.swap.total) }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Disk</span>
              <span class="font-medium">{{ formatBytes(stats.disk.total) }} ({{ stats.disk.mount }})</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">GPU</span>
              <span class="font-medium">{{ info.gpu ?? 'None detected' }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Load Average</span>
              <div class="flex gap-2">
                <Badge v-for="(v, i) in stats.cpu.loadAverage" :key="i" variant="secondary">
                  {{ ['1m', '5m', '15m'][i] }}: {{ v }}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div class="mt-4 grid gap-4 lg:grid-cols-2">
        <!-- Network -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Network class="h-4 w-4 text-primary" />
              Network
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-3 text-sm">
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">IPv4 Address</span>
              <span class="font-mono font-medium">{{ info.ip }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">IPv6 Address</span>
              <span class="truncate font-mono text-xs font-medium">{{ info.ipv6 ?? '—' }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">Gateway</span>
              <span class="font-mono font-medium">{{ info.gateway ?? '—' }}</span>
            </div>
            <Separator />
            <div class="flex justify-between gap-4">
              <span class="text-muted-foreground">DNS Servers</span>
              <span class="font-mono font-medium">{{ (info.dns ?? []).join(', ') || '—' }}</span>
            </div>
            <Separator />

            <div>
              <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Interfaces</p>
              <div class="space-y-2">
                <div
                  v-for="ni in interfaces"
                  :key="ni.name"
                  class="flex items-center justify-between rounded-md border p-2.5"
                >
                  <div class="flex items-center gap-2">
                    <span class="h-2 w-2 rounded-full" :class="ni.state === 'up' ? 'bg-success' : 'bg-destructive'" />
                    <div>
                      <p class="font-medium">{{ ni.name }}</p>
                      <p class="font-mono text-xs text-muted-foreground">{{ ni.ip }} · {{ ni.mac }}</p>
                    </div>
                  </div>
                  <div class="text-right text-xs text-muted-foreground">
                    <p>↓ {{ formatBytes(ni.rxBytes) }}</p>
                    <p>↑ {{ formatBytes(ni.txBytes) }}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Storage -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <HardDrive class="h-4 w-4 text-primary" />
              Storage
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-3">
            <div
              v-for="fs in filesystems"
              :key="fs.mount"
              class="rounded-md border p-3"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium">{{ fs.filesystem }}</p>
                  <p class="text-xs text-muted-foreground">Mounted on <span class="font-mono">{{ fs.mount }}</span> · {{ fs.type }}</p>
                </div>
                <Badge variant="secondary">{{ fs.percent }}%</Badge>
              </div>
              <Progress class="mt-3 h-1.5" :class="usageColor(fs.percent)" :model-value="fs.percent" />
              <div class="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>Used: {{ formatBytes(fs.used) }}</span>
                <span>Free: {{ formatBytes(fs.available) }}</span>
                <span>Total: {{ formatBytes(fs.total) }}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </template>
  </div>
</template>
