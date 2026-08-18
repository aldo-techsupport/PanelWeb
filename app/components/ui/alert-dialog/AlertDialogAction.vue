<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AlertDialogActionProps } from 'reka-ui'
import { AlertDialogAction } from 'reka-ui'
import { buttonVariants, type ButtonVariants } from '@/components/ui/button/Button.vue'
import { cn } from '@/lib/utils'

interface Props extends AlertDialogActionProps {
  class?: HTMLAttributes['class']
  variant?: ButtonVariants['variant']
}

const props = withDefaults(defineProps<Props>(), { variant: 'default' })
</script>

<template>
  <AlertDialogAction :class="cn(buttonVariants({ variant: props.variant }), props.class)">
    <slot />
  </AlertDialogAction>
</template>
