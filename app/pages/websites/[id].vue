<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Globe, Play, Square, ExternalLink, RefreshCw } from '@lucide/vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Card from '@/components/ui/card/Card.vue'
import Tabs from '@/components/ui/tabs/Tabs.vue'
import TabsList from '@/components/ui/tabs/TabsList.vue'
import TabsTrigger from '@/components/ui/tabs/TabsTrigger.vue'
import TabsContent from '@/components/ui/tabs/TabsContent.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import OverviewTab from '@/components/websites/detail/OverviewTab.vue'
import FilesTab from '@/components/websites/detail/FilesTab.vue'
import LogsTab from '@/components/websites/detail/LogsTab.vue'
import PhpTab from '@/components/websites/detail/PhpTab.vue'
import SslTab from '@/components/websites/detail/SslTab.vue'
import SecurityTab from '@/components/websites/detail/SecurityTab.vue'
import RedirectsTab from '@/components/websites/detail/RedirectsTab.vue'
import CronTab from '@/components/websites/detail/CronTab.vue'
import DatabaseTab from '@/components/websites/detail/DatabaseTab.vue'
import SettingsTab from '@/components/websites/detail/SettingsTab.vue'
import { websitesService } from '~/services/websites'
import type { Website } from '~/types'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const site = ref<Website | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const activeTab = ref('overview')

async function load() {
  loading.value = true
  error.value = null
  try {
    site.value = await websitesService.get(id)
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load website'
  }
  finally {
    loading.value = false
  }
}

async function toggleStatus() {
  if (!site.value) return
  const next = site.value.status === 'running' ? 'stopped' : 'running'
  site.value = await websitesService.setStatus(site.value.id, next)
}

function openSite() {
  if (site.value) window.open(`https://${site.value.domain}`, '_blank')
}

if (import.meta.client) load()
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <div v-if="loading" class="space-y-4">
      <Skeleton class="h-8 w-64" />
      <Skeleton class="h-24 w-full" />
      <Skeleton class="h-64 w-full" />
    </div>
    <ErrorState v-else-if="error" :message="error" @retry="load" />
    <div v-else-if="site">
      <div class="mb-6">
        <NuxtLink to="/websites" class="mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft class="h-4 w-4" /> Back to Websites
        </NuxtLink>
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-3">
            <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
              <Globe class="h-5 w-5 text-primary" />
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-2xl font-semibold tracking-tight">{{ site.domain }}</h1>
                <StatusBadge :status="site.status" />
              </div>
              <p class="text-sm text-muted-foreground">
                {{ site.webServer }} · PHP {{ site.phpVersion ?? '—' }} · created {{ new Date(site.createdAt).toLocaleDateString() }}
              </p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" @click="load"><RefreshCw class="h-4 w-4" /> Reload</Button>
            <Button variant="outline" size="sm" @click="openSite"><ExternalLink class="h-4 w-4" /> Open</Button>
            <Button v-if="site.status === 'running'" variant="outline" size="sm" @click="toggleStatus">
              <Square class="h-4 w-4" /> Stop
            </Button>
            <Button v-else variant="success" size="sm" @click="toggleStatus">
              <Play class="h-4 w-4" /> Start
            </Button>
          </div>
        </div>
      </div>
      <Tabs v-model="activeTab">
        <TabsList class="flex h-auto w-full flex-wrap justify-start gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="php">PHP Settings</TabsTrigger>
          <TabsTrigger value="ssl">SSL</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="redirects">Redirects</TabsTrigger>
          <TabsTrigger value="cron">Cron Jobs</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview"><OverviewTab :site="site" /></TabsContent>
        <TabsContent value="files"><FilesTab :site="site" /></TabsContent>
        <TabsContent value="logs"><LogsTab :site="site" /></TabsContent>
        <TabsContent value="php"><PhpTab :site="site" /></TabsContent>
        <TabsContent value="ssl"><SslTab :site="site" /></TabsContent>
        <TabsContent value="security"><SecurityTab :site="site" /></TabsContent>
        <TabsContent value="redirects"><RedirectsTab :site="site" /></TabsContent>
        <TabsContent value="cron"><CronTab :site="site" /></TabsContent>
        <TabsContent value="database"><DatabaseTab :site="site" /></TabsContent>
        <TabsContent value="settings"><SettingsTab :site="site" @reload="load" /></TabsContent>
      </Tabs>
    </div>
  </div>
</template>
