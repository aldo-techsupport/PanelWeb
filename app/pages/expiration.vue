<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogFooter from '@/components/ui/dialog/DialogFooter.vue'
import { CalendarClock, RefreshCw, PlayCircle, PauseCircle, Plus, CheckCircle2, AlertTriangle, XCircle, Ban } from '@lucide/vue'
import { useExpiration } from '@/composables/useModules'
import { useWebsites } from '@/composables/useWebsites'
import { EXPIRATION_PRESETS } from '~/types/modules'
import type { WebsiteExpiration } from '~/types/modules'

definePageMeta({ layout: 'default' })

const { expirations, summary, loading, error, reload, extend, suspend, reactivate, daysUntil } = useExpiration()
const { websites } = useWebsites()

const filter = ref<'all' | 'active' | 'expiring-soon' | 'expired' | 'grace-period' | 'suspended'>('all')
const sortBy = ref<'expiration' | 'domain' | 'days'>('expiration')
const selectedIds = ref<string[]>([])
const extendTarget = ref<WebsiteExpiration | null>(null)
const suspendTarget = ref<WebsiteExpiration | null>(null)
const extendDays = ref(30)

const websiteMap = computed(() => {
  const map = new Map<string, string>()
  for (const w of websites.value) map.set(w.id, w.domain)
  return map
})

const filtered = computed(() => {
  let list = expirations.value
  if (filter.value !== 'all') list = list.filter(e => e.status === filter.value)
  return [...list].sort((a, b) => {
    if (sortBy.value === 'domain') {
      return (websiteMap.value.get(a.websiteId) ?? '').localeCompare(websiteMap.value.get(b.websiteId) ?? '')
    }
    const da = daysUntil(a)
    const db = daysUntil(b)
    if (da === null) return 1
    if (db === null) return -1
    return da - db
  })
})

function statusVariant(status: WebsiteExpiration['status']): 'success' | 'warning' | 'destructive' | 'secondary' {
  switch (status) {
    case 'active': return 'success'
    case 'expiring-soon': return 'warning'
    case 'grace-period': return 'warning'
    case 'expired': return 'destructive'
    case 'suspended': return 'secondary'
  }
}

function daysRemainingClass(exp: WebsiteExpiration): string {
  const days = daysUntil(exp)
  if (days === null) return 'text-muted-foreground'
  if (days < 0) return 'text-destructive font-semibold'
  if (days <= 7) return 'text-destructive font-semibold'
  if (days <= 30) return 'text-warning font-medium'
  return 'text-foreground'
}

function formatDays(exp: WebsiteExpiration): string {
  const days = daysUntil(exp)
  if (days === null) return 'Unlimited'
  if (days < 0) return `Expired ${Math.abs(days)}d ago`
  return `${days} days`
}

async function handleExtend() {
  if (!extendTarget.value) return
  const ok = await extend(extendTarget.value.websiteId, extendDays.value)
  extendTarget.value = null
  if (ok) toast.success(`Website extended by ${extendDays.value} days`)
}

async function handleSuspend() {
  if (!suspendTarget.value) return
  const ok = await suspend(suspendTarget.value.websiteId)
  suspendTarget.value = null
  if (ok) toast.success('Website suspended', { description: 'Files and databases are preserved. The suspension page is now served.' })
}

async function handleReactivate(exp: WebsiteExpiration) {
  const ok = await reactivate(exp.websiteId)
  if (ok) toast.success('Website reactivated')
}

function toggleSelect(id: string) {
  const idx = selectedIds.value.indexOf(id)
  if (idx >= 0) selectedIds.value.splice(idx, 1)
  else selectedIds.value.push(id)
}

async function bulkExtend() {
  for (const id of selectedIds.value) {
    await extend(id, extendDays.value)
  }
  toast.success(`${selectedIds.value.length} websites extended by ${extendDays.value} days`)
  selectedIds.value = []
}

async function bulkSuspend() {
  for (const id of selectedIds.value) {
    await suspend(id)
  }
  toast.success(`${selectedIds.value.length} websites suspended`)
  selectedIds.value = []
}

async function bulkReactivate() {
  for (const id of selectedIds.value) {
    await reactivate(id)
  }
  toast.success(`${selectedIds.value.length} websites reactivated`)
  selectedIds.value = []
}
</script>

