<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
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
import ErrorState from '@/components/shared/ErrorState.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import { Search, ArrowUpDown, Terminal, Flag, AlertCircle } from '@lucide/vue'
import { useProcesses } from '~/composables/useProcesses'
import type { ProcessStatus } from '~/types'
import { formatBytes, formatUptime } from '~/lib/format'

definePageMeta({ layout: 'default' })

const { processes, filteredProcesses, loading, error, searchQuery, sortField, sortDirection, reload, kill, terminate } = useProcesses()
const confirmDialog = ref(false)
const targetProcess = ref<null | { pid: number; name: string; action: 'kill' | 'terminate' }>(null)

async function openKill(pid: number, name: string) {
  targetProcess.value = { pid, name, action: 'kill' }
  confirmDialog.value = true
}

async function openTerminate(pid: number, name: string) {
  targetProcess.value = { pid, name, action: 'terminate' }
  confirmDialog.value = true
}

async function executeAction(): Promise<void> {
  if (!targetProcess.value) return
  const { pid, action } = targetProcess.value
  await (action === 'kill' ? kill(pid) : terminate(pid))
  confirmDialog.value = false
  targetProcess.value = null
}

function statusColor(status: ProcessStatus): string {
  switch (status) {
    case 'running': return 'bg-success text-green-700'
    case 'sleeping': return 'bg-info text-blue-700'
    case 'stopped': return 'bg-muted text-gray-700'
    default: return 'bg-destructive text-destructive-foreground'
  }
}
</script>

<template>
  <div>
    <PageHeader title="Processes" description="Monitor and manage running system processes">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          Refresh
        </Button>
      </template>
    </PageHeader>

    <div v-if="loading" class="space-y-4">
      <div class="grid grid-cols-[1fr_1fr_2fr_1fr] gap-4">
        <Skeleton v-for="n in 6" :key="n" class="h-12 w-full" />
      </div>
    </div>

    <ErrorState v-else-if="error" :message="error" @retry="reload()" />

    <Card v-else class="space-y-4">
      <CardContent>
        <!-- Search -->
        <div class="mb-4 flex items-center gap-2">
          <Search class="h-4 w-4 text-muted-foreground" />
          <Input
            v-model="searchQuery"
            placeholder="Search processes by name, user or command..."
            class="max-w-md"
          />
        </div>

        <!-- Filter info -->
        <div v-if="searchQuery" class="text-sm text-muted-foreground">
          Showing {{ filteredProcesses.length }} of {{ processes.length }} processes matching "{{ searchQuery }}"
        </div>

        <!-- Sort indicators -->
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="cursor-pointer hover:bg-accent" @click="sortField = 'pid'; sortDirection = sortDirection === 'asc' ? 'desc' : 'asc'">
                PID
                <ArrowUpDown v-if="sortField === 'pid'" class="ml-2 inline h-3.5 w-3.5" />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>User</TableHead>
              <TableHead class="hidden md:table-cell">CPU</TableHead>
              <TableHead class="hidden lg:table-cell">Memory</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Uptime</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="p in filteredProcesses" :key="p.pid">
              <TableCell class="font-mono text-sm">{{ p.pid }}</TableCell>
              <TableCell class="font-medium">{{ p.name }}</TableCell>
              <TableCell>{{ p.user }}</TableCell>
              <TableCell class="hidden md:table-cell">
                <Badge v-if="sortField === 'cpu'" variant="secondary">{{ p.cpu.toFixed(1) }}%</Badge>
                <span v-else class="text-muted-foreground">{{ p.cpu.toFixed(1) }}%</span>
              </TableCell>
              <TableCell class="hidden lg:table-cell font-mono text-sm">
                {{ formatBytes(p.memory) }}
              </TableCell>
              <TableCell>
                <Badge :variant="p.status === 'running' ? 'success' : 'muted'">
                  {{ p.status }}
                </Badge>
              </TableCell>
              <TableCell class="text-xs text-muted-foreground">
                {{ formatUptime(p.uptime) }}
              </TableCell>
              <TableCell class="text-right">
                <Button variant="ghost" size="icon-sm" @click="openKill(p.pid, p.name)" title="Send SIGTERM">
                  <Flag class="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon-sm" @click="openTerminate(p.pid, p.name)" title="Send SIGKILL">
                  <AlertCircle class="h-3.5 w-3.5 text-destructive" />
                </Button>
              </TableCell>
            </tr>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <ConfirmDialog
      v-model:open="confirmDialog"
      :title="`Kill process ${targetProcess?.name || ''}?`"
      :description="targetProcess ? `This will send ${targetProcess.action.toUpperCase()} signal to process &quot;${targetProcess.name}&quot; (PID: ${targetProcess.pid}). This may stop the application.` : ''"
      cancel-label="Cancel"
      :confirm-label="targetProcess?.action === 'kill' ? 'Kill' : 'Terminate'"
      @confirm="executeAction()"
    />
  </div>
</template>

<style scoped>
@keyframes spin-slow {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-180deg); }
}
.animate-spin-slow { animation: spin-slow 3s linear infinite; }
</style>
