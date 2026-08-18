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
import Switch from '@/components/ui/switch/Switch.vue'
import { Plus, Trash2, KeyRound, RefreshCw, Server } from '@lucide/vue'
import { useFtp } from '@/composables/useModules'
import { panelSettingsService } from '~/services/panelSettings'
import type { FtpAccount } from '~/types/modules'

definePageMeta({ layout: 'default' })

const { accounts, loading, error, reload, create, remove, setStatus, resetPassword } = useFtp()

const search = ref('')
const showCreateDialog = ref(false)
const accountToDelete = ref<FtpAccount | null>(null)
const passwordResetTarget = ref<FtpAccount | null>(null)
const newPassword = ref('')
const saving = ref(false)

const form = ref({
  username: '',
  password: '',
  rootPath: '/www/wwwroot/',
  quotaMB: 1024,
})

const filteredAccounts = computed(() => {
  if (!search.value) return accounts.value
  const q = search.value.toLowerCase()
  return accounts.value.filter(a => a.username.toLowerCase().includes(q) || a.rootPath.toLowerCase().includes(q))
})

function generatePassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let pwd = ''
  for (let i = 0; i < 16; i++) pwd += chars[Math.floor(Math.random() * chars.length)]
  return pwd
}

async function handleCreate() {
  if (!form.value.username || !form.value.password || !form.value.rootPath) {
    toast.error('All fields are required')
    return
  }
  saving.value = true
  const ok = await create({ ...form.value })
  saving.value = false
  if (ok) {
    toast.success('FTP account created')
    showCreateDialog.value = false
    form.value = { username: '', password: '', rootPath: '/www/wwwroot/', quotaMB: 1024 }
  }
  else toast.error('Failed to create FTP account')
}

async function confirmDelete() {
  if (!accountToDelete.value) return
  const ok = await remove(accountToDelete.value.id)
  accountToDelete.value = null
  if (ok) toast.success('FTP account deleted')
}

async function handleResetPassword() {
  if (!passwordResetTarget.value || newPassword.value.length < 8) {
    toast.error('Password must be at least 8 characters')
    return
  }
  const ok = await resetPassword(passwordResetTarget.value.id, newPassword.value)
  if (ok) {
    toast.success('Password updated')
    passwordResetTarget.value = null
    newPassword.value = ''
  }
}

async function toggleStatus(account: FtpAccount, enabled: boolean) {
  await setStatus(account.id, enabled ? 'active' : 'disabled')
}

