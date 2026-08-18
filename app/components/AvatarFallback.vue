<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  fallback: string
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <span :class="cn('flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary font-semibold', props.class)">
    {{ fallback }}
  </span>
</template>
