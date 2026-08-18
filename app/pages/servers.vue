<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardDescription from '@/components/ui/card/CardDescription.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import { Server } from '@lucide/vue'

definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="flex min-h-[60px] items-center gap-2 rounded-lg border bg-muted p-3 text-sm">
    <Server class="h-4 w-4" />
    Server: <span class="ml-1 font-medium">mypanel-srv-01</span> (103.28.54.17)
  </div>
  <PageHeader title="Servers" description="Manage your Linux servers in one place">
    <template #actions>
      <Button>Add Server</Button>
    </template>
  </PageHeader>

  <!-- Grid layout -->
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <!-- Server card -->
    <Card>
      <CardHeader>
        <CardTitle>Servers (mock)</CardTitle>
        <CardDescription>Total: 1</CardDescription>
      </CardHeader>
      <CardContent>
        <!-- Placeholder for future data -->
        <EmptyState
          title="Add a new server"
          description="Connect your first Linux server to start managing it."
        >
          <template #action>
            <Button>Add Server</Button>
          </template>
        </EmptyState>
      </CardContent>
    </Card>
  </div>
</template>
