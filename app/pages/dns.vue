<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import { Globe, Plus, RefreshCw, ExternalLink } from '@lucide/vue'
import { useDns } from '@/composables/useDns'

definePageMeta({ layout: 'default' })

const { zones, loading, error, loadZones, checkPropagation } = useDns()
const search = ref('')

const filteredZones = computed(() => {
  if (!search.value) return zones.value
  const q = search.value.toLowerCase()
  return zones.value.filter(z => z.domain.toLowerCase().includes(q))
})

async function handleCheckPropagation(zoneId: string) {
  toast.info('Checking DNS propagation...', { description: 'Querying nameservers' })
  await checkPropagation(zoneId)
  toast.success('Propagation check complete')
}
</script>

<template>
  <div>
    <PageHeader title="DNS Manager" description="Manage DNS zones and records">
      <template #actions>
        <Button variant="outline" size="sm" @click="loadZones()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
        <Button size="sm">
          <Plus class="h-4 w-4" />
          Add Zone
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="loadZones()" />

    <template v-else>
      <div class="mb-4">
        <Input v-model="search" placeholder="Search zones..." class="max-w-sm" />
      </div>

      <div v-if="loading" class="space-y-2">
        <Skeleton v-for="n in 4" :key="n" class="h-20 w-full" />
      </div>

      <Card v-else-if="filteredZones.length === 0">
        <EmptyState title="No DNS zones" description="Add a domain to manage its DNS records." />
      </Card>

      <Card v-else>
        <CardContent class="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Domain</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Records</TableHead>
                <TableHead class="hidden md:table-cell">Nameservers</TableHead>
                <TableHead>Propagation</TableHead>
                <TableHead class="hidden md:table-cell">Updated</TableHead>
                <TableHead class="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <tr v-for="zone in filteredZones" :key="zone.id" class="transition-colors hover:bg-muted/50">
                <TableCell>
                  <div class="flex items-center gap-2">
                    <Globe class="h-4 w-4 text-primary" />
                    <NuxtLink :to="`/dns/${zone.id}`" class="font-medium hover:underline">
                      {{ zone.domain }}
                    </NuxtLink>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" class="capitalize">{{ zone.provider }}</Badge>
                </TableCell>
                <TableCell>{{ zone.recordCount }}</TableCell>
                <TableCell class="hidden font-mono text-xs md:table-cell">
                  {{ zone.nameservers.join(', ') }}
                </TableCell>
                <TableCell>
                  <Badge :variant="zone.propagationStatus === 'propagated' ? 'success' : 'warning'">
                    {{ zone.propagationStatus }}
                  </Badge>
                </TableCell>
                <TableCell class="hidden text-sm text-muted-foreground md:table-cell">
                  {{ new Date(zone.updatedAt).toLocaleDateString() }}
                </TableCell>
                <TableCell class="text-right">
                  <div class="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" title="Check propagation" @click="handleCheckPropagation(zone.id)">
                      <RefreshCw class="h-4 w-4" />
                    </Button>
                    <NuxtLink :to="`/dns/${zone.id}`">
                      <Button variant="ghost" size="icon-sm" title="Manage records">
                        <ExternalLink class="h-4 w-4" />
                      </Button>
                    </NuxtLink>
                  </div>
                </TableCell>
              </tr>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </template>
  </div>
</template>
