<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { ListCog } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="Services" description="Manage systemd services like MySQL, Redis, Docker" />
    <Card class="p-0">
      <EmptyState
        icon="ListCog"
        title="System Services"
        description="Start, stop and restart background services running on this server."
      >
        <template #action>
          <Button>Refresh Services</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
