<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardDescription from '@/components/ui/card/CardDescription.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import Copier from '@/components/shared/Copier.vue'
import { KeyRound, RefreshCw, Link as LinkIcon, ShieldCheck, Dices, Save, ShieldAlert } from '@lucide/vue'
import { usePanelSettings } from '@/composables/useModules'
import { panelSettingsService } from '~/services/panelSettings'

definePageMeta({ layout: 'default' })

const { settings, loading, error, update, changePort, regeneratePath, setAccessPath } = usePanelSettings()

const portInput = ref('')
const pathInput = ref('')
const portValidation = ref<{ valid: boolean; reason?: string } | null>(null)
const savingPort = ref(false)
const savingPath = ref(false)
const savingSecurity = ref(false)
const showPortConfirm = ref(false)
const showPathConfirm = ref(false)

const serverIp = '203.0.113.10' // In production: fetched from server info service

// Panel URL is ALWAYS built from settings — never hardcoded
const panelUrl = computed(() => {
  if (!settings.value) return ''
  return `https://${serverIp}:${settings.value.panelPort}${settings.value.accessPath}`
})

async function validatePort() {
  const port = Number.parseInt(portInput.value, 10)
  if (Number.isNaN(port)) {
    portValidation.value = { valid: false, reason: 'Enter a valid port number' }
    return
  }
  portValidation.value = await panelSettingsService.validatePort(port)
}

async function handleRandomPort() {
  const port = await panelSettingsService.randomPort()
  portInput.value = String(port)
  await validatePort()
}

async function applyPortChange() {
  const port = Number.parseInt(portInput.value, 10)
  showPortConfirm.value = false
  savingPort.value = true
  const ok = await changePort(port)
  savingPort.value = false
  if (ok) {
    toast.success(`Panel port changed to ${port}`, {
      description: 'The panel will be available on the new port after the agent applies the change.',
    })
    portValidation.value = null
  }
  else toast.error('Failed to change panel port')
}

async function handleRegeneratePath() {
  showPathConfirm.value = false
  savingPath.value = true
  const ok = await regeneratePath()
  savingPath.value = false
  if (ok) {
    toast.success('Secure access path regenerated', {
      description: `New path: ${settings.value?.accessPath}`,
    })
  }
}

async function handleSetCustomPath() {
  if (!pathInput.value.trim()) {
    toast.error('Enter a path')
    return
  }
  savingPath.value = true
  const result = await setAccessPath(pathInput.value.trim())
  savingPath.value = false
  if (result.valid) {
    toast.success('Access path updated')
    pathInput.value = ''
  }
  else toast.error(result.reason || 'Invalid path')
}

async function saveSecuritySettings() {
  if (!settings.value) return
  savingSecurity.value = true
  const ok = await update({
    forceHttps: settings.value.forceHttps,
    sessionTimeoutMinutes: settings.value.sessionTimeoutMinutes,
    maxSessions: settings.value.maxSessions,
    loginRateLimit: settings.value.loginRateLimit,
    loginRateWindowMinutes: settings.value.loginRateWindowMinutes,
    failedLoginLockoutMinutes: settings.value.failedLoginLockoutMinutes,
  })
  savingSecurity.value = false
  if (ok) toast.success('Security settings saved')
  else toast.error('Failed to save settings')
}
</script>

