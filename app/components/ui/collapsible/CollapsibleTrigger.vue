<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue'

interface Props {
  asChild?: boolean
}

const props = defineProps<Props>()
</script>

<template>
  <slot />
</template>
