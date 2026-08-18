<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardDescription from '@/components/ui/card/CardDescription.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import { KeyRound, RefreshCw, ShieldAlert, Save } from '@lucide/vue'
import { securityManager } from '~/services/securityManager'
import type { SshConfig } from '~/types'

definePageMeta({ layout: 'default' })

const config = ref<SshConfig | null>(null)
const loading = ref(true)
const saving = ref(false)
const showRestartConfirm = ref(false)
const portInput = ref('')

async function load() {
  loading.value = true
  try {
    config.value = await securityManager.getSshConfig()
    portInput.value = String(config.value.port)
  }
  finally {
    loading.value = false
  }
}

onMounted(load)

async function saveConfig() {
  if (!config.value) return
  const port = Number.parseInt(portInput.value, 10)
  if (Number.isNaN(port) || port < 1 || port > 65535) {
    toast.error('Invalid SSH port')
    return
  }
  saving.value = true
  try {
    config.value = await securityManager.updateSshConfig({
      port,
      rootLogin: config.value.rootLogin,
      passwordAuth: config.value.passwordAuth,
      publicKeyAuth: config.value.publicKeyAuth,
    })
    toast.success('SSH configuration saved', { description: 'Restart SSH to apply changes.' })
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Failed to save SSH config')
  }
  finally {
    saving.value = false
  }
}

async function restartSsh() {
  showRestartConfirm.value = false
  try {
    await securityManager.restartSsh()
    toast.success('SSH service restarted')
    await load()
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Failed to restart SSH')
  }
}
</script>

<template>
  <div>
    <PageHeader title="SSH" description="Configure secure shell access">
      <template #actions>
        <Button variant="outline" size="sm" @click="load()">
          <RefreshCw class="h-4 w-4" />
          Reload
        </Button>
      </template>
    </PageHeader>

    <div v-if="loading" class="space-y-4">
      <Skeleton class="h-64 w-full" />
    </div>

    <div v-else-if="config" class="space-y-4">
      <Alert variant="warning">
        <ShieldAlert class="h-4 w-4" />
        <AlertDescription>
          Changing the SSH port or disabling authentication methods can lock you out.
          Keep an active session open while applying changes. The firewall rule for the
          new port must be opened before restarting SSH.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>SSH Configuration</CardTitle>
          <CardDescription>Changes require an SSH service restart</CardDescription>
        </CardHeader>
        <CardContent class="space-y-6">
          <div class="grid gap-6 md:grid-cols-2">
            <div>
              <Label>SSH Port</Label>
              <Input v-model="portInput" type="number" min="1" max="65535" class="mt-1 font-mono" />
              <p class="mt-1 text-xs text-muted-foreground">Default: 22. Use a non-standard port to reduce automated attacks.</p>
            </div>
            <div>
              <Label>Active Sessions</Label>
              <div class="mt-1 text-2xl font-semibold">{{ config.sessions }}</div>
            </div>
          </div>

          <Separator />

          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <Label>Allow Root Login</Label>
                <p class="text-xs text-muted-foreground">Permit direct root SSH access</p>
              </div>
              <Switch :checked="config.rootLogin" @update:checked="config!.rootLogin = $event" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <Label>Password Authentication</Label>
                <p class="text-xs text-muted-foreground">Allow login with username/password</p>
              </div>
              <Switch :checked="config.passwordAuth" @update:checked="config!.passwordAuth = $event" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <Label>Public Key Authentication</Label>
                <p class="text-xs text-muted-foreground">Allow login with SSH keys (recommended)</p>
              </div>
              <Switch :checked="config.publicKeyAuth" @update:checked="config!.publicKeyAuth = $event" />
            </div>
          </div>

          <Separator />

          <div class="flex justify-end gap-2">
            <Button variant="outline" @click="showRestartConfirm = true">
              <KeyRound class="h-4 w-4" />
              Restart SSH
            </Button>
            <Button :disabled="saving" @click="saveConfig">
              <Save class="h-4 w-4" />
              {{ saving ? 'Saving...' : 'Save Configuration' }}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>

    <ConfirmDialog
      :open="showRestartConfirm"
      title="Restart SSH service?"
      description="Active connections may be dropped. Make sure your current session stays open and the new port is allowed in the firewall."
      confirm-label="Restart SSH"
      @update:open="showRestartConfirm = $event"
      @confirm="restartSsh"
    />
  </div>
</template>
