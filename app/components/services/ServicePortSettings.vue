<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import { Loader2, CheckCircle2, RefreshCw, Shield, Server, AlertTriangle, Terminal } from '@lucide/vue'
import { useServicePorts } from '@/composables/useServicePorts'
import type { UpdatePortResponse } from '~/types/service-port'

const {
  services,
  currentService,
  loading,
  updating,
  restarting,
  error,
  selectService,
  validatePort,
  updatePort,
  restartCurrentService,
} = useServicePorts()

const showRestartConfirm = ref(false)
const applyOptions = ref({
  updateFirewall: true,
  restartService: true,
})
const validationResult = ref<{ valid: boolean; conflictsWith?: string } | null>(null)
const newPortInput = ref('')
const applying = ref(false)

const isDefaultPort = computed(() => currentService.value?.isDefaultPort ?? false)
const isValidPortInput = computed(() => {
  if (!newPortInput.value) return false
  const port = Number.parseInt(newPortInput.value, 10)
  return !Number.isNaN(port) && port >= 1 && port <= 65535
})

async function handleValidate() {
  if (!currentService.value || !isValidPortInput.value) return
  const port = Number.parseInt(newPortInput.value, 10)
  const result = await validatePort(port)
  validationResult.value = result ? {
    valid: result.valid,
    conflictsWith: result.conflictsWith?.serviceName,
  } : null
}

async function handleApply() {
  if (!currentService.value || !isValidPortInput.value || !validationResult.value?.valid) return

  applying.value = true
  try {
    const response = await updatePort(
      Number.parseInt(newPortInput.value, 10),
      applyOptions.value,
    )
    
    if (response) {
      toast.success('Port updated successfully', {
        description: `${currentService.value.serviceName}: ${response.oldPort} → ${response.newPort}`,
      })
      newPortInput.value = ''
      validationResult.value = null
      await fetchLogs(response)
    } else {
      toast.error('Failed to update port')
    }
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Update failed')
  }
  finally {
    applying.value = false
  }
}

async function handleRestart() {
  showRestartConfirm.value = true
}

async function confirmRestart() {
  const success = await restartCurrentService()
  showRestartConfirm.value = false
  if (success) {
    toast.success('Service restarted')
  } else {
    toast.error('Restart failed')
  }
}

async function fetchLogs(response: UpdatePortResponse) {
  // Mock task creation - in real implementation, this would fetch actual logs
  console.log('Task created for:', response.message)
}
</script>

