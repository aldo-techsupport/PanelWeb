<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Tabs from '@/components/ui/tabs/Tabs.vue'
import TabsList from '@/components/ui/tabs/TabsList.vue'
import TabsTrigger from '@/components/ui/tabs/TabsTrigger.vue'
import TabsContent from '@/components/ui/tabs/TabsContent.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogFooter from '@/components/ui/dialog/DialogFooter.vue'
import { Mail, Plus, Trash2, RefreshCw } from '@lucide/vue'
import { mailService } from '~/services/mail'
import type { MailDomain, MailAccount, MailQueueItem, MailSettings } from '~/types/modules'

definePageMeta({ layout: 'default' })

const activeTab = ref('domains')
const loading = ref(true)
const domains = ref<MailDomain[]>([])
const accounts = ref<MailAccount[]>([])
const queue = ref<MailQueueItem[]>([])
const settings = ref<MailSettings | null>(null)

const showDomainDialog = ref(false)
const showAccountDialog = ref(false)
const domainToDelete = ref<MailDomain | null>(null)
const saving = ref(false)

const domainForm = ref({ domain: '', quotaMB: 5120 })
const accountForm = ref({ domainId: '', address: '', password: '', quotaMB: 1024 })

const domainMap = computed(() => {
  const map = new Map<string, string>()
  for (const d of domains.value) map.set(d.id, d.domain)
  return map
})

async function loadAll() {
  loading.value = true
  try {
    const [d, a, q, s] = await Promise.all([
      mailService.listDomains(),
      mailService.listAccounts(),
      mailService.listQueue(),
      mailService.getSettings(),
    ])
    domains.value = d
    accounts.value = a
    queue.value = q
    settings.value = s
  }
  finally {
    loading.value = false
  }
}

onMounted(loadAll)

async function createDomain() {
  if (!domainForm.value.domain) {
    toast.error('Domain is required')
    return
  }
  saving.value = true
  try {
    await mailService.createDomain(domainForm.value.domain, domainForm.value.quotaMB)
    toast.success('Mail domain created', { description: 'DKIM/SPF records are available in DNS settings.' })
    showDomainDialog.value = false
    domainForm.value = { domain: '', quotaMB: 5120 }
    await loadAll()
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Failed to create domain')
  }
  finally {
    saving.value = false
  }
}

async function createAccount() {
  if (!accountForm.value.domainId || !accountForm.value.address || !accountForm.value.password) {
    toast.error('All fields are required')
    return
  }
  saving.value = true
  try {
    await mailService.createAccount(accountForm.value.domainId, accountForm.value.address, accountForm.value.password, accountForm.value.quotaMB)
    toast.success('Mailbox created')
    showAccountDialog.value = false
    accountForm.value = { domainId: '', address: '', password: '', quotaMB: 1024 }
    await loadAll()
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Failed to create account')
  }
  finally {
    saving.value = false
  }
}

async function confirmDeleteDomain() {
  if (!domainToDelete.value) return
  await mailService.deleteDomain(domainToDelete.value.id)
  toast.success('Mail domain deleted')
  domainToDelete.value = null
  await loadAll()
}

async function deleteQueueItem(item: MailQueueItem) {
  await mailService.deleteQueueItem(item.id)
  toast.success('Queue item removed')
  await loadAll()
}

async function flushQueue() {
  const count = await mailService.flushQueue()
  toast.success(`Queue flushed (${count} messages)`)
  await loadAll()
}