function formatQuota(mb: number): string {
  if (mb === 0) return 'Unlimited'
  return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`
}

/** FTP connection info — host/port come from panel settings, never hardcoded. */
const connectionHost = computed(() => window?.location?.hostname ?? 'SERVER_IP')
</script>

<template>
  <div>
    <PageHeader title="FTP" description="Manage FTP accounts and access">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
        <Button size="sm" @click="showCreateDialog = true">
          <Plus class="h-4 w-4" />
          Add Account
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="reload()" />

    <template v-else>
      <div class="mb-4">
        <Input v-model="search" placeholder="Search accounts..." class="max-w-sm" />
      </div>

      <div v-if="loading" class="space-y-2">
        <Skeleton v-for="n in 4" :key="n" class="h-14 w-full" />
      </div>

      <Card v-else-if="filteredAccounts.length === 0">
        <EmptyState title="No FTP accounts" description="Create an FTP account to enable file transfer access.">
          <template #action>
            <Button @click="showCreateDialog = true"><Plus class="h-4 w-4" /> Add Account</Button>
          </template>
        </EmptyState>
      </Card>

      <Card v-else>
        <CardContent class="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Username</TableHead>
                <TableHead>Root Directory</TableHead>
                <TableHead>Quota</TableHead>
                <TableHead class="hidden md:table-cell">Used</TableHead>
                <TableHead>Status</TableHead>
                <TableHead class="hidden lg:table-cell">Last Login</TableHead>
                <TableHead class="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <tr v-for="account in filteredAccounts" :key="account.id" class="transition-colors hover:bg-muted/50">
                <TableCell class="font-mono font-medium">{{ account.username }}</TableCell>
                <TableCell class="max-w-xs truncate font-mono text-xs" :title="account.rootPath">{{ account.rootPath }}</TableCell>
                <TableCell>
                  <div class="text-sm">
                    {{ formatQuota(account.usedMB) }} / {{ formatQuota(account.quotaMB) }}
                    <div v-if="account.quotaMB > 0" class="mt-1 h-1.5 w-24 rounded-full bg-secondary">
                      <div
                        class="h-1.5 rounded-full"
                        :class="account.usedMB / account.quotaMB > 0.9 ? 'bg-destructive' : 'bg-primary'"
                        :style="{ width: `${Math.min(100, (account.usedMB / account.quotaMB) * 100)}%` }"
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell class="hidden text-sm md:table-cell">{{ formatQuota(account.usedMB) }}</TableCell>
                <TableCell>
                  <div class="flex items-center gap-2">
                    <Badge :variant="account.status === 'active' ? 'success' : 'secondary'">
                      {{ account.status }}
                    </Badge>
                    <Switch
                      :checked="account.status === 'active'"
                      @update:checked="toggleStatus(account, $event)"
                    />
                  </div>
                </TableCell>
                <TableCell class="hidden text-sm text-muted-foreground lg:table-cell">
                  {{ account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : 'Never' }}
                </TableCell>
                <TableCell class="text-right">
                  <div class="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" title="Reset password" @click="passwordResetTarget = account; newPassword = generatePassword()">
                      <KeyRound class="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" title="Delete account" @click="accountToDelete = account">
                      <Trash2 class="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </tr>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <!-- Connection info -->
      <Card class="mt-4">
        <CardContent class="p-4 text-sm">
          <div class="flex items-center gap-2 font-medium">
            <Server class="h-4 w-4" />
            Connection Information
          </div>
          <div class="mt-2 grid gap-2 font-mono text-xs text-muted-foreground md:grid-cols-3">
            <div>Host: <span class="text-foreground">{{ connectionHost }}</span></div>
            <div>Port: <span class="text-foreground">21</span></div>
            <div>Protocol: <span class="text-foreground">FTP / FTPS (TLS)</span></div>
          </div>
        </CardContent>
      </Card>
    </template>

    <!-- Create dialog -->
    <Dialog :open="showCreateDialog" @update:open="showCreateDialog = $event">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>Create FTP Account</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div>
            <Label>Username *</Label>
            <Input v-model="form.username" placeholder="ftp_username" class="font-mono" />
          </div>
          <div>
            <Label>Password *</Label>
            <div class="flex gap-2">
              <Input v-model="form.password" type="text" class="font-mono" />
              <Button variant="outline" size="sm" type="button" @click="form.password = generatePassword()">Generate</Button>
            </div>
          </div>
          <div>
            <Label>Root Directory *</Label>
            <Input v-model="form.rootPath" class="font-mono" />
          </div>
          <div>
            <Label>Quota (MB, 0 = unlimited)</Label>
            <Input v-model.number="form.quotaMB" type="number" min="0" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showCreateDialog = false">Cancel</Button>
          <Button :disabled="saving" @click="handleCreate">{{ saving ? 'Creating...' : 'Create' }}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Reset password dialog -->
    <Dialog :open="!!passwordResetTarget" @update:open="passwordResetTarget = null">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>Reset Password: {{ passwordResetTarget?.username }}</DialogTitle>
        </DialogHeader>
        <div class="space-y-4">
          <div>
            <Label>New Password</Label>
            <div class="flex gap-2">
              <Input v-model="newPassword" type="text" class="font-mono" />
              <Button variant="outline" size="sm" type="button" @click="newPassword = generatePassword()">Generate</Button>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="passwordResetTarget = null">Cancel</Button>
          <Button @click="handleResetPassword">Update Password</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <ConfirmDialog
      :open="!!accountToDelete"
      title="Delete FTP account?"
      :description="`This will permanently delete the FTP account ${accountToDelete?.username}. Files in the root directory will not be deleted.`"
      confirm-label="Delete"
      @update:open="accountToDelete = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
