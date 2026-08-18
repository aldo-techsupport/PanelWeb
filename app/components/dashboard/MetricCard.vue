<script setup lang="ts">
import type { Component } from 'vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'

interface Props {
  title: string
  value: string
  sub?: string
  icon: Component
}

defineProps<Props>()
</script>

<template>
  <Card>
    <CardContent class="p-5">
      <div class="flex items-start justify-between">
        <div class="min-w-0">
          <p class="text-sm font-medium text-muted-foreground">{{ title }}</p>
          <p class="mt-1 truncate text-2xl font-semibold tracking-tight">{{ value }}</p>
          <p v-if="sub" class="mt-1 truncate text-xs text-muted-foreground">{{ sub }}</p>
        </div>
        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <component :is="icon" class="h-4 w-4 text-primary" />
        </div>
      </div>
    </CardContent>
  </Card>
</template>
