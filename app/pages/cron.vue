<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { CalendarClock } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="Cron Jobs" description="Schedule automated tasks and maintenance jobs" />
    <Card class="p-0">
      <EmptyState
        icon="CalendarClock"
        title="Scheduled Tasks"
        description="Create cron jobs to run commands at specified intervals."
      >
        <template #action>
          <Button>New Cron Job</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
