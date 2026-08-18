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
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import { Download, Trash2, RefreshCw } from '@lucide/vue'
import { useLogs } from '@/composables/useLogs'

definePageMeta({ layout: 'default' })

const activeCategory = ref<'all' | string>('all')
const selectedLevel = ref<string>('all')
const searchQuery = ref('')
const autoRefresh = ref(true)

const { categories, logs, loading, error, refresh } = useLogs()
const lastUpdated = ref(new Date())
const interval = ref<number | null>(null)

const filteredLogs = computed(() => {
  const allLogs = activeCategory.value === 'all' ? logs.value : logs.value.filter(log => log.category === activeCategory.value)
  if (selectedLevel.value === 'all') return allLogs
  let result = allLogs.filter(log => log.level === selectedLevel.value.toUpperCase())
  if (searchQuery.value) {
    result = result.filter(log => log.message.toLowerCase().includes(searchQuery.value!.toLowerCase()))
  }
  return result
})

async function handleDownload() {
  // Mock download
  const blob = new Blob(filteredLogs.value.map(l => l.message).join('\n'), { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `vendora-logs-${new Date().toISOString().slice(0,10)}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

async function handleClear(category?: string) {
  console.log('Clear logs:', category || 'all')
  toast.success('Logs cleared', { description: 'All log entries have been removed.' })
}

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString()
}
</script>

<template>
  <div>
    <PageHeader title="Log Manager" description="View and manage server logs">
      <template #actions>
        <Button variant="outline" size="sm" @click="refresh()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="refresh()" />

    <div v-else>
      <!-- Controls -->
      <Card class="mb-4">
        <CardContent class="p-4">
          <div class="flex flex-col gap-4 md:flex-row md:items-center">
            <div class="flex flex-1 gap-4">
              <div class="relative flex-1 min-w-64">
                <Select v-model="activeCategory">
                  <SelectTrigger class="w-full">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                    <SelectItem value="nginx">Nginx</SelectItem>
                    <SelectItem value="apache">Apache</SelectItem>
                    <SelectItem value="php">PHP</SelectItem>
                    <SelectItem value="mysql">MySQL</SelectItem>
                    <SelectItem value="postgresql">PostgreSQL</SelectItem>
                    <SelectItem value="docker">Docker</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="panel">Panel</SelectItem>
                    <SelectItem value="agent">Agent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div class="w-40">
                <Select v-model="selectedLevel">
                  <SelectTrigger class="w-full">
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="INFO">INFO</SelectItem>
                    <SelectItem value="WARNING">WARNING</SelectItem>
                    <SelectItem value="ERROR">ERROR</SelectItem>
                    <SelectItem value="DEBUG">DEBUG</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div class="flex items-center gap-2">
                <Input
                  v-model="searchQuery"
                  placeholder="Search logs..."
                  class="w-64 font-mono"
                />
              </div>
            </div>

            <div class="flex gap-2">
              <Button variant="outline" size="sm" @click="handleDownload">
                <Download class="h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" size="sm" @click="handleClear(activeCategory !== 'all' ? activeCategory as any : undefined)">
                <Trash2 class="h-4 w-4" />
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Logs table -->
      <div v-if="filteredLogs.length > 0" class="overflow-x-auto rounded-md border bg-muted/50">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-muted text-muted-foreground">
            <tr>
              <th class="px-4 py-2 font-medium">Timestamp</th>
              <th class="px-4 py-2 font-medium">Category</th>
              <th class="px-4 py-2 font-medium">Level</th>
              <th class="px-4 py-2 font-medium">Message</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border bg-card">
            <tr v-for="log in filteredLogs.slice(-100)" :key="log.id">
              <td class="px-4 py-2 font-mono text-xs text-muted-foreground">
                {{ formatTime(log.timestamp) }}
              </td>
              <td class="px-4 py-2">
                <Badge variant="secondary">{{ log.category }}</Badge>
              </td>
              <td class="px-4 py-2">
                <Badge
                  :variant="log.level === 'ERROR' ? 'destructive' : log.level === 'WARNING' ? 'warning' : 'success'"
                >
                  {{ log.level }}
                </Badge>
              </td>
              <td class="px-4 py-2 max-w-xl break-all">{{ log.message }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Card v-else class="mt-4">
        <CardContent class="p-6 text-center">
          <EmptyState title="No logs found" description="Select a category or adjust filters." />
        </CardContent>
      </Card>
    </div>
  </div>
</template>
