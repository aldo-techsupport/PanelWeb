<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { Flame } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="PHP Manager" description="Manage PHP versions, extensions and FPM settings" />
    <Card class="p-0">
      <EmptyState
        icon="Flame"
        title="PHP Versions"
        description="Install and configure multiple PHP versions for different websites."
      >
        <template #action>
          <Button>Install PHP</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
