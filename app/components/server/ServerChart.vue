<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { serverService } from '~/services/server'
import type { MetricSeries, ResourceRange } from '~/types'

interface Props {
  title: string
  kind: 'cpu' | 'memory' | 'disk' | 'network-in' | 'network-out'
  range: ResourceRange
  height?: number
}

const props = withDefaults(defineProps<Props>(), { height: 180 })

const series = ref<MetricSeries | null>(null)
const loading = ref(true)

const width = 640
const padding = { top: 10, right: 8, bottom: 20, left: 34 }

async function load() {
  loading.value = true
  try {
    series.value = await serverService.getMetrics(props.kind, props.range)
  }
  catch {
    series.value = null
  }
  finally {
    loading.value = false
  }
}

const values = computed(() => series.value?.points.map(p => p.value) ?? [])
const isNetwork = computed(() => props.kind === 'network-in' || props.kind === 'network-out')

const maxValue = computed(() => {
  if (isNetwork.value) {
    const max = Math.max(...values.value, 0.1)
    return Math.ceil(max * 1.2 * 10) / 10
  }
  return 100
})

function toPath(points: number[]): string {
  if (points.length === 0) return ''
  const innerW = width - padding.left - padding.right
  const innerH = props.height - padding.top - padding.bottom
  const step = innerW / Math.max(1, points.length - 1)
  return points
    .map((value, i) => {
      const x = padding.left + i * step
      const y = padding.top + innerH - (Math.min(maxValue.value, Math.max(0, value)) / maxValue.value) * innerH
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

function toAreaPath(points: number[]): string {
  const line = toPath(points)
  if (!line) return ''
  const innerH = props.height - padding.top - padding.bottom
  const innerW = width - padding.left - padding.right
  const baseline = padding.top + innerH
  return `${line} L${padding.left + innerW},${baseline} L${padding.left},${baseline} Z`
}

const linePath = computed(() => toPath(values.value))
const areaPath = computed(() => toAreaPath(values.value))

const currentValue = computed(() => {
  if (values.value.length === 0) return '—'
  const last = values.value[values.value.length - 1]!
  if (isNetwork.value) return `${last.toFixed(2)} ${series.value?.unit ?? 'MB/s'}`
  return `${last.toFixed(1)}${series.value?.unit ?? '%'}`
})

watch(() => props.range, load)
onMounted(load)
</script>

<template>
  <div>
    <div class="mb-2 flex items-center justify-between">
      <p class="text-sm font-medium">{{ title }}</p>
      <p class="text-sm font-semibold text-primary">{{ currentValue }}</p>
    </div>
    <Skeleton v-if="loading" :style="{ height: `${height}px` }" class="w-full" />
    <div v-else-if="series" class="rounded-md border bg-background p-2">
      <svg
        :viewBox="`0 0 ${width} ${height}`"
        class="w-full"
        :style="{ height: `${height}px` }"
        preserveAspectRatio="none"
      >
        <path :d="areaPath" class="fill-primary/10" />
        <path :d="linePath" class="fill-none stroke-primary" stroke-width="2" />
      </svg>
    </div>
  </div>
</template>
