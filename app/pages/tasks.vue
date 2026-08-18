<script setup lang="ts">
import { ref, computed } from 'vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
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
import ErrorState from '@/components/shared/ErrorState.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { Activity, Clock, CheckCircle2, XCircle, PlayCircle, PauseCircle } from '@lucide/vue'
import { useTasks } from '@/composables/useTasks'

definePageMeta({ layout: 'default' })

const { tasks, loading, error, refresh, cancelTask, retryTask } = useTasks()

const filterTab = ref('all')

const filteredTasks = computed(() => {
  if (filterTab.value === 'all') return tasks.value
  if (filterTab.value === 'queued') return tasks.value.filter(t => t.status === 'queued')
  if (filterTab.value === 'running') return tasks.value.filter(t => t.status === 'running')
  if (filterTab.value === 'completed') return tasks.value.filter(t => t.status === 'completed')
  if (filterTab.value === 'failed') return tasks.value.filter(t => t.status === 'failed')
  if (filterTab.value === 'cancelled') return tasks.value.filter(t => t.status === 'cancelled')
  return tasks.value
})

const statusColor = (status: string) => {
  switch (status) {
    case 'running': return 'success'
    case 'queued': return 'warning'
    case 'completed': return 'success'
    case 'failed': return 'destructive'
    case 'cancelled': return 'secondary'
    default: return 'muted'
  }
}

async function handleCancel(task: any) {
  await cancelTask(task.id)
}

async function handleRetry(task: any) {
  await retryTask(task.id)
}
</script>

<template>
  <div>
    <PageHeader title="Tasks" description="Monitor background jobs and scheduled operations">
      <!-- Actions placeholder -->
    </PageHeader>

    <div class="mb-4 grid gap-4 md:grid-cols-5">
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Total</p>
            <Activity class="h-4 w-4 text-primary" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : tasks.length }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Running</p>
            <PlayCircle class="h-4 w-4 text-success" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : tasks.filter(t => t.status === 'running').length }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Queued</p>
            <Clock class="h-4 w-4 text-warning" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : tasks.filter(t => t.status === 'queued').length }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Completed</p>
            <CheckCircle2 class="h-4 w-4 text-muted-foreground" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : tasks.filter(t => t.status === 'completed').length }}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Failed</p>
            <XCircle class="h-4 w-4 text-destructive" />
          </div>
          <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : tasks.filter(t => t.status === 'failed').length }}</p>
        </CardContent>
      </Card>
    </div>

    <ErrorState v-if="error" :message="error" @retry="refresh()" />

    <Tabs v-model="filterTab" v-else-if="!loading">
      <div class="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="running">Running</TabsTrigger>
          <TabsTrigger value="queued">Queued</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
        </TabsList>
      </div>

      <CardContent v-if="filteredTasks.length > 0" class="overflow-x-auto p-0 mt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead class="hidden md:table-cell">Start Time</TableHead>
              <TableHead class="hidden lg:table-cell">Duration</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="task in filteredTasks" :key="task.id">
              <TableCell>
                <StatusBadge :status="statusColor(task.status)" />
              </TableCell>
              <TableCell class="font-mono text-xs uppercase">
                {{ task.type }}
              </TableCell>
              <TableCell class="font-medium">{{ task.name }}</TableCell>
              <TableCell>{{ task.user || '-' }}</TableCell>
              <TableCell>
                <div v-if="task.progress" class="flex items-center gap-2">
                  <div class="h-2 w-20 rounded-full bg-secondary">
                    <div
                      class="h-2 rounded-full bg-primary transition-all"
                      :style="{ width: `${task.progress}%` }"
                    />
                  </div>
                  <span class="text-xs tabular-nums">{{ task.progress }}%</span>
                </div>
                <span v-else class="text-sm text-muted-foreground">-</span>
              </TableCell>
              <TableCell class="hidden text-sm md:table-cell">
                {{ new Date(task.startedAt).toLocaleString() }}
              </TableCell>
              <TableCell class="hidden text-sm lg:table-cell">
                {{ task.duration ? `${task.duration}` : '-' }}
              </TableCell>
              <TableCell class="text-right">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  v-if="task.status === 'running'"
                  :disabled="task.canceling"
                  @click="handleCancel(task)"
                  title="Cancel task"
                >
                  <PauseCircle class="h-4 w-4 text-destructive" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  v-if="task.status === 'failed'"
                  :disabled="task.retrying"
                  @click="handleRetry(task)"
                  title="Retry task"
                >
                  <PlayCircle class="h-4 w-4 text-success" />
                </Button>
              </TableCell>
            </tr>
          </TableBody>
        </Table>
      </CardContent>

      <CardContent v-else class="p-6 text-center">
        <EmptyState title="No tasks found" description="Background jobs will appear here." />
      </CardContent>
    </Tabs>

    <div v-else class="space-y-2">
      <Skeleton v-for="n in 6" :key="n" class="h-12 w-full" />
    </div>
  </div>
</template>
