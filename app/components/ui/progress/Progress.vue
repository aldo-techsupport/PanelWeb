<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
  /** 0-100 */
  modelValue?: number
}

const props = withDefaults(defineProps<Props>(), { modelValue: 0 })
</script>

<template>
  <div :class="cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', props.class)">
    <div
      class="h-full rounded-full bg-primary transition-all duration-300"
      :style="{ width: `${Math.min(100, Math.max(0, modelValue))}%` }"
    />
  </div>
</template>
