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
import Alert from '@/components/ui/alert/Alert.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import { Loader2, ShieldAlert } from '@lucide/vue'
import type { FirewallProtocol, FirewallAction, ManagementPorts } from '~/types/firewall'

interface Props {
  open?: boolean
  managementPorts?: ManagementPorts | null
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{
  'update:open': [value: boolean]
  submit: [payload: { action: FirewallAction; protocol: FirewallProtocol; port: number; portEnd?: number; source: string; comment?: string }]
}>()

const action = ref<FirewallAction>('allow')
const protocol = ref<FirewallProtocol>('tcp')
const port = ref<string>('')
const portEnd = ref<string>('')
const source = ref('any')
const comment = ref('')
const submitting = ref(false)

const portNumber = computed(() => Number.parseInt(port.value, 10))
const portEndNumber = computed(() => portEnd.value ? Number.parseInt(portEnd.value, 10) : null)

const validationError = computed(() => {
  if (!port.value) return 'Port is required'
  if (Number.isNaN(portNumber.value) || portNumber.value < 1 || portNumber.value > 65535) {
    return 'Port must be between 1 and 65535'
  }
  if (portEndNumber.value !== null) {
    if (Number.isNaN(portEndNumber.value) || portEndNumber.value < 1 || portEndNumber.value > 65535) {
      return 'End port must be between 1 and 65535'
    }
    if (portEndNumber.value < portNumber.value) {
      return 'End port must be greater than start port'
    }
  }
  return null
})

const managementWarning = computed(() => {
  if (!props.managementPorts || Number.isNaN(portNumber.value)) return null
  const mp = props.managementPorts
  const ports = [mp.sshPort, mp.panelPort, mp.httpPort, mp.httpsPort]
  if (ports.includes(portNumber.value)) {
    const names: string[] = []
    if (portNumber.value === mp.sshPort) names.push('SSH')
    if (portNumber.value === mp.panelPort) names.push('panel')
    if (portNumber.value === mp.httpPort) names.push('HTTP')
    if (portNumber.value === mp.httpsPort) names.push('HTTPS')
    return `This is a management port (${names.join(', ')}). It is protected to prevent locking you out of the server.`
  }
  return null
})

function reset() {
  action.value = 'allow'
  protocol.value = 'tcp'
  port.value = ''
  portEnd.value = ''
  source.value = 'any'
  comment.value = ''
}

function submit() {
  if (validationError.value) return
  emit('submit', {
    action: action.value,
    protocol: protocol.value,
    port: portNumber.value,
    portEnd: portEndNumber.value ?? undefined,
    source: source.value,
    comment: comment.value || undefined,
  })
  reset()
}
</script>

<template>
  <Dialog :open="props.open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-md">
      <DialogHeader>
        <DialogTitle>Port Rule</DialogTitle>
        <DialogDescription>Allow or block a TCP/UDP port</DialogDescription>
      </DialogHeader>

      <form class="space-y-4" @submit.prevent="submit">
        <div class="grid gap-4 md:grid-cols-2">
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
            <Label>Protocol</Label>
            <Select v-model="protocol">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tcp">TCP</SelectItem>
                <SelectItem value="udp">UDP</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Port *</Label>
            <Input v-model="port" type="number" min="1" max="65535" placeholder="8080" />
          </div>
          <div>
            <Label>End Port (range)</Label>
            <Input v-model="portEnd" type="number" min="1" max="65535" placeholder="Optional" />
          </div>
        </div>

        <div>
          <Label>Source</Label>
          <Input v-model="source" placeholder="any or 192.168.1.0/24" class="font-mono" />
        </div>

        <div>
          <Label>Comment</Label>
          <Input v-model="comment" placeholder="Optional description" />
        </div>

        <Alert v-if="managementWarning" variant="warning">
          <ShieldAlert class="h-4 w-4" />
          <AlertDescription>{{ managementWarning }}</AlertDescription>
        </Alert>

        <p v-if="validationError && port" class="text-sm text-destructive">{{ validationError }}</p>

        <div class="flex justify-end gap-2 border-t pt-4">
          <Button type="button" variant="outline" @click="emit('update:open', false)">Cancel</Button>
          <Button type="submit" :disabled="!!validationError || submitting">
            <Loader2 v-if="submitting" class="mr-2 h-4 w-4 animate-spin" />
            {{ action === 'allow' ? 'Allow' : 'Block' }} Port
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>
