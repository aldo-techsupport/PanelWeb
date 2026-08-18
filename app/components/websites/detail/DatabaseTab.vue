<script setup lang="ts">
import { ref } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import { Database, Copy, Download, Upload, Key, Loader2 } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps<{ site: Website }>()

const db = ref({
  name: props.site.databaseName ?? `${props.site.domain.replace(/\./g, '_')}`,
  user: `${props.site.domain.replace(/\./g, '_')}_usr`,
  engine: 'mysql',
  size: 412 * 1024 ** 2,
  host: 'localhost',
})

const newPassword = ref('')
const busy = ref<{ action: string } | null>(null)

async function runAction(action: string) {
  busy.value = { action }
  await new Promise(r => setTimeout(r, 1400))
  busy.value = null
  const messages: Record<string, string> = {
    backup: 'Database backup created',
    restore: 'Database restored from latest backup',
    password: 'Database password updated',
    phpmyadmin: 'Opening phpMyAdmin…',
  }
  toast.success(messages[action] ?? 'Done')
}

async function copy(value: string) {
  await navigator.clipboard.writeText(value)
  toast.success('Copied to clipboard')
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <!-- Database info -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Database class="h-4 w-4 text-primary" />
          Database
        </CardTitle>
      </CardHeader>
      <CardContent class="space-y-3 text-sm">
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Name</span>
          <div class="flex items-center gap-1">
            <code class="font-mono">{{ db.name }}</code>
            <Button variant="ghost" size="icon-sm" @click="copy(db.name)">
              <Copy class="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">User</span>
          <code class="font-mono">{{ db.user }}</code>
        </div>
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Host</span>
          <code class="font-mono">{{ db.host }}</code>
        </div>
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Engine</span>
          <Badge variant="secondary" class="uppercase">{{ db.engine }}</Badge>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-muted-foreground">Size</span>
          <span class="font-medium">{{ formatBytes(db.size) }}</span>
        </div>

        <div class="grid gap-2 pt-2">
          <Button variant="outline" :disabled="busy !== null" @click="runAction('backup')">
            <Loader2 v-if="busy?.action === 'backup'" class="h-4 w-4 animate-spin" />
            <Download v-else class="h-4 w-4" />
            Backup Database
          </Button>
          <Button variant="outline" :disabled="busy !== null" @click="runAction('restore')">
            <Loader2 v-if="busy?.action === 'restore'" class="h-4 w-4 animate-spin" />
            <Upload v-else class="h-4 w-4" />
            Restore Latest Backup
          </Button>
          <Button variant="outline" :disabled="busy !== null" @click="runAction('phpmyadmin')">
            Open phpMyAdmin
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Change password -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Key class="h-4 w-4 text-primary" />
          Change Password
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form class="grid gap-3" @submit.prevent="runAction('password')">
          <div class="grid gap-2">
            <Label for="new-pass">New Password</Label>
            <Input id="new-pass" v-model="newPassword" type="password" placeholder="••••••••" />
          </div>
          <Button type="submit" :disabled="!newPassword || busy !== null">
            <Loader2 v-if="busy?.action === 'password'" class="h-4 w-4 animate-spin" />
            Update Password
          </Button>
          <p class="text-xs text-muted-foreground">
            The site's configuration file will be updated automatically.
          </p>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
