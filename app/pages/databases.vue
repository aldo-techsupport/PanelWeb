<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Table from '@/components/ui/table/Table.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { Database as DatabaseIcon, Plus, ChevronRight } from '@lucide/vue'
import { databasesService } from '~/services/databases'
import type { Database } from '~/types'
import { formatBytes } from '~/lib/format'

definePageMeta({ layout: 'default' })

const databases = ref<Database[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    databases.value = await databasesService.list()
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load databases'
  }
  finally {
    loading.value = false
  }
}

load()
</script>

<template>
  <div>
    <PageHeader title="Databases" description="Manage MySQL, MariaDB, PostgreSQL, Redis and MongoDB databases">
      <template #actions>
        <Button>
          <Plus class="h-4 w-4" />
          New Database
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="load()" />

    <div v-else-if="loading" class="space-y-4">
      <Skeleton v-for="n in 6" :key="n" class="h-12 w-full" />
    </div>

    <Card v-else>
      <CardContent class="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Engine</TableHead>
              <TableHead class="hidden md:table-cell">User</TableHead>
              <TableHead class="hidden lg:table-cell">Host:Port</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="db in databases" :key="db.id">
              <TableCell class="font-medium">{{ db.name }}</TableCell>
              <TableCell><Badge variant="secondary">{{ db.engine }}</Badge></TableCell>
              <TableCell class="hidden md:table-cell font-mono text-xs">{{ db.user }}</TableCell>
              <TableCell class="hidden lg:table-cell font-mono text-xs">{{ db.host }}:{{ db.port }}</TableCell>
              <TableCell>{{ formatBytes(db.size) }}</TableCell>
              <TableCell><StatusBadge :status="db.status" /></TableCell>
              <TableCell class="text-right">
                <NuxtLink :to="`/databases/${db.id}`" class="inline-flex items-center text-primary hover:underline">
                  Manage <ChevronRight class="h-4 w-4" />
                </NuxtLink>
              </TableCell>
            </tr>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
</template>
