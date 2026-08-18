<script setup lang="ts">
import { ref } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import { formatBytes, timeAgo } from '@/lib/format'
import { FolderOpen, Database, ShieldCheck, Activity, Play, Square, TerminalSquare, FileClock } from '@lucide/vue'

const props = defineProps<{ site: Website }>()

const stats = ref({
  monthlyVisits: 18_420,
  avgResponseMs: 182,
  bandwidthThisMonth: 6.1 * 1024 ** 3,
})
</script>

<template>
  <div class="grid gap-4">
    <!-- Quick stats -->
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Monthly Visits</CardTitle>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Activity class="h-4 w-4 text-primary" />
            <span class="text-2xl font-semibold">{{ stats.monthlyVisits.toLocaleString() }}</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Avg Response</CardTitle>
        </CardHeader>
        <CardContent>
          <span class="text-2xl font-semibold">{{ stats.avgResponseMs }} ms</span>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Bandwidth (month)</CardTitle>
        </CardHeader>
        <CardContent>
          <span class="text-2xl font-semibold">{{ formatBytes(stats.bandwidthThisMonth) }}</span>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-muted-foreground">Disk Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <span class="text-2xl font-semibold">{{ formatBytes(site.diskUsage) }}</span>
        </CardContent>
      </Card>
    </div>

    <!-- Configuration summary -->
    <div class="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3 text-sm">
          <div class="flex items-center justify-between border-b pb-2">
            <span class="text-muted-foreground">Document root</span>
            <code class="rounded bg-muted px-2 py-0.5 text-xs">{{ site.rootPath }}</code>
          </div>
          <div class="flex items-center justify-between border-b pb-2">
            <span class="text-muted-foreground">Web server</span>
            <span class="font-medium capitalize">{{ site.webServer }}</span>
          </div>
          <div class="flex items-center justify-between border-b pb-2">
            <span class="text-muted-foreground">PHP version</span>
            <span class="font-medium">{{ site.phpVersion ?? 'None' }}</span>
          </div>
          <div class="flex items-center justify-between border-b pb-2">
            <span class="text-muted-foreground">Database</span>
            <span class="font-medium">{{ site.databaseName ?? 'Not linked' }}</span>
          </div>
          <div class="flex items-center justify-between border-b pb-2">
            <span class="text-muted-foreground">SSL certificate</span>
            <StatusBadge :status="site.ssl" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-muted-foreground">Created</span>
            <span>{{ new Date(site.createdAt).toLocaleDateString() }}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent class="grid gap-2 sm:grid-cols-2">
          <Button variant="outline" class="justify-start">
            <FolderOpen class="h-4 w-4" />
            Open File Manager
          </Button>
          <Button variant="outline" class="justify-start">
            <TerminalSquare class="h-4 w-4" />
            View Access Logs
          </Button>
          <Button variant="outline" class="justify-start">
            <Database class="h-4 w-4" />
            Manage Database
          </Button>
          <Button variant="outline" class="justify-start">
            <ShieldCheck class="h-4 w-4" />
            SSL Certificates
          </Button>
          <Button v-if="site.status === 'running'" variant="outline" class="justify-start">
            <Square class="h-4 w-4" />
            Stop Website
          </Button>
          <Button v-else variant="success" class="justify-start">
            <Play class="h-4 w-4" />
            Start Website
          </Button>
          <Button variant="outline" class="justify-start">
            <FileClock class="h-4 w-4" />
            Create Backup
          </Button>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
