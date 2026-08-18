<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { DropdownMenuLabelProps } from 'reka-ui'
import { DropdownMenuLabel } from 'reka-ui'
import { cn } from '@/lib/utils'

interface Props extends DropdownMenuLabelProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <DropdownMenuLabel :class="cn('px-2 py-1.5 text-sm font-semibold', props.class)">
    <slot />
  </DropdownMenuLabel>
</template>
