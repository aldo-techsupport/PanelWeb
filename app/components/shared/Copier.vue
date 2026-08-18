<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Check, Copy } from '@lucide/vue'
import Button from '@/components/ui/button/Button.vue'

interface Props {
  value: string
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

let copied = false
async function copy() {
  try {
    await navigator.clipboard.writeText(props.value)
    copied = true
    setTimeout(() => {
      copied = false
    }, 2000)
  }
  catch {
    // ignore
  }
}
</script>

<template>
  <Tooltip text="Copy to clipboard">
    <Button variant="ghost" size="icon-sm" @click="copy">
      <Check v-if="copied" class="h-4 w-4" />
      <Copy v-else class="h-4 w-4" />
    </Button>
  </Tooltip>
</template>
