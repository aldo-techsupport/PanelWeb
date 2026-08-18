<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const openInternal = ref(props.open)

watch(() => props.open, (newVal) => {
  openInternal.value = newVal
})

watch(openInternal, (newVal) => {
  emit('update:open', newVal)
})
</script>

<template>
  <div class="w-full">
    <slot />
  </div>
</template>