async function saveSettings() {
  if (!settings.value) return
  saving.value = true
  try {
    await mailService.updateSettings(settings.value)
    toast.success('Mail settings saved')
  }
  finally {
    saving.value = false
  }
}

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024).toFixed(0)} KB`
}
</script>

<template>
  <div>
    <PageHeader title="Mail Server" description="Postfix/Dovecot mail management">
      <template #actions>
        <Button variant="outline" size="sm" @click="loadAll()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
      </template>
    </PageHeader>

    <Tabs v-model="activeTab">
      <TabsList class="mb-4">
        <TabsTrigger value="domains">Domains</TabsTrigger>
        <TabsTrigger value="accounts">Mailboxes</TabsTrigger>
        <TabsTrigger value="queue">Queue ({{ queue.length }})</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <!-- DOMAINS TAB -->
      <TabsContent value="domains">
        <div class="mb-3 flex justify-end">
          <Button size="sm" @click="showDomainDialog = true">
            <Plus class="h-4 w-4" />
            Add Mail Domain
          </Button>
        </div>
        <Card v-if="!loading">
          <CardContent class="overflow-x-auto p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Domain</TableHead>
                  <TableHead>Mailboxes</TableHead>
                  <TableHead class="hidden md:table-cell">Quota</TableHead>
                  <TableHead class="hidden lg:table-cell">DKIM</TableHead>
                  <TableHead class="hidden lg:table-cell">SPF</TableHead>
                  <TableHead class="hidden lg:table-cell">DMARC</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead class="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <tr v-for="d in domains" :key="d.id" class="transition-colors hover:bg-muted/50">
                  <TableCell>
                    <div class="flex items-center gap-2 font-medium">
                      <Mail class="h-4 w-4 text-primary" />
                      {{ d.domain }}
                    </div>
                  </TableCell>
                  <TableCell>{{ d.accountCount }}</TableCell>
                  <TableCell class="hidden md:table-cell">{{ d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB` }}</TableCell>
                  <TableCell class="hidden lg:table-cell">
                    <Badge :variant="d.dkimEnabled ? 'success' : 'secondary'">{{ d.dkimEnabled ? 'On' : 'Off' }}</Badge>
                  </TableCell>
                  <TableCell class="hidden lg:table-cell">
                    <Badge :variant="d.spfEnabled ? 'success' : 'secondary'">{{ d.spfEnabled ? 'On' : 'Off' }}</Badge>
                  </TableCell>
                  <TableCell class="hidden lg:table-cell">
                    <Badge :variant="d.dmarcEnabled ? 'success' : 'secondary'">{{ d.dmarcEnabled ? 'On' : 'Off' }}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge :variant="d.status === 'active' ? 'success' : 'secondary'">{{ d.status }}</Badge>
                  </TableCell>
                  <TableCell class="text-right">
                    <Button variant="ghost" size="icon-sm" @click="domainToDelete = d">
                      <Trash2 class="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </tr>
              </TableBody>
            </Table>
            <EmptyState v-if="domains.length === 0" title="No mail domains" description="Add a domain to start creating mailboxes." />
          </CardContent>
        </Card>
        <Skeleton v-else class="h-64 w-full" />
      </TabsContent>

      <!-- ACCOUNTS TAB -->
      <TabsContent value="accounts">
        <div class="mb-3 flex justify-end">
          <Button size="sm" :disabled="domains.length === 0" @click="showAccountDialog = true">
            <Plus class="h-4 w-4" />
            Add Mailbox
          </Button>
        </div>
        <Card v-if="!loading">
          <CardContent class="overflow-x-auto p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Address</TableHead>
                  <TableHead class="hidden md:table-cell">Quota Usage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead class="hidden lg:table-cell">Last Login</TableHead>
                  <TableHead class="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <tr v-for="a in accounts" :key="a.id" class="transition-colors hover:bg-muted/50">
                  <TableCell class="font-mono font-medium">{{ a.address }}@{{ domainMap.get(a.domainId) }}</TableCell>
                  <TableCell class="hidden md:table-cell">
                    <div class="text-sm">{{ a.usedMB }} / {{ a.quotaMB }} MB</div>
                    <div class="mt-1 h-1.5 w-24 rounded-full bg-secondary">
                      <div
                        class="h-1.5 rounded-full"
                        :class="a.usedMB / a.quotaMB > 0.9 ? 'bg-destructive' : 'bg-primary'"
                        :style="{ width: `${Math.min(100, (a.usedMB / a.quotaMB) * 100)}%` }"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge :variant="a.status === 'active' ? 'success' : 'secondary'">{{ a.status }}</Badge>
                  </TableCell>
                  <TableCell class="hidden text-sm text-muted-foreground lg:table-cell">
                    {{ a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : 'Never' }}
                  </TableCell>
                  <TableCell class="text-right">
                    <Button variant="ghost" size="icon-sm" @click="toast.info('Password reset', { description: 'Reset flow available when backend connects.' })">
                      <RefreshCw class="h-4 w-4" />
                    </Button>
                  </TableCell>
                </tr>
              </TableBody>
            </Table>
            <EmptyState v-if="accounts.length === 0" title="No mailboxes" description="Create a mailbox for one of your mail domains." />
          </CardContent>
        </Card>
        <Skeleton v-else class="h-64 w-full" />
      </TabsContent>

      <!-- QUEUE TAB -->
      <TabsContent value="queue">
        <div class="mb-3 flex justify-end">
          <Button variant="destructive" size="sm" :disabled="queue.length === 0" @click="flushQueue">
            <Trash2 class="h-4 w-4" />
            Flush Queue
          </Button>
        </div>
        <Card v-if="!loading">
          <CardContent class="overflow-x-auto p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead class="hidden md:table-cell">Subject</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead class="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <tr v-for="q in queue" :key="q.id" class="transition-colors hover:bg-muted/50">
                  <TableCell class="font-mono text-sm">{{ q.from }}</TableCell>
                  <TableCell class="font-mono text-sm">{{ q.to }}</TableCell>
                  <TableCell class="hidden max-w-xs truncate md:table-cell">{{ q.subject }}</TableCell>
                  <TableCell class="text-sm">{{ formatSize(q.size) }}</TableCell>
                  <TableCell>
                    <Badge :variant="q.status === 'queued' ? 'secondary' : q.status === 'sending' ? 'success' : q.status === 'deferred' ? 'warning' : 'destructive'">
                      {{ q.status }}
                    </Badge>
                  </TableCell>
                  <TableCell class="text-right">
                    <Button variant="ghost" size="icon-sm" @click="deleteQueueItem(q)">
                      <Trash2 class="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </tr>
              </TableBody>
            </Table>
            <EmptyState v-if="queue.length === 0" title="Queue is empty" description="No messages waiting for delivery." />
          </CardContent>
        </Card>
        <Skeleton v-else class="h-64 w-full" />
      </TabsContent>

      <!-- SETTINGS TAB -->
      <TabsContent value="settings">
        <Card v-if="settings">
          <CardContent class="space-y-6 p-5">
            <div class="grid gap-6 md:grid-cols-3">
              <div class="flex items-center justify-between">
                <div>
                  <Label>SMTP</Label>
                  <p class="text-xs text-muted-foreground">Port {{ settings.smtpPort }} / {{ settings.smtpsPort }} (TLS)</p>
                </div>
                <Switch :checked="settings.smtpEnabled" @update:checked="settings!.smtpEnabled = $event" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <Label>IMAP</Label>
                  <p class="text-xs text-muted-foreground">Port {{ settings.imapPort }} / {{ settings.imapsPort }} (TLS)</p>
                </div>
                <Switch :checked="settings.imapEnabled" @update:checked="settings!.imapEnabled = $event" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <Label>POP3</Label>
                  <p class="text-xs text-muted-foreground">Port {{ settings.pop3Port }} / {{ settings.pop3sPort }} (TLS)</p>
                </div>
                <Switch :checked="settings.pop3Enabled" @update:checked="settings!.pop3Enabled = $event" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <Label>Anti-Spam (Rspamd)</Label>
                  <p class="text-xs text-muted-foreground">Spam filtering and greylisting</p>
                </div>
                <Switch :checked="settings.antiSpamEnabled" @update:checked="settings!.antiSpamEnabled = $event" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <Label>TLS/SSL</Label>
                  <p class="text-xs text-muted-foreground">Encrypted connections only</p>
                </div>
                <Switch :checked="settings.tlsEnabled" @update:checked="settings!.tlsEnabled = $event" />
              </div>
              <div>
                <Label>Max Message Size (MB)</Label>
                <Input v-model.number="settings.maxMessageSizeMB" type="number" min="1" class="mt-1" />
              </div>
            </div>
            <div class="flex justify-end">
              <Button :disabled="saving" @click="saveSettings">
                {{ saving ? 'Saving...' : 'Save Settings' }}
              </Button>
            </div>
          </CardContent>
        </Card>
        <Skeleton v-else class="h-64 w-full" />
      </TabsContent>
    </Tabs>

    <!-- Add domain dialog -->
    <Dialog :open="showDomainDialog" @update:open="showDomainDialog = $event">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>Add Mail Domain</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div>
            <Label>Domain *</Label>
            <Input v-model="domainForm.domain" placeholder="example.com" class="font-mono" />
          </div>
          <div>
            <Label>Total Quota (MB)</Label>
            <Input v-model.number="domainForm.quotaMB" type="number" min="0" />
          </div>
          <p class="text-xs text-muted-foreground">
            DKIM keys will be generated automatically. Add the SPF, DKIM and DMARC records to DNS for delivery.
          </p>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showDomainDialog = false">Cancel</Button>
          <Button :disabled="saving" @click="createDomain">{{ saving ? 'Creating...' : 'Create' }}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Add account dialog -->
    <Dialog :open="showAccountDialog" @update:open="showAccountDialog = $event">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>Create Mailbox</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div>
            <Label>Domain *</Label>
            <select v-model="accountForm.domainId" class="w-full rounded-md border bg-background px-3 py-2 text-sm">
              <option value="" disabled>Select domain</option>
              <option v-for="d in domains" :key="d.id" :value="d.id">{{ d.domain }}</option>
            </select>
          </div>
          <div>
            <Label>Mailbox Name *</Label>
            <Input v-model="accountForm.address" placeholder="info" class="font-mono" />
          </div>
          <div>
            <Label>Password *</Label>
            <Input v-model="accountForm.password" type="password" />
          </div>
          <div>
            <Label>Quota (MB)</Label>
            <Input v-model.number="accountForm.quotaMB" type="number" min="0" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showAccountDialog = false">Cancel</Button>
          <Button :disabled="saving" @click="createAccount">{{ saving ? 'Creating...' : 'Create' }}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <ConfirmDialog
      :open="!!domainToDelete"
      title="Delete mail domain?"
      :description="`All mailboxes and aliases for ${domainToDelete?.domain} will be removed.`"
      confirm-label="Delete"
      @update:open="domainToDelete = null"
      @confirm="confirmDeleteDomain"
    />
  </div>
</template>