<template>
  <div>
    <PageHeader title="Expiration" description="Website expiration, suspension and renewal management">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
      </template>
    </PageHeader>

    <!-- Summary cards -->
    <div class="mb-4 grid gap-4 md:grid-cols-5">
      <Card class="cursor-pointer" :class="{ 'ring-1 ring-primary': filter === 'all' }" @click="filter = 'all'">
        <CardContent class="p-4">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Total</p>
            <CalendarClock class="h-4 w-4 text-primary" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : summary.total }}</p>
        </CardContent>
      </Card>
      <Card class="cursor-pointer" :class="{ 'ring-1 ring-primary': filter === 'active' }" @click="filter = 'active'">
        <CardContent class="p-4">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Active</p>
            <CheckCircle2 class="h-4 w-4 text-success" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : summary.active }}</p>
        </CardContent>
      </Card>
      <Card class="cursor-pointer" :class="{ 'ring-1 ring-primary': filter === 'expiring-soon' }" @click="filter = 'expiring-soon'">
        <CardContent class="p-4">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Expiring</p>
            <AlertTriangle class="h-4 w-4 text-warning" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : summary.expiringSoon }}</p>
        </CardContent>
      </Card>
      <Card class="cursor-pointer" :class="{ 'ring-1 ring-primary': filter === 'expired' || filter === 'grace-period' }" @click="filter = 'expired'">
        <CardContent class="p-4">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Expired</p>
            <XCircle class="h-4 w-4 text-destructive" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : summary.expired + summary.gracePeriod }}</p>
        </CardContent>
      </Card>
      <Card class="cursor-pointer" :class="{ 'ring-1 ring-primary': filter === 'suspended' }" @click="filter = 'suspended'">
        <CardContent class="p-4">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Suspended</p>
            <Ban class="h-4 w-4 text-muted-foreground" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : summary.suspended }}</p>
        </CardContent>
      </Card>
    </div>

    <ErrorState v-if="error" :message="error" @retry="reload()" />

    <template v-else>
      <!-- Toolbar -->
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <Select v-model="sortBy">
            <SelectTrigger class="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="expiration">Sort: Expiration date</SelectItem>
              <SelectItem value="days">Sort: Days remaining</SelectItem>
              <SelectItem value="domain">Sort: Domain</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div v-if="selectedIds.length > 0" class="flex items-center gap-2">
          <span class="text-sm text-muted-foreground">{{ selectedIds.length }} selected</span>
          <Select v-model="extendDays">
            <SelectTrigger class="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="p in EXPIRATION_PRESETS" :key="p.days" :value="p.days">{{ p.label }}</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" @click="bulkExtend"><Plus class="h-4 w-4" /> Extend</Button>
          <Button size="sm" variant="outline" @click="bulkReactivate"><PlayCircle class="h-4 w-4" /> Reactivate</Button>
          <Button size="sm" variant="destructive" @click="bulkSuspend"><PauseCircle class="h-4 w-4" /> Suspend</Button>
        </div>
      </div>

      <div v-if="loading" class="space-y-2">
        <Skeleton v-for="n in 5" :key="n" class="h-14 w-full" />
      </div>

      <Card v-else-if="filtered.length === 0">
        <EmptyState title="No websites match this filter" description="Change the filter or add websites first." />
      </Card>

      <Card v-else>
        <CardContent class="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead class="w-10">
                  <input type="checkbox" :checked="selectedIds.length === filtered.length && filtered.length > 0" @change="selectedIds = $event.target.checked ? filtered.map(e => e.websiteId) : []" />
                </TableHead>
                <TableHead>Website</TableHead>
                <TableHead>Status</TableHead>
                <TableHead class="hidden md:table-cell">Start Date</TableHead>
                <TableHead>Expiration</TableHead>
                <TableHead>Days Left</TableHead>
                <TableHead class="hidden lg:table-cell">Grace</TableHead>
                <TableHead class="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <tr v-for="exp in filtered" :key="exp.websiteId" class="transition-colors hover:bg-muted/50">
                <TableCell>
                  <input type="checkbox" :checked="selectedIds.includes(exp.websiteId)" @change="toggleSelect(exp.websiteId)" />
                </TableCell>
                <TableCell class="font-medium">{{ websiteMap.get(exp.websiteId) || exp.websiteId }}</TableCell>
                <TableCell>
                  <Badge :variant="statusVariant(exp.status)">{{ exp.status }}</Badge>
                </TableCell>
                <TableCell class="hidden text-sm text-muted-foreground md:table-cell">
                  {{ new Date(exp.startDate).toLocaleDateString() }}
                </TableCell>
                <TableCell class="text-sm">
                  {{ exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : 'Unlimited' }}
                </TableCell>
                <TableCell>
                  <span :class="daysRemainingClass(exp)">{{ formatDays(exp) }}</span>
                </TableCell>
                <TableCell class="hidden text-sm text-muted-foreground lg:table-cell">{{ exp.gracePeriodDays }}d</TableCell>
                <TableCell class="text-right">
                  <div class="flex justify-end gap-1">
                    <Button variant="ghost" size="sm" title="Extend" @click="extendTarget = exp; extendDays = 30">
                      <Plus class="h-4 w-4 text-success" />
                    </Button>
                    <Button
                      v-if="exp.status === 'suspended'"
                      variant="ghost"
                      size="sm"
                      title="Reactivate"
                      @click="handleReactivate(exp)"
                    >
                      <PlayCircle class="h-4 w-4 text-success" />
                    </Button>
                    <Button
                      v-else
                      variant="ghost"
                      size="sm"
                      title="Suspend"
                      @click="suspendTarget = exp"
                    >
                      <PauseCircle class="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </tr>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </template>

    <!-- Extend dialog -->
    <Dialog :open="!!extendTarget" @update:open="extendTarget = null">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>Extend: {{ extendTarget ? websiteMap.get(extendTarget.websiteId) : '' }}</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div>
            <Label>Extend By</Label>
            <Select v-model="extendDays">
              <SelectTrigger class="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="p in EXPIRATION_PRESETS" :key="p.days" :value="p.days">{{ p.label }}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="extendTarget = null">Cancel</Button>
          <Button @click="handleExtend">Extend {{ extendDays }} Days</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Suspend confirm -->
    <ConfirmDialog
      :open="!!suspendTarget"
      title="Suspend website?"
      :description="`The suspension page will be served for ${suspendTarget ? websiteMap.get(suspendTarget.websiteId) : ''}. Files and databases are preserved.`"
      confirm-label="Suspend"
      @update:open="suspendTarget = null"
      @confirm="handleSuspend"
    />
  </div>
</template>
