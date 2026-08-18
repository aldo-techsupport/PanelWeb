<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import { Shield, Ban, RefreshCw, UnlockKeyhole } from '@lucide/vue'
import { securityManager } from '~/services/securityManager'
import type { Fail2BanStatus } from '~/types'

definePageMeta({ layout: 'default' })

const status = ref<Fail2BanStatus | null>(null)
const loading = ref(true)
const banIpInput = ref('')

async function load() {
  loading.value = true
  try {
    status.value = await securityManager.getFail2Ban()
  }
  finally {
    loading.value = false
  }
}

onMounted(load)

async function toggleJail(jailId: string) {
  await securityManager.toggleJail(jailId)
  await load()
}

async function banIp() {
  const ip = banIpInput.value.trim()
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
    toast.error('Invalid IP address')
    return
  }
  await securityManager.banIp(ip)
  banIpInput.value = ''
  toast.success(`IP ${ip} banned`)
  await load()
}

async function unbanIp(ip: string) {
  await securityManager.unbanIp(ip)
  toast.success(`IP ${ip} unbanned`)
  await load()
}

function formatSeconds(s: number): string {
  if (s >= 3600) return `${Math.round(s / 3600)}h`
  if (s >= 60) return `${Math.round(s / 60)}m`
  return `${s}s`
}
</script>

<template>
  <div>
    <PageHeader title="Fail2Ban" description="Intrusion prevention and IP banning">
      <template #actions>
        <Button variant="outline" size="sm" @click="load()">
          <RefreshCw class="h-4 w-4" />
          Reload
        </Button>
      </template>
    </PageHeader>

    <div v-if="loading" class="space-y-4">
      <Skeleton class="h-24 w-full" />
      <Skeleton class="h-64 w-full" />
    </div>

    <template v-else-if="status">
      <!-- Status summary -->
      <Card class="mb-4">
        <CardContent class="flex flex-wrap items-center justify-between gap-4 p-5">
          <div class="flex items-center gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-full" :class="status.enabled ? 'bg-success/10' : 'bg-destructive/10'">
              <Shield class="h-6 w-6" :class="status.enabled ? 'text-success' : 'text-destructive'" />
            </div>
            <div>
              <p class="text-lg font-semibold">Fail2Ban {{ status.enabled ? 'Active' : 'Inactive' }}</p>
              <p class="text-sm text-muted-foreground">{{ status.jails.length }} jails · {{ status.bannedIPs }} banned IPs</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Input v-model="banIpInput" placeholder="IP to ban, e.g. 45.133.1.1" class="w-56 font-mono" @keyup.enter="banIp" />
            <Button @click="banIp">
              <Ban class="h-4 w-4" />
              Ban IP
            </Button>
          </div>
        </CardContent>
      </Card>

      <!-- Jails table -->
      <Card>
        <CardHeader>
          <CardTitle>Jails</CardTitle>
        </CardHeader>
        <CardContent class="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Jail</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Banned</TableHead>
                <TableHead class="hidden md:table-cell">Max Retry</TableHead>
                <TableHead class="hidden md:table-cell">Find Time</TableHead>
                <TableHead class="hidden md:table-cell">Ban Time</TableHead>
                <TableHead class="text-right">Enabled</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <tr v-for="jail in status.jails" :key="jail.id" class="transition-colors hover:bg-muted/50">
                <TableCell class="font-medium">{{ jail.name }}</TableCell>
                <TableCell>
                  <StatusBadge :status="jail.enabled ? 'running' : 'stopped'" />
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{{ jail.banned }}</Badge>
                </TableCell>
                <TableCell class="hidden md:table-cell">{{ jail.maxRetry }}</TableCell>
                <TableCell class="hidden font-mono text-sm md:table-cell">{{ formatSeconds(jail.findTime) }}</TableCell>
                <TableCell class="hidden font-mono text-sm md:table-cell">{{ formatSeconds(jail.banTime) }}</TableCell>
                <TableCell class="text-right">
                  <Switch :checked="jail.enabled" @update:checked="toggleJail(jail.id)" />
                </TableCell>
              </tr>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </template>
  </div>
</template>
