<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import ToggleGroup from '@/components/ui/toggle-group/ToggleGroup.vue'
import ToggleGroupItem from '@/components/ui/toggle-group/ToggleGroupItem.vue'
import { Download, RefreshCw, Search } from '@lucide/vue'

const props = defineProps<{ site: Website }>()

const logType = ref<'access' | 'error'>('access')
const filter = ref('')

const accessLogs = ref([
  { ip: '192.168.1.24', time: '12/Jan/2026:09:14:02', method: 'GET', path: '/', status: 200, bytes: 6124, agent: 'Mozilla/5.0' },
  { ip: '192.168.1.24', time: '12/Jan/2026:09:14:03', method: 'GET', path: '/assets/app.js', status: 200, bytes: 219136, agent: 'Mozilla/5.0' },
  { ip: '203.0.113.7', time: '12/Jan/2026:09:14:22', method: 'GET', path: '/wp-login.php', status: 404, bytes: 162, agent: 'curl/8.5.0' },
  { ip: '198.51.100.33', time: '12/Jan/2026:09:15:10', method: 'GET', path: '/blog/hello-world', status: 200, bytes: 14388, agent: 'Googlebot/2.1' },
  { ip: '192.168.1.24', time: '12/Jan/2026:09:15:41', method: 'POST', path: '/api/contact', status: 201, bytes: 42, agent: 'Mozilla/5.0' },
])

const errorLogs = ref([
  { time: '2026/01/12 08:41:56', level: 'error', message: 'open() "/favicon.ico" failed (2: No such file or directory)' },
  { time: '2026/01/12 09:14:22', level: 'error', message: 'FastCGI sent in stderr: "Primary script unknown"' },
  { time: '2026/01/12 08:02:11', level: 'warn', message: 'an upstream response is buffered' },
])

const statusColor = (status: number) => {
  if (status >= 500) return 'destructive'
  if (status >= 400) return 'warning'
  if (status >= 300) return 'info'
  return 'success'
}
</script>

<template>
  <Card class="overflow-hidden p-0">
    <div class="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
      <ToggleGroup v-model="logType" type="single">
        <ToggleGroupItem value="access">Access Log</ToggleGroupItem>
        <ToggleGroupItem value="error">Error Log</ToggleGroupItem>
      </ToggleGroup>
      <div class="flex gap-2">
        <Button variant="outline" size="sm">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
        <Button variant="outline" size="sm">
          <Download class="h-4 w-4" />
          Download
        </Button>
      </div>
    </div>

    <!-- Access logs -->
    <div v-if="logType === 'access'" class="overflow-x-auto scrollbar-thin">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th class="px-4 py-2.5 font-medium">IP</th>
            <th class="px-4 py-2.5 font-medium">Time</th>
            <th class="px-4 py-2.5 font-medium">Method</th>
            <th class="px-4 py-2.5 font-medium">Path</th>
            <th class="px-4 py-2.5 font-medium">Status</th>
            <th class="px-4 py-2.5 font-medium">Size</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(log, i) in accessLogs" :key="i" class="border-b last:border-b-0 hover:bg-muted/50">
            <td class="px-4 py-2 font-mono text-xs">{{ log.ip }}</td>
            <td class="px-4 py-2 text-xs text-muted-foreground">{{ log.time }}</td>
            <td class="px-4 py-2">
              <Badge variant="outline">{{ log.method }}</Badge>
            </td>
            <td class="px-4 py-2 font-mono text-xs">{{ log.path }}</td>
            <td class="px-4 py-2">
              <Badge :variant="statusColor(log.status)">{{ log.status }}</Badge>
            </td>
            <td class="px-4 py-2 text-xs text-muted-foreground">{{ formatBytes(log.bytes) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Error logs -->
    <div v-else class="overflow-x-auto scrollbar-thin">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th class="px-4 py-2.5 font-medium">Time</th>
            <th class="px-4 py-2.5 font-medium">Level</th>
            <th class="px-4 py-2.5 font-medium">Message</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(log, i) in errorLogs" :key="i" class="border-b last:border-b-0 hover:bg-muted/50">
            <td class="px-4 py-2 text-xs text-muted-foreground">{{ log.time }}</td>
            <td class="px-4 py-2">
              <Badge :variant="log.level === 'error' ? 'destructive' : 'warning'">{{ log.level }}</Badge>
            </td>
            <td class="px-4 py-2 font-mono text-xs">{{ log.message }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </Card>
</template>
