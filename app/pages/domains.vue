<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Table from '@/components/ui/table/Table.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogTrigger from '@/components/ui/dialog/DialogTrigger.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import DialogFooter from '@/components/ui/dialog/DialogFooter.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Label from '@/components/ui/label/Label.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import { Globe, Plus, Search, ExternalLink, Trash2 } from '@lucide/vue'
import { useDomains } from '~/composables/useDomains'
import type { DomainType } from '~/types'
definePageMeta({ layout: 'default' })

const { domains, loading, error, reload, createDomain, deleteDomain } = useDomains()

// Create domain dialog state
const openCreateDialog = ref(false)
const domainName = ref('')
const domainAliasOf = ref('')
const domainType = ref<DomainType>('domain')

async function handleCreate() {
  if (!domainName.value) return
  await createDomain({
    name: domainName.value,
    type: domainType.value,
    aliasOf: domainType.value === 'alias' ? domainAliasOf.value : undefined,
  })
  openCreateDialog.value = false
  domainName.value = ''
  domainAliasOf.value = ''
}

async function handleDelete(id: string) {
  if (confirm('Are you sure you want to delete this domain?')) {
    await deleteDomain(id)
  }
}
</script>

<template>
  <div>
    <PageHeader title="Domains" description="Manage websites, subdomains and redirects">
      <template #actions>
        <Button @click="openCreateDialog = true">
          <Plus class="h-4 w-4" />
          Add Domain
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="reload()" />

    <Card v-else class="space-y-4">
      <CardContent>
        <div v-if="loading" class="space-y-4 text-center py-8 text-muted-foreground">Loading domains...</div>
        <Table v-else-if="domains.length > 0">
          <TableHeader>
            <TableRow>
              <TableHead>Domain</TableHead>
              <TableHead>Type</TableHead>
              <TableHead class="hidden md:table-cell">SSL</TableHead>
              <TableHead class="hidden lg:table-cell">Created</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="d in domains" :key="d.id">
              <TableCell>
                <div class="flex items-center gap-2">
                  <span class="font-medium">{{ d.name }}</span>
                  <NuxtLink v-if="d.type === 'domain'" :to="`https://${d.name}`" target="_blank" class="text-muted-foreground hover:text-foreground">
                    <ExternalLink class="h-3.5 w-3.5" />
                  </NuxtLink>
                </div>
              </TableCell>
              <TableCell><Badge variant="secondary">{{ d.type }}</Badge></TableCell>
              <TableCell class="hidden md:table-cell">
                <StatusBadge :status="d.ssl" />
              </TableCell>
              <TableCell class="hidden lg:table-cell text-xs text-muted-foreground">
                {{ new Date(d.createdAt).toLocaleDateString() }}
              </TableCell>
              <TableCell class="text-right">
                <Button variant="ghost" size="icon-sm" @click="handleDelete(d.id)" title="Delete">
                  <Trash2 class="h-3.5 w-3.5 text-destructive" />
                </Button>
              </TableCell>
            </tr>
          </TableBody>
        </Table>

        <EmptyState v-else title="No domains yet" description="Add your first domain to get started">
          <template #action>
            <Button @click="openCreateDialog = true">
              <Plus class="h-4 w-4" />
              Add Domain
            </Button>
          </template>
        </EmptyState>
      </CardContent>
    </Card>

    <!-- Create Domain Dialog -->
    <Dialog v-model:open="openCreateDialog">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Domain</DialogTitle>
          <DialogDescription>Configure a new domain, subdomain or redirect.</DialogDescription>
        </DialogHeader>

        <div class="grid gap-4 py-4">
          <div class="grid gap-2">
            <Label>Type</Label>
            <Select v-model="domainType">
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="domain">Domain</SelectItem>
                <SelectItem value="subdomain">Subdomain</SelectItem>
                <SelectItem value="alias">Alias</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="grid gap-2">
            <Label>Domain Name</Label>
            <Input v-model="domainName" placeholder="example.com" autocomplete="off" />
          </div>

          <div v-if="domainType === 'alias'" class="grid gap-2">
            <Label>Alias Of</Label>
            <Input v-model="domainAliasOf" placeholder="oldsite.com → example.com" autocomplete="off" />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="openCreateDialog = false">Cancel</Button>
          <Button @click="handleCreate" :disabled="!domainName">Create Domain</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
