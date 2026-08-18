<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { SelectValueProps } from 'reka-ui'
import { SelectValue } from 'reka-ui'
import { cn } from '@/lib/utils'

interface Props extends SelectValueProps {
  class?: HTMLAttributes['class']
  placeholder?: string
}

const props = defineProps<Props>()
</script>

<template>
  <SelectValue :class="cn(props.class)" :placeholder="placeholder">
    <slot />
  </SelectValue>
</template>
