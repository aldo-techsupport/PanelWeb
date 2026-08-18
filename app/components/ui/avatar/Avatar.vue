<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
  fallback?: string
}

const props = defineProps<Props>()
</script>

<template>
  <span
    :class="cn('relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full bg-primary/15 text-primary items-center justify-center text-sm font-semibold', props.class)"
  >
    <slot>
      {{ fallback }}
    </slot>
  </span>
</template>
