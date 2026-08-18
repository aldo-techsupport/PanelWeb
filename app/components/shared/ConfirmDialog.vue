<script setup lang="ts">
import type { Component } from 'vue'

interface Props {
  open: boolean
  title?: string
  description?: string
  confirmText?: string
  cancelText?: string
  disabled?: boolean
  icon?: Component
  onConfirm: () => void
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const handleClose = () => emit('close')
</script>

<template>
  <Dialog :open="open" @update:open="handleClose">
    <DialogContent class="max-w-md" hide-close>
      <DialogHeader>
        <DialogTitle v-if="title">{{ title }}</DialogTitle>
        <DialogDescription v-if="description" :class="{ 'hidden': !title }">
          {{ description }}
        </DialogDescription>
      </DialogHeader>
      <div class="flex flex-col gap-2 sm:flex-row-reverse">
        <Button variant="destructive" size="sm" :disabled="disabled" @click="onConfirm">
          {{ confirmText ?? 'Confirm' }}
        </Button>
        <Button variant="outline" size="sm" @click="handleClose">
          {{ cancelText ?? 'Cancel' }}
        </Button>
      </div>
    </DialogContent>
  </Dialog>
</template>
