<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { SeparatorProps } from 'reka-ui'
import { Separator } from 'reka-ui'
import { cn } from '@/lib/utils'

interface Props extends SeparatorProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
})
</script>

<template>
  <Separator
    :class="cn('shrink-0 bg-border', orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px', props.class)"
    :orientation="orientation"
  />
</template>
