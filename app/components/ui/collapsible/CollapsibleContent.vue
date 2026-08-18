<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  open?: boolean
}

const props = defineProps<Props>()
</script>

<template>
  <div v-show="open" class="animate-slide-down">
    <slot />
  </div>
</template>

<style scoped>
.animate-slide-down {
  animation: slideDown 0.2s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
