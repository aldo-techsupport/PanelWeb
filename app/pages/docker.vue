<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { Container } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="Docker" description="Manage containers, images, volumes and networks" />
    <Card class="p-0">
      <EmptyState
        icon="Container"
        title="Docker Resources"
        description="Create and deploy Docker containers on this server."
      >
        <template #action>
          <Button>New Container</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
