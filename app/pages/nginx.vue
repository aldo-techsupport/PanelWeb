<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { Waypoints } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="Nginx Manager" description="Configure Nginx, virtual hosts and modules" />
    <Card class="p-0">
      <EmptyState
        icon="Waypoints"
        title="Nginx Configuration"
        description="Edit nginx.conf, manage vhosts and enable modules."
      >
        <template #action>
          <Button>Edit Config</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
