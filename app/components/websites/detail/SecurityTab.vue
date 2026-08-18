<script setup lang="ts">
import { ref } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import { Shield, Ban, Plus, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps<{ site: Website }>()

const passwordProtection = ref(false)
const basicAuthUser = ref('')
const basicAuthPass = ref('')

const blockedIps = ref([
  { ip: '203.0.113.42', reason: 'Repeated failed login attempts', blockedAt: '2h ago' },
  { ip: '198.51.100.99', reason: 'SQL injection attempts', blockedAt: '1d ago' },
])

const newIp = ref('')

function blockIp() {
  if (!newIp.value.trim()) return
  blockedIps.value.unshift({ ip: newIp.value.trim(), reason: 'Manual block', blockedAt: 'just now' })
  toast.success(`Blocked ${newIp.value}`)
  newIp.value = ''
}

function unblockIp(ip: string) {
  blockedIps.value = blockedIps.value.filter(b => b.ip !== ip)
  toast.success(`Unblocked ${ip}`)
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <!-- Password protection -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Shield class="h-4 w-4 text-primary" />
          Password Protection
        </CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex items-center justify-between rounded-md border p-3">
          <div>
            <p class="font-medium">Enable protection</p>
            <p class="text-xs text-muted-foreground">Require HTTP basic auth for this site</p>
          </div>
          <Switch v-model:checked="passwordProtection" />
        </div>

        <template v-if="passwordProtection">
          <div class="grid gap-2">
            <Label for="auth-user">Username</Label>
            <Input id="auth-user" v-model="basicAuthUser" placeholder="admin" />
          </div>
          <div class="grid gap-2">
            <Label for="auth-pass">Password</Label>
            <Input id="auth-pass" v-model="basicAuthPass" type="password" placeholder="••••••••" />
          </div>
          <Button size="sm" @click="toast.success('Password protection enabled')">
            Save Protection
          </Button>
        </template>
      </CardContent>
    </Card>

    <!-- Blocked IPs -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Ban class="h-4 w-4 text-primary" />
          Blocked IP Addresses
        </CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex gap-2">
          <Input v-model="newIp" placeholder="e.g. 203.0.113.5" class="flex-1" @keyup.enter="blockIp" />
          <Button variant="outline" @click="blockIp">
            <Plus class="h-4 w-4" />
            Block
          </Button>
        </div>

        <div v-if="blockedIps.length === 0" class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
          No blocked IP addresses.
        </div>

        <div v-for="blocked in blockedIps" :key="blocked.ip" class="flex items-center justify-between rounded-md border p-3">
          <div>
            <p class="font-mono text-sm">{{ blocked.ip }}</p>
            <p class="text-xs text-muted-foreground">{{ blocked.reason }} · {{ blocked.blockedAt }}</p>
          </div>
          <Button variant="ghost" size="icon-sm" @click="unblockIp(blocked.ip)">
            <Trash2 class="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
