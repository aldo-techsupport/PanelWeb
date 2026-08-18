<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import { CheckCircle, Copy, RefreshCw, Plus, Trash2, KeyRound } from '@lucide/vue'
import { toast } from 'vue-sonner'

definePageMeta({ layout: 'default' })

const serverName = ref('mypanel-srv-01')
const timezone = ref('UTC')
const language = ref('en-US')

const users = ref([
  { id: 'usr_01', name: 'Admin User', email: 'admin@example.com', role: 'administrator', lastLogin: '2h ago' },
  { id: 'usr_02', name: 'Developer', email: 'dev@example.com', role: 'developer', lastLogin: '1d ago' },
])

const apiKeyLabel = ref('')
const apiKeys = ref([
  { id: 'key_01', label: 'Production Backup', prefix: 'mp_live_x7Kq…', createdAt: '6mo ago', lastUsed: null },
  { id: 'key_02', label: 'Staging CI', prefix: 'mp_live_9aLm…', createdAt: '2mo ago', lastUsed: '8h ago' },
])

async function copy(value: string) {
  await navigator.clipboard.writeText(value)
  toast.success('Copied to clipboard')
}

function addApiKey() {
  if (!apiKeyLabel.value.trim()) {
    toast.error('Please enter a label for the API key')
    return
  }
  const newKey = {
    id: `key_${Date.now()}`,
    label: apiKeyLabel.value.trim(),
    prefix: `mp_live_${Math.random().toString(36).slice(2, 6)}…`,
    createdAt: 'just now',
    lastUsed: null,
  }
  apiKeys.value.unshift(newKey)
  apiKeyLabel.value = ''
  toast.success('API key created')
}

function removeApiKey(id: string) {
  apiKeys.value = apiKeys.value.filter(k => k.id !== id)
  toast.success('API key revoked')
}
</script>

<template>
  <div class="space-y-6">
    <!-- Server Info -->
    <div>
      <PageHeader title="Settings" description="Configure system settings, users and API access" />
    </div>

    <!-- General Settings -->
    <Card>
      <CardHeader>
        <CardTitle>Server Information</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="grid gap-2 sm:grid-cols-3">
          <div class="sm:col-span-2">
            <Label for="hostname">Hostname</Label>
            <Input id="hostname" v-model="serverName" />
          </div>
          <div>
            <Label>OS & Version</Label>
            <Badge variant="secondary">Ubuntu 24.04 LTS</Badge>
          </div>
        </div>

        <div class="grid gap-2 sm:grid-cols-3">
          <div class="sm:col-span-2">
            <Label for="timezone">Timezone</Label>
            <Input id="timezone" v-model="timezone" />
          </div>
          <div>
            <Label for="language">Language</Label>
            <Input id="language" v-model="language" disabled />
          </div>
        </div>

        <Separator />

        <div class="flex items-center justify-between rounded-md border p-3">
          <div>
            <p class="font-medium">System Updates</p>
            <p class="text-xs text-muted-foreground">Check for panel updates and OS patches</p>
          </div>
          <Button variant="outline" size="sm">
            <RefreshCw class="h-4 w-4" />
            Check Now
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Users Management -->
    <Card>
      <CardHeader>
        <CardTitle>User Accounts</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="rounded-lg border bg-muted/50 p-4">
          <p class="text-sm font-medium mb-2">Active Users</p>
          <div v-if="users.length" class="space-y-2">
            <div
              v-for="user in users"
              :key="user.id"
              class="flex items-center justify-between rounded-md border bg-background px-3 py-2"
            >
              <div class="flex items-center gap-3">
                <AvatarFallback class="h-8 w-8 text-xs" :fallback="user.name.charAt(0)" />
                <div>
                  <p class="font-medium text-sm">{{ user.name }}</p>
                  <p class="text-xs text-muted-foreground">{{ user.email }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <Badge :variant="user.role === 'administrator' ? 'destructive' : 'secondary'">
                  {{ user.role }}
                </Badge>
                <span class="text-xs text-muted-nowrap text-muted-foreground">{{ user.lastLogin }}</span>
              </div>
            </div>
          </div>

          <div v-else class="text-center text-sm text-muted-foreground">
            No users found
          </div>

          <div class="mt-4 flex justify-end">
            <Button size="sm">
              <Plus class="h-4 w-4 mr-1" />
              Add User
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- API Keys -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <KeyRound class="h-4 w-4 text-primary" />
          API Keys
        </CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <!-- Add API key form -->
        <div class="flex gap-2">
          <Input v-model="apiKeyLabel" placeholder="Give this key a label (e.g., 'Production Backup')" />
          <Button @click="addApiKey">
            <Plus class="h-4 w-4" />
            Generate
          </Button>
        </div>

        <!-- API keys list -->
        <div class="space-y-2">
          <template v-for="key in apiKeys" :key="key.id">
            <div class="flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2">
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <p class="font-medium text-sm truncate">{{ key.label }}</p>
                  <Badge :variant="key.lastUsed ? 'success' : 'muted'" class="text-[10px]">
                    {{ key.lastUsed ? 'Used' : 'New' }}
                  </Badge>
                </div>
                <div class="flex items-center gap-2 mt-1">
                  <code class="text-xs font-mono text-muted-foreground">{{ key.prefix }}</code>
                  <span class="text-xs text-muted-foreground">Created {{ key.createdAt }}</span>
                </div>
                <div v-if="key.lastUsed" class="text-xs text-muted-foreground">
                  Last used {{ key.lastUsed }}
                </div>
              </div>
              <div class="flex shrink-0 items-center gap-1">
                <Button variant="ghost" size="icon-sm" @click="copy(key.prefix)">
                  <Copy class="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon-sm" class="text-destructive hover:text-destructive" @click="removeApiKey(key.id)">
                  <Trash2 class="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </template>

          <div v-if="!apiKeys.length" class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
            No API keys yet. Create one to automate server operations.
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Danger Zone -->
    <Card class="border-destructive/40">
      <CardHeader>
        <CardTitle class="text-destructive">Danger Zone</CardTitle>
      </CardHeader>
      <CardContent class="space-y-3">
        <div class="flex items-center justify-between border-b pb-3">
          <div>
            <p class="font-medium">Reset All Settings</p>
            <p class="text-xs text-muted-foreground">Restore factory defaults for the panel</p>
          </div>
          <Button variant="destructive" size="sm">
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<style scoped>
@keyframes spin-slow {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-180deg); }
}
.animate-spin-slow { animation: spin-slow 3s linear infinite; }
</style>
