<script setup lang="ts">
import { ref, computed } from 'vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import { Loader2 } from '@lucide/vue'
import type { FirewallAction } from '~/types/firewall'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{
  'update:open': [value: boolean]
  submit: [payload: { action: FirewallAction; address: string; comment?: string }]
}>()

const action = ref<FirewallAction>('block')
const address = ref('')
const comment = ref('')
const submitting = ref(false)

const IP_REGEX = /^(\d{1,3}\.){3}\d{1,3}$/
const CIDR_REGEX = /^(\d{1,3}\.){3}\d{1,3}\/(\d|[12]\d|3[0-2])$/

const validationError = computed(() => {
  if (!address.value.trim()) return 'IP address or CIDR is required'
  const addr = address.value.trim()
  if (!IP_REGEX.test(addr) && !CIDR_REGEX.test(addr)) {
    return 'Invalid IP address or CIDR notation (e.g., 192.168.1.1 or 10.0.0.0/8)'
  }
  if (IP_REGEX.test(addr)) {
    const parts = addr.split('.').map(Number)
    if (parts.some(p => p > 255)) return 'Invalid IP address: octets must be 0-255'
  }
  return null
})

function reset() {
  action.value = 'block'
  address.value = ''
  comment.value = ''
}

function submit() {
  if (validationError.value) return
  emit('submit', {
    action: action.value,
    address: address.value.trim(),
    comment: comment.value || undefined,
  })
  reset()
}
</script>

<template>
  <Dialog :open="props.open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-md">
      <DialogHeader>
        <DialogTitle>IP Rule</DialogTitle>
        <DialogDescription>Allow or block an IP address or CIDR range</DialogDescription>
      </DialogHeader>

      <form class="space-y-4" @submit.prevent="submit">
        <div>
          <Label>Action</Label>
          <Select v-model="action">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="allow">Allow</SelectItem>
              <SelectItem value="block">Block</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>IP Address / CIDR *</Label>
          <Input v-model="address" placeholder="192.168.1.1 or 10.0.0.0/8" class="font-mono" />
        </div>

        <div>
          <Label>Comment</Label>
          <Input v-model="comment" placeholder="Optional description" />
        </div>

        <p v-if="validationError && address" class="text-sm text-destructive">{{ validationError }}</p>

        <div class="flex justify-end gap-2 border-t pt-4">
          <Button type="button" variant="outline" @click="emit('update:open', false)">Cancel</Button>
          <Button type="submit" :disabled="!!validationError || submitting">
            <Loader2 v-if="submitting" class="mr-2 h-4 w-4 animate-spin" />
            {{ action === 'allow' ? 'Allow' : 'Block' }} IP
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>
