<script setup lang="ts">
import { ref, computed } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import CreateSiteModal from '@/components/websites/CreateSiteModal.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import DropdownMenu from '@/components/ui/dropdown-menu/DropdownMenu.vue'
import DropdownMenuTrigger from '@/components/ui/dropdown-menu/DropdownMenuTrigger.vue'
import DropdownMenuContent from '@/components/ui/dropdown-menu/DropdownMenuContent.vue'
import DropdownMenuItem from '@/components/ui/dropdown-menu/DropdownMenuItem.vue'
import DropdownMenuSeparator from '@/components/ui/dropdown-menu/DropdownMenuSeparator.vue'
import Input from '@/components/ui/input/Input.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import { Plus, Search, Trash2, MoreHorizontal, Globe, FolderOpen, Database, ShieldCheck, ExternalLink, RefreshCw, Play, Square, Settings, FileText, Key } from '@lucide/vue'
import { useWebsites } from '@/composables/useWebsites'
import type { Website, WebsiteStatus } from '~/types'
import { formatBytes } from '~/lib/format'

definePageMeta({ layout: 'default' })

const { websites, filteredWebsites, loading, error, searchQuery, reload, remove, restart } = useWebsites()
const showCreate = ref(false)
const confirmDelete = ref<{ open: boolean; id: string; domain: string }>({ open: false, id: '', domain: '' })

function openDelete(id: string, domain: string) {
  confirmDelete.value = { open: true, id, domain }
}

async function handleDelete() {
  if (!confirmDelete.value.id) return
  await remove(confirmDelete.value.id)
  confirmDelete.value.open = false
}

async function handleRestart(id: string) {
  await restart(id)
}

function statusColor(status: WebsiteStatus): string {
  switch (status) {
    case 'running': return 'success'
    case 'stopped': return 'secondary'
    case 'error': return 'destructive'
    case 'provisioning': return 'warning'
    default: return 'muted'
  }
}

function sslBadgeVariant(ssl: Website['ssl']): 'success' | 'warning' | 'destructive' | 'muted' | 'secondary' {
  switch (ssl) {
    case 'active': return 'success'
    case 'expiring': return 'warning'
    case 'expired': return 'destructive'
    case 'none': return 'muted'
    default: return 'secondary'
  }
}
</script>

