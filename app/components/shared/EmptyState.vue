<script setup lang="ts">
import type { Component } from 'vue'
import { Inbox } from '@lucide/vue'

interface Props {
  title: string
  description?: string
  icon?: Component
}

withDefaults(defineProps<Props>(), { icon: Inbox })
</script>

<template>
  <div class="flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-14 text-center">
    <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
      <component :is="icon" class="h-6 w-6 text-muted-foreground" />
    </div>
    <h3 class="text-base font-medium">
      {{ title }}
    </h3>
    <p v-if="description" class="mt-1 max-w-sm text-sm text-muted-foreground">
      {{ description }}
    </p>
    <div v-if="$slots.action" class="mt-4">
      <slot name="action" />
    </div>
  </div>
</template>
