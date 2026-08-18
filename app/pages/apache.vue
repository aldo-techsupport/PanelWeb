<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import { PlayCircle, RefreshCw } from '@lucide/vue'
import { useApache } from '@/composables/useRuntimes'

definePageMeta({ layout: 'default' })

const { status, loading, reload } = useApache()
</script>

<template>
  <div>
    <PageHeader title="Apache HTTP Server" description="Manage Apache web server configuration and status">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" />
          Reload Status
        </Button>
      </template>
    </PageHeader>

    <Card v-if="!loading && status">
      <CardContent class="p-5">
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-sm text-muted-foreground">Status</p>
            <Badge :variant="status.status === 'running' ? 'success' : 'secondary'" class="mt-1 capitalize">{{ status.status }}</Badge>
          </div>
          <div>
            <p class="text-sm text-muted-foreground">Version</p>
            <Badge variant="secondary" class="mt-1 font-mono">{{ status.version }}</Badge>
          </div>
          <div class="flex gap-2">
            <Button variant="outline" size="sm">Restart</Button>
            <Button variant="ghost" size="sm"><RefreshCw class="h-4 w-4" /></Button>
          </div>
        </div>
        <Separator class="my-3" />
        <div>
          <p class="mb-1 text-xs text-muted-foreground">Configuration File</p>
          <code class="rounded bg-muted px-2 py-1 font-mono text-xs">/etc/apache2/apache2.conf</code>
        </div>
      </CardContent>
    </Card>

    <Skeleton v-for="n in 3" :key="`sk-${n}`" v-show="loading" class="h-32 rounded-md border p-6" />
  </div>
</template>
