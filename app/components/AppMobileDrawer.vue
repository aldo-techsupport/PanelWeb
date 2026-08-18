<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '@/components/ui/sheet/Sheet.vue'
import SheetContent from '@/components/ui/sheet/SheetContent.vue'
import SheetTrigger from '@/components/ui/sheet/SheetTrigger.vue'
import Sidebar from './AppSidebar.vue'
import Separator from '@/components/ui/separator/Separator.vue'

interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [open: boolean]
}>()
</script>

<template>
  <Sheet :open="modelValue" @update:open="emit('update:modelValue', $event)">
    <SheetTrigger as-child>
      <button type="button" aria-label="Open menu" class="inline-flex md:hidden">
        <slot name="trigger" />
      </button>
    </SheetTrigger>
    <SheetContent side="left" class="p-0" hide-close>
      <div class="flex h-full flex-col">
        <div class="px-6 py-4">
          <h1 class="text-lg font-semibold">Menu</h1>
        </div>
        <Separator />
        <div class="flex-1 overflow-auto">
          <Sidebar v-model="modelValue" @update:model-value="emit('update:modelValue', false)" />
        </div>
      </div>
    </SheetContent>
  </Sheet>
</template>
