<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { Archive } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="Backups" description="View and restore database and site backups" />
    <Card class="p-0">
      <EmptyState
        icon="Archive"
        title="No Backups Yet"
        description="Create full server backups to keep your data safe."
      >
        <template #action>
          <Button>Create Backup</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
