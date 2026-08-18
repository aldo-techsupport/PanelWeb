<script setup lang="ts">
import { CloudOff, RefreshCw } from '@lucide/vue'
import Button from '@/components/ui/button/Button.vue'

interface Props {
  message?: string
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  message: 'Something went wrong while loading this data.',
})

const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="flex flex-col items-center justify-center rounded-lg border border-dashed border-destructive/40 bg-destructive/5 px-6 py-14 text-center">
    <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
      <CloudOff class="h-6 w-6 text-destructive" />
    </div>
    <h3 class="text-base font-medium">
      Failed to load
    </h3>
    <p class="mt-1 max-w-sm text-sm text-muted-foreground">
      {{ message }}
    </p>
    <Button class="mt-4" variant="outline" :disabled="loading" @click="emit('retry')">
      <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': loading }" />
      Try again
    </Button>
  </div>
</template>
