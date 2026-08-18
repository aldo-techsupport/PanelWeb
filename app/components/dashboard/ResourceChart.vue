<script setup lang="ts">
import { computed, ref } from 'vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'

interface Props {
  cpu: number[]
  memory: number[]
  loading?: boolean
  height?: number
}

const props = withDefaults(defineProps<Props>(), { height: 220 })

const width = 720
const padding = { top: 12, right: 12, bottom: 24, left: 36 }

function toPath(points: number[], max = 100): string {
  if (points.length === 0) return ''
  const innerW = width - padding.left - padding.right
  const innerH = props.height - padding.top - padding.bottom
  const step = innerW / Math.max(1, points.length - 1)
  return points
    .map((value, i) => {
      const x = padding.left + i * step
      const y = padding.top + innerH - (Math.min(max, Math.max(0, value)) / max) * innerH
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

function toAreaPath(points: number[], max = 100): string {
  const line = toPath(points, max)
  if (!line) return ''
  const innerH = props.height - padding.top - padding.bottom
  const firstX = padding.left
  const innerW = width - padding.left - padding.right
  const lastX = padding.left + innerW
  const baseline = padding.top + innerH
  return `${line} L${lastX.toFixed(1)},${baseline} L${firstX},${baseline} Z`
}

const cpuPath = computed(() => toPath(props.cpu))
const cpuArea = computed(() => toAreaPath(props.cpu))
const memPath = computed(() => toPath(props.memory))
const memArea = computed(() => toAreaPath(props.memory))

const gridLines = [0, 25, 50, 75, 100]
const hovered = ref<number | null>(null)

function gridY(value: number): number {
  const innerH = props.height - padding.top - padding.bottom
  return padding.top + innerH - (value / 100) * innerH
}

function pointX(index: number): number {
  const innerW = width - padding.left - padding.right
  const step = innerW / Math.max(1, props.cpu.length - 1)
  return padding.left + index * step
}

function onMove(event: MouseEvent) {
  const target = event.currentTarget as SVGElement
  const rect = target.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * width
  const innerW = width - padding.left - padding.right
  const step = innerW / Math.max(1, props.cpu.length - 1)
  hovered.value = Math.round((x - padding.left) / step)
  if (hovered.value < 0 || hovered.value >= props.cpu.length) hovered.value = null
}
</script>

<template>
  <div>
    <Skeleton v-if="loading" class="w-full" :style="{ height: `${height}px` }" />

    <div v-else class="relative">
      <!-- Legend -->
      <div class="mb-2 flex items-center gap-4 text-xs text-muted-foreground">
        <span class="flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-primary" /> CPU %
        </span>
        <span class="flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-success" /> Memory %
        </span>
        <span v-if="hovered !== null" class="ml-auto font-medium text-foreground">
          CPU {{ cpu[hovered] ?? 0 }}% · MEM {{ memory[hovered] ?? 0 }}%
        </span>
      </div>

      <svg
        :viewBox="`0 0 ${width} ${height}`"
        class="w-full"
        role="img"
        aria-label="Resource usage chart"
        @mousemove="onMove"
        @mouseleave="hovered = null"
      >
        <!-- Grid -->
        <g>
          <template v-for="line in gridLines" :key="line">
            <line
              :x1="padding.left"
              :x2="width - padding.right"
              :y1="gridY(line)"
              :y2="gridY(line)"
              class="stroke-muted"
              stroke-width="1"
              stroke-dasharray="3 3"
            />
            <text
              :x="padding.left - 8"
              :y="gridY(line) + 3"
              text-anchor="end"
              class="fill-muted-foreground text-[10px]"
            >
              {{ line }}
            </text>
          </template>
        </g>

        <!-- Memory area + line -->
        <path :d="memArea" class="fill-success/10" />
        <path :d="memPath" class="stroke-success" stroke-width="2" fill="none" />

        <!-- CPU area + line -->
        <path :d="cpuArea" class="fill-primary/10" />
        <path :d="cpuPath" class="stroke-primary" stroke-width="2" fill="none" />

        <!-- Hover marker -->
        <g v-if="hovered !== null">
          <line
            :x1="pointX(hovered)"
            :x2="pointX(hovered)"
            :y1="padding.top"
            :y2="height - padding.bottom"
            class="stroke-border"
            stroke-width="1"
          />
          <circle :cx="pointX(hovered)" :cy="gridY(cpu[hovered] ?? 0)" r="3" class="fill-primary" />
          <circle :cx="pointX(hovered)" :cy="gridY(memory[hovered] ?? 0)" r="3" class="fill-success" />
        </g>
      </svg>
    </div>
  </div>
</template>