<template>
  <div>
    <PageHeader title="Panel Access" description="Panel port, secure path and login protection" />

    <div v-if="loading" class="space-y-4">
      <Skeleton class="h-40 w-full" />
      <Skeleton class="h-64 w-full" />
      <Skeleton class="h-64 w-full" />
    </div>

    <div v-else-if="settings" class="space-y-4">
      <!-- Current access URL -->
      <Card class="border-primary/30">
        <CardContent class="p-5">
          <div class="flex items-center gap-2 text-sm font-medium">
            <LinkIcon class="h-4 w-4 text-primary" />
            Current Panel Access URL
          </div>
          <div class="mt-2 flex flex-wrap items-center gap-2">
            <code class="rounded bg-muted px-3 py-2 font-mono text-sm break-all">{{ panelUrl }}</code>
            <Copier :text="panelUrl" />
          </div>
          <p class="mt-2 text-xs text-muted-foreground">
            Port <Badge variant="secondary" class="font-mono">{{ settings.panelPort }}</Badge>
            · Secure path <Badge variant="secondary" class="font-mono">{{ settings.accessPath }}</Badge>
            — the path hides the panel from automated scanners.
          </p>
        </CardContent>
      </Card>

      <Alert variant="warning">
        <ShieldAlert class="h-4 w-4" />
        <AlertDescription>
          Changing the port or access path signs out other sessions. The server agent opens the
          new firewall port before applying the change to prevent lockout.
        </AlertDescription>
      </Alert>

      <div class="grid gap-4 lg:grid-cols-2">
        <!-- Panel Port -->
        <Card>
          <CardHeader>
            <CardTitle>Panel Port</CardTitle>
            <CardDescription>Current: {{ settings.panelPort }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div>
              <Label>New Port</Label>
              <div class="mt-1 flex gap-2">
                <Input v-model="portInput" type="number" min="1024" max="65535" placeholder="e.g. 28945" class="font-mono" @input="portValidation = null" />
                <Button variant="outline" type="button" title="Random secure port" @click="handleRandomPort">
                  <Dices class="h-4 w-4" />
                </Button>
              </div>
              <p v-if="portValidation && !portValidation.valid" class="mt-1 text-xs text-destructive">{{ portValidation.reason }}</p>
              <p v-else-if="portValidation?.valid" class="mt-1 text-xs text-success">Port is available</p>
            </div>
            <div class="flex justify-end gap-2">
              <Button variant="outline" :disabled="!portInput" @click="validatePort">Validate</Button>
              <Button :disabled="!portValidation?.valid || savingPort" @click="showPortConfirm = true">
                <Save class="h-4 w-4" />
                {{ savingPort ? 'Applying...' : 'Apply Port' }}
              </Button>
            </div>
          </CardContent>
        </Card>

        <!-- Secure Path -->
        <Card>
          <CardHeader>
            <CardTitle>Secure Access Path</CardTitle>
            <CardDescription>Current: {{ settings.accessPath }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div>
              <Label>Custom Path</Label>
              <Input v-model="pathInput" placeholder="/myadmin123" class="mt-1 font-mono" />
              <p class="mt-1 text-xs text-muted-foreground">4-32 characters: letters, numbers, dash, underscore. Must start with /</p>
            </div>
            <div class="flex flex-wrap justify-end gap-2">
              <Button variant="outline" @click="showPathConfirm = true">
                <RefreshCw class="h-4 w-4" />
                Regenerate Random
              </Button>
              <Button :disabled="!pathInput || savingPath" @click="handleSetCustomPath">
                <Save class="h-4 w-4" />
                {{ savingPath ? 'Applying...' : 'Apply Path' }}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Login Protection -->
      <Card>
        <CardHeader>
          <CardTitle>Login Protection</CardTitle>
          <CardDescription>Rate limiting, sessions and lockout policy</CardDescription>
        </CardHeader>
        <CardContent class="space-y-6">
          <div class="grid gap-6 md:grid-cols-3">
            <div>
              <Label>Session Timeout (minutes)</Label>
              <Input v-model.number="settings.sessionTimeoutMinutes" type="number" min="5" class="mt-1" />
            </div>
            <div>
              <Label>Max Concurrent Sessions</Label>
              <Input v-model.number="settings.maxSessions" type="number" min="1" class="mt-1" />
            </div>
            <div>
              <Label>Login Attempts Limit</Label>
              <Input v-model.number="settings.loginRateLimit" type="number" min="1" class="mt-1" />
            </div>
            <div>
              <Label>Rate Limit Window (minutes)</Label>
              <Input v-model.number="settings.loginRateWindowMinutes" type="number" min="1" class="mt-1" />
            </div>
            <div>
              <Label>Lockout Duration (minutes)</Label>
              <Input v-model.number="settings.failedLoginLockoutMinutes" type="number" min="1" class="mt-1" />
            </div>
            <div class="flex items-end justify-between pb-2">
              <div>
                <Label>Force HTTPS</Label>
                <p class="text-xs text-muted-foreground">Redirect HTTP to HTTPS</p>
              </div>
              <Switch :checked="settings.forceHttps" @update:checked="settings!.forceHttps = $event" />
            </div>
          </div>

          <Separator />

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck class="h-4 w-4" />
              Two-Factor Authentication:
              <Badge variant="secondary">{{ settings.twoFactorEnabled ? 'Enabled' : 'Available (backend ready)' }}</Badge>
            </div>
            <Button :disabled="savingSecurity" @click="saveSecuritySettings">
              <KeyRound class="h-4 w-4" />
              {{ savingSecurity ? 'Saving...' : 'Save Security Settings' }}
            </Button>
          </div>
        </CardContent>
      </Card>

      <!-- IP Lists -->
      <Card>
        <CardHeader>
          <CardTitle>IP Access Lists</CardTitle>
          <CardDescription>Whitelist, blacklist and trusted IPs</CardDescription>
        </CardHeader>
        <CardContent class="grid gap-4 md:grid-cols-3">
          <div>
            <Label>IP Whitelist</Label>
            <div class="mt-2 space-y-1">
              <Badge v-for="ip in settings.ipWhitelist" :key="ip" variant="success" class="font-mono">{{ ip }}</Badge>
              <p v-if="settings.ipWhitelist.length === 0" class="text-xs text-muted-foreground">No whitelisted IPs</p>
            </div>
          </div>
          <div>
            <Label>IP Blacklist</Label>
            <div class="mt-2 space-y-1">
              <Badge v-for="ip in settings.ipBlacklist" :key="ip" variant="destructive" class="font-mono">{{ ip }}</Badge>
              <p v-if="settings.ipBlacklist.length === 0" class="text-xs text-muted-foreground">No blacklisted IPs</p>
            </div>
          </div>
          <div>
            <Label>Trusted IPs</Label>
            <div class="mt-2 space-y-1">
              <Badge v-for="ip in settings.trustedIps" :key="ip" variant="secondary" class="font-mono">{{ ip }}</Badge>
              <p v-if="settings.trustedIps.length === 0" class="text-xs text-muted-foreground">No trusted IPs</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Confirm dialogs -->
    <ConfirmDialog
      :open="showPortConfirm"
      title="Change panel port?"
      :description="`The panel will move from port ${settings?.panelPort} to port ${portInput}. You will need to use the new URL after the change completes.`"
      confirm-label="Change Port"
      @update:open="showPortConfirm = $event"
      @confirm="applyPortChange"
    />

    <ConfirmDialog
      :open="showPathConfirm"
      title="Regenerate secure path?"
      :description="`The current path ${settings?.accessPath} will be replaced with a new random path. Bookmark the new URL after the change.`"
      confirm-label="Regenerate"
      @update:open="showPathConfirm = $event"
      @confirm="handleRegeneratePath"
    />
  </div>
</template>
