<script setup lang="ts">
import { Toaster as Sonner } from 'vue-sonner'
import { useColorMode } from '#imports'

const colorMode = useColorMode()
</script>

<template>
  <Sonner
    :theme="colorMode.value as 'light' | 'dark'"
    class="toaster group"
    rich-colors
    :position="'top-right'"
    :toast-options="{
      classes: {
        toast: 'group toast group-[.toaster]:bg-card group-[.toaster]:text-card-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg',
        description: 'group-[.toast]:text-muted-foreground',
        actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
        cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
      },
    }"
  />
</template>
