<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import { Plus, Trash2, RefreshCw, UserX, UserCheck } from '@lucide/vue'
import { usePlans } from '@/composables/useModules'
import { plansService } from '~/services/plans'
import type { HostingUser } from '~/types/modules'

definePageMeta({ layout: 'default' })

const { plans, users, loading, reload } = usePlans()
const search = ref('')
const userToDelete = ref<HostingUser | null>(null)

const planMap = computed(() => {
  const map = new Map<string, string>()
  for (const p of plans.value) map.set(p.id, p.name)
  return map
})

const filtered = computed(() => {
  if (!search.value) return users.value
  const q = search.value.toLowerCase()
  return users.value.filter(u => u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
})

async function toggleStatus(user: HostingUser) {
  const action = user.status === 'suspended' ? plansService.activateUser : plansService.suspendUser
  await action(user.id)
  toast.success(user.status === 'suspended' ? 'User activated' : 'User suspended')
  await reload()
}

async function confirmDelete() {
  if (!userToDelete.value) return
  await plansService.deleteUser(userToDelete.value.id)
  toast.success('User deleted')
  userToDelete.value = null
  await reload()
}

function formatStorage(mb: number): string {
  return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`
}
</script>

<template>
  <div>
    <PageHeader title="Users" description="Hosting account management">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
        <Button size="sm" @click="toast.info('User creation', { description: 'Full user creation flow connects to the backend API.' })">
          <Plus class="h-4 w-4" />
          Add User
        </Button>
      </template>
    </PageHeader>

    <div class="mb-4">
      <Input v-model="search" placeholder="Search users..." class="max-w-sm" />
    </div>

    <div v-if="loading" class="space-y-2">
      <Skeleton v-for="n in 4" :key="n" class="h-14 w-full" />
    </div>

    <Card v-else-if="filtered.length === 0">
      <EmptyState title="No users found" description="Create hosting accounts for your customers." />
    </Card>

    <Card v-else>
      <CardContent class="overflow-x-auto p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Username</TableHead>
              <TableHead class="hidden md:table-cell">Email</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead class="hidden lg:table-cell">Websites</TableHead>
              <TableHead class="hidden lg:table-cell">Storage</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="user in filtered" :key="user.id" class="transition-colors hover:bg-muted/50">
              <TableCell class="font-medium">{{ user.username }}</TableCell>
              <TableCell class="hidden text-sm text-muted-foreground md:table-cell">{{ user.email }}</TableCell>
              <TableCell><Badge variant="secondary">{{ planMap.get(user.planId) ?? '—' }}</Badge></TableCell>
              <TableCell class="hidden lg:table-cell">{{ user.websites }}</TableCell>
              <TableCell class="hidden text-sm lg:table-cell">{{ formatStorage(user.storageUsedMB) }}</TableCell>
              <TableCell>
                <Badge :variant="user.status === 'active' ? 'success' : user.status === 'suspended' ? 'destructive' : 'secondary'">
                  {{ user.status }}
                </Badge>
              </TableCell>
              <TableCell class="text-right">
                <div class="flex justify-end gap-1">
                  <Button variant="ghost" size="icon-sm" :title="user.status === 'suspended' ? 'Activate' : 'Suspend'" @click="toggleStatus(user)">
                    <UserCheck v-if="user.status === 'suspended'" class="h-4 w-4 text-success" />
                    <UserX v-else class="h-4 w-4 text-warning" />
                  </Button>
                  <Button variant="ghost" size="icon-sm" title="Delete" @click="userToDelete = user">
                    <Trash2 class="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </tr>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <ConfirmDialog
      :open="!!userToDelete"
      title="Delete user?"
      :description="`This will permanently delete ${userToDelete?.username} and all associated data.`"
      confirm-label="Delete"
      @update:open="userToDelete = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
