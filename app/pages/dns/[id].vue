<script setup lang="ts">
import { ref, computed, watch } from 'vue'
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
import { Plus, Trash2, Pencil, Download, RefreshCw, ArrowLeft, Copy } from '@lucide/vue'
import { useDns } from '@/composables/useDns'
import { dnsService } from '~/services/dns'
import type { DnsRecord, DnsRecordType } from '~/types/modules'

definePageMeta({ layout: 'default' })

const route = useRoute()
const zoneId = computed(() => route.params.id as string)

const { activeZone, records, loading, recordsLoading, error, loadZones, loadRecords, createRecord, updateRecord, deleteRecord, bulkDelete } = useDns()

const search = ref('')
const selectedIds = ref<string[]>([])
const showAddDialog = ref(false)
const editingRecord = ref<DnsRecord | null>(null)
const recordToDelete = ref<DnsRecord | null>(null)
const saving = ref(false)

const form = ref({
  type: 'A' as DnsRecordType,
  name: '',
  content: '',
  ttl: 3600,
  priority: null as number | null,
})

const filteredRecords = computed(() => {
  if (!search.value) return records.value
  const q = search.value.toLowerCase()
  return records.value.filter(r =>
    r.name.toLowerCase().includes(q)
    || r.content.toLowerCase().includes(q)
    || r.type.toLowerCase().includes(q),
  )
})

watch(zoneId, (id) => {
  if (id) loadRecords(id)
}, { immediate: true })

async function openAdd() {
  editingRecord.value = null
  form.value = { type: 'A', name: '', content: '', ttl: 3600, priority: null }
  showAddDialog.value = true
}

async function openEdit(record: DnsRecord) {
  editingRecord.value = record
  form.value = {
    type: record.type,
    name: record.name,
    content: record.content,
    ttl: record.ttl,
    priority: record.priority,
  }
  showAddDialog.value = true
}

async function saveRecord() {
  if (!form.value.name || !form.value.content) {
    toast.error('Name and content are required')
    return
  }
  saving.value = true
  const ok = editingRecord.value
    ? await updateRecord(editingRecord.value.id, { ...form.value }, zoneId.value)
    : await createRecord({ zoneId: zoneId.value, ...form.value })
  saving.value = false
  if (ok) {
    toast.success(editingRecord.value ? 'Record updated' : 'Record created')
    showAddDialog.value = false
  }
  else {
    toast.error('Operation failed')
  }
}

async function confirmDelete() {
  if (!recordToDelete.value) return
  const ok = await deleteRecord(recordToDelete.value.id, zoneId.value)
  recordToDelete.value = null
  if (ok) toast.success('Record deleted')
}

async function handleBulkDelete() {
  if (selectedIds.value.length === 0) return
  const ok = await bulkDelete(selectedIds.value, zoneId.value)
  if (ok) {
    toast.success(`${selectedIds.value.length} records deleted`)
    selectedIds.value = []
  }
}

