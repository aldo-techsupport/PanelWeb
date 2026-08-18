<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { TooltipContentProps } from 'reka-ui'
import { TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui'
import { cn } from '@/lib/utils'

interface Props {
  text?: string
  side?: TooltipContentProps['side']
  align?: TooltipContentProps['align']
  class?: HTMLAttributes['class']
  delayDuration?: number
}

const props = withDefaults(defineProps<Props>(), {
  side: 'top',
  delayDuration: 200,
})
</script>

<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot>
      <TooltipTrigger as-child>
        <slot />
      </TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          :side="side"
          :align="align"
          :side-offset="6"
          :class="cn('z-50 overflow-hidden rounded-md bg-foreground px-3 py-1.5 text-xs text-background animate-in fade-in-0 zoom-in-95', props.class)"
        >
          <slot name="content">
            {{ text }}
          </slot>
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