<template>
  <div>
    <PageHeader title="Websites" description="Manage your websites, SSL certificates and deployments">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': loading }" />
          Refresh
        </Button>
        <Button @click="showCreate = true">
          <Plus class="h-4 w-4" />
          Add Site
        </Button>
      </template>
    </PageHeader>

    <!-- Filters -->
    <Card class="mb-4">
      <CardContent class="p-4">
        <div class="flex flex-col gap-4 md:flex-row md:items-center">
          <div class="relative flex-1">
            <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              placeholder="Search by domain or path..."
              class="pl-9"
            />
          </div>
          <div class="flex gap-2">
            <Select v-model="searchQuery" class="w-32">
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="running">Running</SelectItem>
                <SelectItem value="stopped">Stopped</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Select v-model="searchQuery" class="w-32">
              <SelectTrigger>
                <SelectValue placeholder="All SSL" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All SSL</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="expiring">Expiring Soon</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="none">No SSL</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>

    <ErrorState v-if="error" :message="error" @retry="reload()" />

    <div v-else-if="loading" class="space-y-2">
      <Skeleton v-for="n in 6" :key="n" class="h-14 w-full" />
    </div>

    <Card v-else-if="filteredWebsites.length === 0">
      <EmptyState
        title="No websites found"
        :description="searchQuery ? `No websites match '${searchQuery}'` : 'Create your first website to get started.'"
      >
        <template #action>
          <Button @click="showCreate = true">
            <Plus class="h-4 w-4" />
            Add Site
          </Button>
        </template>
      </EmptyState>
    </Card>

    <Card v-else>
      <CardContent class="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Domain</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="hidden md:table-cell">Web Server</TableHead>
              <TableHead class="hidden md:table-cell">PHP</TableHead>
              <TableHead class="hidden lg:table-cell">SSL</TableHead>
              <TableHead class="hidden lg:table-cell">Database</TableHead>
              <TableHead class="hidden xl:table-cell">Backup</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="site in filteredWebsites" :key="site.id" class="hover:bg-muted/50 transition-colors">
              <TableCell class="font-medium">
                <div class="flex items-center gap-2">
                  <Globe class="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div class="flex items-center gap-2">
                      <NuxtLink :to="`/websites/${site.id}`" class="hover:underline">
                        {{ site.domain }}
                      </NuxtLink>
                      <NuxtLink
                        :to="`https://${site.domain}`"
                        target="_blank"
                        class="text-muted-foreground hover:text-foreground"
                        title="Open website"
                      >
                        <ExternalLink class="h-3 w-3" />
                      </NuxtLink>
                    </div>
                    <p class="text-xs text-muted-foreground">
                      {{ formatBytes(site.diskUsage) }} · {{ site.monthlyTraffic ? formatBytes(site.monthlyTraffic) : '0 B' }} traffic
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <StatusBadge :status="site.status" />
              </TableCell>

              <TableCell class="hidden md:table-cell">
                <Badge variant="secondary" class="font-mono text-xs">
                  {{ site.webServer.toUpperCase() }}
                </Badge>
              </TableCell>

              <TableCell class="hidden md:table-cell font-mono text-sm">
                {{ site.phpVersion ?? '—' }}
              </TableCell>

              <TableCell class="hidden lg:table-cell">
                <Badge :variant="sslBadgeVariant(site.ssl)">
                  {{ site.ssl === 'active' ? 'SSL Active' : site.ssl.toUpperCase() }}
                </Badge>
              </TableCell>

              <TableCell class="hidden lg:table-cell">
                <div class="flex items-center gap-1">
                  <Database class="h-3.5 w-3.5 text-muted-foreground" />
                  <span class="text-xs">
                    {{ site.databaseId ? site.databaseId.replace('db-', 'MySQL ') : 'No DB' }}
                  </span>
                </div>
              </TableCell>

              <TableCell class="hidden xl:table-cell">
                <Badge v-if="site.lastBackupAt" variant="success" class="text-xs">
                  ✓ Enabled
                </Badge>
                <Badge v-else variant="muted" class="text-xs">
                  Disabled
                </Badge>
              </TableCell>

              <TableCell class="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger as-child>
                    <Button variant="ghost" size="icon-sm">
                      <MoreHorizontal class="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" class="w-48">
                    <DropdownMenuItem @click="$router.push(`/websites/${site.id}`)">
                      <Settings class="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem @click="$router.push(`/files?path=${site.rootPath}`)">
                      <FolderOpen class="mr-2 h-4 w-4" />
                      Files
                    </DropdownMenuItem>
                    <DropdownMenuItem v-if="site.databaseId" @click="$router.push(`/databases/${site.databaseId}`)">
                      <Database class="mr-2 h-4 w-4" />
                      Database
                    </DropdownMenuItem>
                    <DropdownMenuItem @click="$router.push('/ssl')">
                      <ShieldCheck class="mr-2 h-4 w-4" />
                      SSL Certificate
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem v-if="site.status === 'running'" @click="handleRestart(site.id)">
                      <Square class="mr-2 h-4 w-4" />
                      Restart
                    </DropdownMenuItem>
                    <DropdownMenuItem v-else @click="handleRestart(site.id)">
                      <Play class="mr-2 h-4 w-4" />
                      Start
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem class="text-destructive focus:text-destructive" @click="openDelete(site.id, site.domain)">
                      <Trash2 class="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </tr>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <!-- Create Website Dialog -->
    <CreateSiteModal v-model:open="showCreate" @created="reload()" />

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model:open="confirmDelete.open"
      :title="`Delete website '${confirmDelete.domain}'?`"
      description="This action cannot be undone. All website files and databases will be removed."
      confirm-label="Delete"
      @confirm="handleDelete()"
    />
  </div>
</template>