async function handleExport() {
  try {
    const zoneFile = await dnsService.exportZone(zoneId.value)
    const blob = new Blob([zoneFile], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${activeZone.value?.domain ?? 'zone'}.zone.txt`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Zone exported')
  }
  catch {
    toast.error('Export failed')
  }
}

function toggleSelect(id: string) {
  const idx = selectedIds.value.indexOf(id)
  if (idx >= 0) selectedIds.value.splice(idx, 1)
  else selectedIds.value.push(id)
}

function toggleSelectAll() {
  if (selectedIds.value.length === filteredRecords.value.length) selectedIds.value = []
  else selectedIds.value = filteredRecords.value.map(r => r.id)
}

const needsPriority = computed(() => form.value.type === 'MX' || form.value.type === 'SRV')
</script>

<template>
  <div>
    <PageHeader :title="activeZone ? `DNS: ${activeZone.domain}` : 'DNS Zone'" description="Manage DNS records for this zone">
      <template #actions>
        <NuxtLink to="/dns">
          <Button variant="outline" size="sm">
            <ArrowLeft class="h-4 w-4" />
            All Zones
          </Button>
        </NuxtLink>
        <Button variant="outline" size="sm" @click="handleExport">
          <Download class="h-4 w-4" />
          Export
        </Button>
        <Button size="sm" @click="openAdd">
          <Plus class="h-4 w-4" />
          Add Record
        </Button>
      </template>
    </PageHeader>

    <!-- Zone info -->
    <Card v-if="activeZone" class="mb-4">
      <CardContent class="flex flex-wrap items-center gap-x-8 gap-y-2 p-4 text-sm">
        <div><span class="text-muted-foreground">Serial:</span> <span class="font-mono">{{ activeZone.serial }}</span></div>
        <div><span class="text-muted-foreground">Provider:</span> <Badge variant="secondary" class="capitalize">{{ activeZone.provider }}</Badge></div>
        <div><span class="text-muted-foreground">Nameservers:</span> <span class="font-mono text-xs">{{ activeZone.nameservers.join(', ') }}</span></div>
        <div>
          <span class="text-muted-foreground">Propagation:</span>
          <Badge :variant="activeZone.propagationStatus === 'propagated' ? 'success' : 'warning'" class="ml-1">
            {{ activeZone.propagationStatus }}
          </Badge>
        </div>
      </CardContent>
    </Card>

    <ErrorState v-if="error" :message="error" @retry="loadRecords(zoneId)" />

    <template v-else>
      <div class="mb-4 flex items-center justify-between gap-2">
        <Input v-model="search" placeholder="Search records..." class="max-w-sm" />
        <Button v-if="selectedIds.length > 0" variant="destructive" size="sm" @click="handleBulkDelete">
          <Trash2 class="h-4 w-4" />
          Delete {{ selectedIds.length }} selected
        </Button>
      </div>

      <div v-if="recordsLoading" class="space-y-2">
        <Skeleton v-for="n in 5" :key="n" class="h-12 w-full" />
      </div>

      <Card v-else-if="filteredRecords.length === 0">
        <EmptyState title="No DNS records" description="Add your first record to this zone.">
          <template #action>
            <Button @click="openAdd"><Plus class="h-4 w-4" /> Add Record</Button>
          </template>
        </EmptyState>
      </Card>

      <Card v-else>
        <CardContent class="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead class="w-10">
                  <input type="checkbox" :checked="selectedIds.length === filteredRecords.length && filteredRecords.length > 0" @change="toggleSelectAll" />
                </TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Content</TableHead>
                <TableHead>TTL</TableHead>
                <TableHead class="hidden md:table-cell">Priority</TableHead>
                <TableHead class="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <tr v-for="record in filteredRecords" :key="record.id" class="transition-colors hover:bg-muted/50">
                <TableCell>
                  <input type="checkbox" :checked="selectedIds.includes(record.id)" @change="toggleSelect(record.id)" />
                </TableCell>
                <TableCell><Badge variant="secondary">{{ record.type }}</Badge></TableCell>
                <TableCell class="font-mono text-sm">{{ record.name }}</TableCell>
                <TableCell class="max-w-xs truncate font-mono text-sm" :title="record.content">{{ record.content }}</TableCell>
                <TableCell class="font-mono text-sm">{{ record.ttl }}</TableCell>
                <TableCell class="hidden font-mono text-sm md:table-cell">{{ record.priority ?? '—' }}</TableCell>
                <TableCell class="text-right">
                  <div class="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" @click="openEdit(record)">
                      <Pencil class="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" @click="recordToDelete = record">
                      <Trash2 class="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </tr>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </template>

    <!-- Add/Edit Dialog -->
    <Dialog :open="showAddDialog" @update:open="showAddDialog = $event">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>{{ editingRecord ? 'Edit Record' : 'Add DNS Record' }}</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label>Type</Label>
              <Select v-model="form.type">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem v-for="t in ['A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'SRV', 'CAA']" :key="t" :value="t">{{ t }}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>TTL</Label>
              <Input v-model.number="form.ttl" type="number" min="60" />
            </div>
          </div>
          <div>
            <Label>Name</Label>
            <Input v-model="form.name" placeholder="@ or subdomain" />
          </div>
          <div>
            <Label>Content</Label>
            <Input v-model="form.content" placeholder="IP address, hostname, or text" class="font-mono" />
          </div>
          <div v-if="needsPriority">
            <Label>Priority</Label>
            <Input v-model.number="form.priority" type="number" min="0" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showAddDialog = false">Cancel</Button>
          <Button :disabled="saving" @click="saveRecord">
            {{ saving ? 'Saving...' : (editingRecord ? 'Update' : 'Create') }}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Delete confirmation -->
    <ConfirmDialog
      :open="!!recordToDelete"
      title="Delete DNS record?"
      :description="`This will remove the ${recordToDelete?.type} record for ${recordToDelete?.name}. This action cannot be undone.`"
      confirm-label="Delete"
      @update:open="recordToDelete = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
