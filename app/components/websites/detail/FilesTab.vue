<script setup lang="ts">
import { ref } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import Button from '@/components/ui/button/Button.vue'
import { FolderOpen, FileText, Upload, Plus, RefreshCw } from '@lucide/vue'
import { formatBytes, timeAgo } from '@/lib/format'

const props = defineProps<{ site: Website }>()

// Per-site mock file listing rooted at the site's document root
const files = ref([
  { name: 'index.php', type: 'file', size: 412, modified: Date.now() - 3 * 3600_000, permissions: '-rw-r--r--' },
  { name: 'wp-config.php', type: 'file', size: 3189, modified: Date.now() - 21 * 86_400_000, permissions: '-rw-r--r--' },
  { name: '.htaccess', type: 'file', size: 418, modified: Date.now() - 90 * 86_400_000, permissions: '-rw-r--r--' },
  { name: 'wp-content', type: 'directory', size: 0, modified: Date.now() - 12 * 86_400_000, permissions: 'drwxr-xr-x' },
  { name: 'wp-admin', type: 'directory', size: 0, modified: Date.now() - 200 * 86_400_000, permissions: 'drwxr-xr-x' },
  { name: 'wp-includes', type: 'directory', size: 0, modified: Date.now() - 200 * 86_400_000, permissions: 'drwxr-xr-x' },
])

function relativeTime(ts: number): string {
  return timeAgo(new Date(ts).toISOString())
}
</script>

<template>
  <Card class="overflow-hidden p-0">
    <div class="flex items-center justify-between border-b p-4">
      <div>
        <p class="text-sm font-medium">Document root</p>
        <code class="text-xs text-muted-foreground">{{ site.rootPath }}</code>
      </div>
      <div class="flex gap-2">
        <Button variant="outline" size="sm">
          <Upload class="h-4 w-4" />
          Upload
        </Button>
        <Button variant="outline" size="sm">
          <Plus class="h-4 w-4" />
          New File
        </Button>
        <Button variant="outline" size="sm">
          <FolderOpen class="h-4 w-4" />
          New Folder
        </Button>
      </div>
    </div>

    <table class="w-full text-sm">
      <thead>
        <tr class="border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground">
          <th class="px-4 py-2.5 font-medium">Name</th>
          <th class="px-4 py-2.5 font-medium">Size</th>
          <th class="px-4 py-2.5 font-medium">Modified</th>
          <th class="px-4 py-2.5 font-medium">Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="file in files"
          :key="file.name"
          class="border-b last:border-b-0 hover:bg-muted/50"
        >
          <td class="px-4 py-2.5">
            <div class="flex items-center gap-2">
              <component :is="file.type === 'directory' ? FolderOpen : FileText" class="h-4 w-4 text-muted-foreground" />
              <span :class="file.type === 'directory' ? 'font-medium' : ''">{{ file.name }}</span>
            </div>
          </td>
          <td class="px-4 py-2.5 text-muted-foreground">
            {{ file.type === 'directory' ? '—' : formatBytes(file.size) }}
          </td>
          <td class="px-4 py-2.5 text-muted-foreground">{{ relativeTime(file.modified) }}</td>
          <td class="px-4 py-2.5">
            <code class="text-xs">{{ file.permissions }}</code>
          </td>
        </tr>
      </tbody>
    </table>
  </Card>
</template>
