<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { Activity, PlayCircle, Square } from '@lucide/vue'
import { useNode } from '@/composables/useRuntimes'

definePageMeta({ layout: 'default' })

const { versions, loading, reload } = useNode()
</script>

<template>
  <div>
    <PageHeader title="Node.js" description="Manage Node.js runtimes and versions">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <Activity class="h-4 w-4" />
          Refresh
        </Button>
      </template>
    </PageHeader>

    <Alert variant="info" v-if="!loading && versions.length === 0">
      No Node.js versions detected. The server agent will report installed versions.
    </Alert>

    <div v-else class="space-y-4">
      <Card v-for="ver in versions" :key="ver.id" class="cursor-pointer transition-colors hover:border-primary/50">
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-semibold">{{ ver.name }}</span>
                <Badge variant="secondary">{{ ver.version }}</Badge>
                <Badge :variant="ver.active ? 'success' : 'secondary'">
                  {{ ver.installed ? (ver.active ? 'Active' : 'Installed') : 'Not Installed' }}
                </Badge>
              </div>
              <p class="text-sm text-muted-foreground">{{ ver.configPath }}</p>
            </div>
            <div class="flex items-center gap-2">
              <Button variant="outline" size="sm" @click="$emit('install', ver)">Install</Button>
              <Button variant="outline" size="sm" :disabled="!ver.installed" @click="$emit('uninstall', ver.id)">Uninstall</Button>
              <Button
                v-if="ver.installed"
                variant="ghost"
                size="icon-sm"
                @click="$emit('restart')"
              >
                <PlayCircle class="h-4 w-4 text-success" />
              </Button>
              <Button
                v-if="ver.installed && !ver.active"
                variant="ghost"
                size="icon-sm"
                @click="$emit('enable', ver)"
              >
                <Square class="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Separator class="my-3" />
          <div class="grid gap-3 md:grid-cols-4">
            <div>
              <p class="text-xs text-muted-foreground">Config Path</p>
              <code class="rounded bg-muted px-2 py-1 font-mono text-xs break-all">{{ ver.configPath }}</code>
            </div>
            <div v-if="ver.port">
              <p class="text-xs text-muted-foreground">Port</p>
              <Badge variant="secondary">{{ ver.port }}</Badge>
            </div>
            <div>
              <p class="text-xs text-muted-foreground">Status</p>
              <Badge :variant="ver.active ? 'success' : 'secondary'">
                {{ ver.status?.toUpperCase() || '-' }}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Skeleton v-for="n in 3" :key="`sk-${n}`" v-show="loading" class="h-28 rounded-md border p-4" />
    </div>
  </div>
</template>
