<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/shared/PageHeader.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Tabs from '@/components/ui/tabs/Tabs.vue'
import TabsList from '@/components/ui/tabs/TabsList.vue'
import TabsTrigger from '@/components/ui/tabs/TabsTrigger.vue'
import TabsContent from '@/components/ui/tabs/TabsContent.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { ArrowLeft, Database as DatabaseIcon, Users, Settings, Archive, ExternalLink } from '@lucide/vue'
import { databasesService } from '~/services/databases'
import type { Database } from '~/types'
import { formatBytes } from '~/lib/format'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const db = ref<Database | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const activeTab = ref('overview')

async function load() {
  loading.value = true
  error.value = null
  try {
    const dbs = await databasesService.list()
    db.value = dbs.find(d => d.id === id) ?? null
    if (!db.value) error.value = 'Database not found'
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load database'
  }
  finally {
    loading.value = false
  }
}

async function handleBackup() {
  if (db.value) {
    await databasesService.backup(db.value.id)
    alert('Backup started (mock)')
  }
}

async function handleRestore() {
  if (db.value && confirm('Restore database? This will overwrite current data.')) {
    await databasesService.restore(db.value.id)
    alert('Restore completed (mock)')
  }
}

load()
</script>

<template>
  <div>
    <div class="mb-4 flex items-center gap-3">
      <Button variant="ghost" size="icon-sm" @click="router.push('/databases')">
        <ArrowLeft class="h-4 w-4" />
      </Button>
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">{{ db?.name || 'Database' }}</h1>
        <p class="text-sm text-muted-foreground">{{ db?.engine }} · {{ db?.host }}:{{ db?.port }}</p>
      </div>
    </div>

    <ErrorState v-if="error" :message="error" @retry="load()" />

    <div v-else-if="loading" class="space-y-4">
      <Skeleton class="h-32 w-full" />
      <Skeleton class="h-64 w-full" />
    </div>

    <template v-else-if="db">
      <!-- Quick actions -->
      <div class="mb-6 flex gap-2">
        <Button variant="outline" size="sm" @click="handleBackup">
          <Archive class="h-4 w-4" /> Backup
        </Button>
        <Button variant="outline" size="sm" @click="handleRestore">
          Restore
        </Button>
      </div>

      <Tabs v-model="activeTab">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="tools">Tools</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" class="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Database Information</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3 text-sm">
              <div class="flex justify-between"><span class="text-muted-foreground">Name</span><span class="font-medium">{{ db.name }}</span></div>
              <div class="flex justify-between"><span class="text-muted-foreground">Engine</span><Badge variant="secondary">{{ db.engine }}</Badge></div>
              <div class="flex justify-between"><span class="text-muted-foreground">User</span><span class="font-mono">{{ db.user }}</span></div>
              <div class="flex justify-between"><span class="text-muted-foreground">Host</span><span class="font-mono">{{ db.host }}:{{ db.port }}</span></div>
              <div class="flex justify-between"><span class="text-muted-foreground">Size</span><span>{{ formatBytes(db.size) }}</span></div>
              <div class="flex justify-between"><span class="text-muted-foreground">Status</span><StatusBadge :status="db.status" /></div>
              <div class="flex justify-between"><span class="text-muted-foreground">Created</span><span>{{ new Date(db.createdAt).toLocaleDateString() }}</span></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" class="mt-4">
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2"><Users class="h-4 w-4" /> Database Users</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-sm text-muted-foreground">Manage database users and their permissions.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" class="mt-4">
          <Card>
            <CardHeader><CardTitle>Permissions</CardTitle></CardHeader>
            <CardContent><p class="text-sm text-muted-foreground">Configure user permissions and access control.</p></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="config" class="mt-4">
          <Card>
            <CardHeader><CardTitle class="flex items-center gap-2"><Settings class="h-4 w-4" /> Configuration</CardTitle></CardHeader>
            <CardContent><p class="text-sm text-muted-foreground">Edit database configuration file.</p></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" class="mt-4">
          <Card>
            <CardHeader><CardTitle>Database Logs</CardTitle></CardHeader>
            <CardContent><p class="text-sm text-muted-foreground">View error and query logs.</p></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tools" class="mt-4">
          <div class="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader><CardTitle>phpMyAdmin</CardTitle></CardHeader>
              <CardContent>
                <Badge variant="secondary" class="mb-2">Not Installed</Badge>
                <Button size="sm" variant="outline">Install</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Adminer</CardTitle></CardHeader>
              <CardContent>
                <Badge variant="secondary" class="mb-2">Not Installed</Badge>
                <Button size="sm" variant="outline">Install</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Database Console</CardTitle></CardHeader>
              <CardContent>
                <Badge variant="success" class="mb-2">Available</Badge>
                <Button size="sm">Open Terminal</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </template>
  </div>
</template>
