<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { Activity } from '@lucide/vue'
import { usePython } from '@/composables/useRuntimes'

definePageMeta({ layout: 'default' })

const { versions, loading, reload } = usePython()
</script>

<template>
  <div>
    <PageHeader title="Python" description="Manage Python runtimes and virtual environments">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <Activity class="h-4 w-4" />
          Refresh
        </Button>
      </template>
    </PageHeader>

    <Alert variant="info" v-if="!loading && versions.length === 0">
      No Python versions detected. The server agent will report installed versions.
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
            </div>
            <div class="flex gap-2">
              <Button variant="outline" size="sm" :disabled="!ver.installed">Activate Venv</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      <Skeleton v-for="n in 3" :key="`sk-${n}`" v-show="loading" class="h-28 rounded-md border p-4" />
    </div>
  </div>
</template>