<template>
  <div class="space-y-4">
    <!-- Service Selector -->
    <Card v-if="loading" class="animate-pulse">
      <CardContent class="p-6">
        <Skeleton class="h-10 w-full" />
      </CardContent>
    </Card>

    <Card v-else-if="services.length > 0">
      <CardHeader>
        <CardTitle>Service Port Configuration</CardTitle>
      </CardHeader>

      <CardContent>
        <!-- Service Selection -->
        <div class="mb-6">
          <Label>Select Service</Label>
          <Select :model-value="currentService?.serviceType" @update:model-value="selectService($event)">
            <SelectTrigger class="mt-1">
              <SelectValue placeholder="Choose a service..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="svc in services" :key="svc.id" :value="svc.serviceType">
                {{ svc.serviceName }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Current Configuration -->
        <div v-if="currentService" class="rounded-md border bg-muted/50 p-4">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <Server class="h-5 w-5 text-primary" />
              <span class="font-medium">{{ currentService.serviceName }}</span>
            </div>
            <StatusBadge :status="currentService.isActive ? 'running' : 'stopped'" />
          </div>

          <Separator />

          <div class="grid gap-3 md:grid-cols-2">
            <div>
              <p class="text-sm text-muted-foreground">Category</p>
              <Badge variant="secondary" class="capitalize">{{ currentService.category }}</Badge>
            </div>
            <div>
              <p class="text-sm text-muted-foreground">Protocol</p>
              <Badge variant="secondary" class="uppercase">{{ currentService.protocol }}</Badge>
            </div>
            <div>
              <p class="text-sm text-muted-foreground">Default Port</p>
              <code class="rounded bg-background px-2 py-1 font-mono text-sm">{{ currentService.defaultPort }}</code>
            </div>
            <div>
              <p class="text-sm text-muted-foreground">Configured Port</p>
              <code class="rounded bg-background px-2 py-1 font-mono text-sm">
                {{ currentService.currentConfiguredPort }}
              </code>
            </div>
            <div v-if="currentService.currentListeningPort !== null">
              <p class="text-sm text-muted-foreground">Currently Listening On</p>
              <code class="rounded bg-background px-2 py-1 font-mono text-sm flex items-center gap-2">
                {{ currentService.currentListeningPort }}
                <CheckCircle2 v-if="currentService.currentListeningPort === currentService.currentConfiguredPort" class="h-3.5 w-3.5 text-success" />
              </code>
            </div>
            <div v-else>
              <p class="text-sm text-muted-foreground">Currently Listening On</p>
              <span class="text-sm text-destructive">Not listening</span>
            </div>
          </div>
        </div>

        <Separator />

        <!-- Change Port Form -->
        <div class="mt-6 space-y-4">
          <div class="flex items-center justify-between">
            <Label>Change Port</Label>
            <Badge v-if="isDefaultPort" variant="secondary">Using default</Badge>
            <Badge v-else variant="success">Custom port</Badge>
          </div>

          <div class="grid gap-2 md:grid-cols-[1fr_auto_1fr]">
            <div>
              <Label>New Port *</Label>
              <Input
                v-model="newPortInput"
                type="number"
                min="1"
                max="65535"
                placeholder="Enter port number"
                :disabled="updating"
              />
            </div>

            <Button 
              :disabled="!isValidPortInput || updating" 
              @click="handleValidate"
            >
              <Loader2 v-if="updating" class="mr-2 h-4 w-4 animate-spin" />
              <Shield v-else class="mr-2 h-4 w-4" />
              Validate
            </Button>

            <div v-if="validationResult" class="flex items-center">
              <span v-if="validationResult.valid" class="text-success">✓ Available</span>
              <span v-else-if="validationResult.conflictsWith" class="text-destructive">
                ✗ Conflict: {{ validationResult.conflictsWith }}
              </span>
            </div>
          </div>

          <Alert v-if="validationResult && validationResult.conflictsWith" variant="destructive">
            <WarningTriangle class="h-4 w-4" />
            <AlertDescription>
              Port {{ newPortInput }} is already in use by {{ validationResult.conflictsWith }}. Please choose a different port.
            </AlertDescription>
          </Alert>

          <div class="space-y-2 rounded-md border p-3">
            <div class="flex items-center gap-2">
              <Switch id="firewall" v-model="applyOptions.updateFirewall" :disabled="updating" />
              <Label for="firewall">Update firewall rules automatically</Label>
            </div>
            <div class="flex items-center gap-2">
              <Switch id="restart" v-model="applyOptions.restartService" :disabled="updating" />
              <Label for="restart">Restart service automatically</Label>
            </div>
          </div>

          <div class="flex gap-2">
            <Button 
              :disabled="!isValidPortInput || !!validationResult?.conflictsWith || updating"
              @click="handleApply"
            >
              <Loader2 v-if="applying" class="mr-2 h-4 w-4 animate-spin" />
              <Terminal v-else class="mr-2 h-4 w-4" />
              Apply Changes
            </Button>

            <Button 
              variant="outline"
              @click="handleRestart"
              :disabled="restarting || !currentService?.isActive"
            >
              <RefreshCw v-if="restarting" class="mr-2 h-4 w-4 animate-spin" />
              Restart Now
            </Button>
          </div>
        </div>

        <!-- Reset to Default -->
        <Separator />
        <div class="mt-6 flex justify-end">
          <Button variant="ghost" size="sm" @click="selectService(currentService?.serviceType || '')">
            Reset to Default Port
          </Button>
        </div>
      </CardContent>
    </Card>

    <Card v-else>
      <CardContent class="p-6 text-center">
        <p>No services detected.</p>
      </CardContent>
    </Card>

    <!-- Restart Confirmation -->
    <ConfirmDialog
      v-if="showRestartConfirm"
      :open="showRestartConfirm"
      title="Restart Service?"
      :description="`${currentService?.serviceName} will be restarted.`"
      confirm-label="Restart"
      @update:open="showRestartConfirm = $event"
      @confirm="confirmRestart"
    />
  </div>
</template>
